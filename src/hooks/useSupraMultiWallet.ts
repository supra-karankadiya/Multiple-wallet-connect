"use client";
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import nacl from 'tweetnacl';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

// Import types from ribbit-connect package
import {
    type DappMetadata,
    type WalletBalanceRequest,
    type RawTransactionResponse,
    type SignMessageResponse,
    type RawTxnRequest,
    SupraChainId,
    BCS,
    type WalletInfo,
    initSdk,
    type RibbitWalletSDK,
} from 'ribbit-wallet-connect';

// Import utilities
import { logger } from '@/lib/logger';
import { 
    WalletConnectionError, 
    TransactionError, 
    SignMessageError,
    WalletNotInstalledError,
    NetworkError 
} from '@/lib/errors';
import { 
    setStorageItem, 
    getStorageItem, 
    removeStorageItem 
} from '@/lib/storage';
import { STORAGE_KEYS, TIMEOUTS, ERROR_MESSAGES, DEFAULT_CHAIN_IDS } from '@/lib/constants';
import { generateNonce } from '@/lib/crypto';
import { getRpcUrl, getChainId } from '@/lib/config';

// Define wallet types
export type WalletType = 'starkey' | 'ribbit';

// Define wallet capabilities interface
export interface WalletCapabilities {
    signMessage: boolean;
    accountSwitching: boolean;
    networkSwitching: boolean;
    rawTransactions: boolean;
    eventListeners: boolean;
    tokenRevalidation: boolean;
}

// Wallet configuration
const WALLET_CONFIGS = {
    starkey: {
        capabilities: {
            signMessage: true,
            accountSwitching: true,
            networkSwitching: true,
            rawTransactions: true,
            eventListeners: true,
            tokenRevalidation: true,
        },
        provider: () =>
            typeof window !== 'undefined' && (window as any)?.starkey?.supra,
    },
    ribbit: {
        capabilities: {
            signMessage: true,
            accountSwitching: false, // Ribbit doesn't support account switching
            networkSwitching: false, // Ribbit network switching happens in-app
            rawTransactions: true,
            eventListeners: false,
            tokenRevalidation: false, // Ribbit doesn't support token revalidation
        },
        provider: () => initSdk(),
    },
} as const;

// Wallet events for communication with the parent window
export const WALLET_EVENTS = {
    CONNECTED: 'wallet-connected',
    PRESIGNED_STATE: 'presigned-state',
    POSTSIGNED_STATE: 'postsigned-state',
    ERROR: 'wallet-error',
} as const;

// Storage utility functions
const setStoredWalletType = (walletType: WalletType): void => {
    setStorageItem(STORAGE_KEYS.SELECTED_WALLET, walletType);
};

const getStoredWalletType = (): WalletType => {
    const stored = getStorageItem(STORAGE_KEYS.SELECTED_WALLET) as WalletType;
    if (stored && ['starkey', 'ribbit'].includes(stored)) {
        return stored;
    }
    return 'starkey'; // Default fallback
};

const clearStoredWalletType = (): void => {
    removeStorageItem(STORAGE_KEYS.SELECTED_WALLET);
};

const useSupraMultiWallet = () => {
    const router = useRouter();

    // Initialize wallet selection from storage
    // Initialize wallet selection from storage
    const [selectedWallet, setSelectedWallet] = useState<WalletType>('starkey');
    const [walletCapabilities, setWalletCapabilities] = useState<WalletCapabilities>(
        WALLET_CONFIGS['starkey'].capabilities
    );

    // Sync with storage on mount to prevent hydration mismatch
    useEffect(() => {
        const stored = getStoredWalletType();
        if (stored !== 'starkey') {
            setSelectedWallet(stored);
            setWalletCapabilities(WALLET_CONFIGS[stored].capabilities);
        }
    }, []);

    // Provider states (keep separate for compatibility)
    const [supraProvider, setSupraProvider] = useState<any>(
        WALLET_CONFIGS.starkey.provider()
    );
    const [ribbitProvider, setRibbitProvider] = useState<RibbitWalletSDK | null>(
        WALLET_CONFIGS.ribbit.provider()
    );

    // Existing states
    const [isExtensionInstalled, setIsExtensionInstalled] =
        useState<boolean>(false);
    const [accounts, setAccounts] = useState<string[]>([]);
    const [networkData, setNetworkData] = useState<any>();
    const [balance, setBalance] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [justRequestedRelative, setJustRequestedRelative] =
        useState<boolean>(false);
    const [transactions, setTransactions] = useState<{ hash: string }[]>([]);
    const [selectedChainId, setSelectedChainId] = useState<string>('');

    const addTransactions = (hash: string) => {
        setTransactions((prev) => [{ hash }, ...prev]);
    };

    // Get current wallet provider
    const getCurrentProvider = () => {
        switch (selectedWallet) {
            case 'starkey': {
                return supraProvider;
            }
            case 'ribbit': {
                return ribbitProvider;
            }
            default: {
                return supraProvider;
            }
        }
    };

    // Check if extension is installed - memoized to prevent infinite loops
    const checkExtensionInstalled = useCallback(async () => {
        switch (selectedWallet) {
            case 'starkey': {
                const provider = WALLET_CONFIGS.starkey.provider();
                setSupraProvider(provider);
                setIsExtensionInstalled(!!provider);
                return !!provider;
            }
            case 'ribbit': {
                const provider = WALLET_CONFIGS.ribbit.provider();
                if (!provider) {
                    setRibbitProvider(null);
                    setIsExtensionInstalled(false);
                    return false;
                }

                try {
                    setRibbitProvider(provider);
                    setIsExtensionInstalled(true);
                    return true;
                } catch (error) {
                    logger.error('Error checking Ribbit wallet readiness', error as Error);
                    setRibbitProvider(null);
                    setIsExtensionInstalled(false);
                    return false;
                }
            }
            default: {
                return false;
            }
        }
    }, [selectedWallet]);

    const updateAccounts = useCallback(async () => {
        const provider = getCurrentProvider();
        if (!provider) return;

        try {
            switch (selectedWallet) {
                case 'starkey': {
                    const responseAcc = await provider.account();
                    const newAccounts = responseAcc.length > 0 ? responseAcc : [];
                    setAccounts(newAccounts);
                    if (responseAcc.length > 0) {
                        setStorageItem(STORAGE_KEYS.STARKEY_ACCOUNTS, responseAcc[0]);
                    }
                    // Update balance and network data after accounts are set
                    if (newAccounts.length > 0) {
                        const balance = await provider.balance();
                        if (balance) {
                            setBalance(`${balance.formattedBalance} ${balance.displayUnit}`);
                        }
                        const networkData = await provider.getChainId();
                        setNetworkData(networkData || {});
                    }
                    break;
                }
                case 'ribbit': {
                    // Connect to wallet and get current walletAddress. Currently it will return only supra address(string). In future it will return other chain address as well or may be an array of addresses with their chain types({walletAddress: string; chain: string;}).
                    const wallet = provider.getWalletInfo();
                    if (wallet?.connected) {
                        setAccounts([wallet.walletAddress]);
                        const walletBalanceRequest: WalletBalanceRequest = {
                            chainId: parseInt(getChainId()),
                            resourceType: '0x1::supra_coin::SupraCoin',
                            decimals: 8,
                        };
                        const balanceStr = await provider.getWalletBalance(walletBalanceRequest);
                        logger.debug('Ribbit balance response', { balance: balanceStr });
                        setBalance(`${balanceStr?.balance || 0} SUPRA`);
                    } else {
                        setAccounts([]);
                    }
                    break;
                }
                default: {
                    setAccounts([]);
                    break;
                }
            }
        } catch (error) {
            logger.error('Failed to update accounts', error as Error, { walletType: selectedWallet });
            setAccounts([]);
            switch (selectedWallet) {
                case 'starkey': {
                    removeStorageItem(STORAGE_KEYS.STARKEY_ACCOUNTS);
                    break;
                }
                case 'ribbit': {
                    // Reset ribbit session
                    break;
                }
            }
        }
    }, [selectedWallet]);

    // Initial provider setup - only run when selectedWallet changes
    useEffect(() => {
        let mounted = true;
        
        const initProvider = async () => {
            const isInstalled = await checkExtensionInstalled();
            if (mounted && isInstalled) {
                updateAccounts();
            }
        };
        
        initProvider();
        
        return () => {
            mounted = false;
        };
    }, [selectedWallet, checkExtensionInstalled, updateAccounts]);

    // Extension detection effect - optimized with reduced timeout
    useEffect(() => {
        const checkExtension = async () => {
            return await checkExtensionInstalled();
        };

        // Initial check
        checkExtension().then((isInstalled) => {
            if (isInstalled && selectedWallet === 'ribbit') {
                updateAccounts();
            }
        });

        // For non-ribbit wallets or if ribbit is not ready, keep polling
        const intv = setInterval(async () => {
            const isInstalled = await checkExtension();
            if (isInstalled) {
                clearInterval(intv);
                if (selectedWallet === 'ribbit') {
                    updateAccounts();
                }
            }
        }, 1000);

        setTimeout(() => {
            clearInterval(intv);
        }, TIMEOUTS.WALLET_DETECTION_POLL);

        return () => clearInterval(intv);
    }, [selectedWallet, updateAccounts, checkExtensionInstalled]);

    const checkIsExtensionInstalled = useCallback(() => {
        const intervalId = setInterval(async () => {
            const isInstalled = await checkExtensionInstalled();
            if (isInstalled) {
                clearInterval(intervalId);
                updateAccounts();
            }
        }, 500);

        setTimeout(() => clearInterval(intervalId), TIMEOUTS.WALLET_DETECTION_POLL);
    }, [updateAccounts, checkExtensionInstalled]);

    const updateBalance = useCallback(async () => {
        const provider = getCurrentProvider();
        if (!provider || !accounts.length) {
            setBalance('');
            return;
        }

        try {
            switch (selectedWallet) {
                case 'starkey': {
                    const balance = await provider.balance();
                    if (balance) {
                        setBalance(`${balance.formattedBalance} ${balance.displayUnit}`);
                    }
                    break;
                }
                case 'ribbit': {
                    const walletBalanceRequest: WalletBalanceRequest = {
                        chainId: parseInt(getChainId()),
                        resourceType: '0x1::supra_coin::SupraCoin',
                        decimals: 8,
                    };
                    const balanceStr = await provider.getWalletBalance(
                        walletBalanceRequest
                    );
                    logger.debug('Ribbit balance response', { balance: balanceStr });
                    setBalance(`${balanceStr?.balance || 0} SUPRA`);
                    break;
                }
                default: {
                    setBalance('');
                    break;
                }
            }
        } catch (error) {
            logger.error('Failed to update balance', error as Error, { walletType: selectedWallet });
            setBalance('');
        }
    }, [selectedWallet, accounts]);

    const getNetworkData = useCallback(async () => {
        const provider = getCurrentProvider();
        if (!provider) return {};

        try {
            switch (selectedWallet) {
                case 'starkey': {
                    const data = await provider.getChainId();
                    setNetworkData(data || {});
                    return data || {};
                }
                case 'ribbit': {
                    // Ribbit doesn't have network switching, assume current chain
                    const chainId = parseInt(getChainId());
                    const mockNetworkData = { chainId: chainId.toString() };
                    setNetworkData(mockNetworkData);
                    return mockNetworkData;
                }
                default: {
                    setNetworkData({});
                    return {};
                }
            }
        } catch (error) {
            logger.error('Failed to get network data', error as Error, { walletType: selectedWallet });
            setNetworkData({});
            return {};
        }
    }, [selectedWallet]);

    const connectWallet = async (walletType?: WalletType) => {
        // Update wallet selection if provided
        if (walletType) {
            updateSelectedWallet(walletType);
        }

        const provider = walletType
            ? WALLET_CONFIGS[walletType].provider()
            : getCurrentProvider();

        if (!provider) {
            const error = new WalletNotInstalledError(walletType || selectedWallet);
            logger.warn('Wallet not installed', { walletType: walletType || selectedWallet });
            toast.error(ERROR_MESSAGES.WALLET_NOT_INSTALLED, {
                description: `Please install the ${walletType || selectedWallet} extension`,
            });
            return false;
        }

        setLoading(true);

        try {
            switch (walletType || selectedWallet) {
                case 'starkey': {
                    await provider.connect();
                    logger.info('Starkey wallet connection approved');
                    await updateAccounts();
                    const responseAcc = await provider.account();

                    if (responseAcc.length === 0) {
                        throw new WalletConnectionError(ERROR_MESSAGES.NO_ACCOUNT_FOUND);
                    }

                    if (responseAcc.length) {
                        setAccounts(responseAcc); // Explicitly update state immediately
                        setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');
                        setStorageItem(STORAGE_KEYS.STARKEY_ACCOUNTS, responseAcc[0]);

                        window.dispatchEvent(
                            new CustomEvent(WALLET_EVENTS.PRESIGNED_STATE, {
                                detail: {
                                    timestamp: Date.now(),
                                    account: responseAcc[0],
                                },
                            })
                        );

                        // Dispatch connection event
                        window.dispatchEvent(
                            new CustomEvent(WALLET_EVENTS.CONNECTED, {
                                detail: {
                                    timestamp: Date.now(),
                                    account: responseAcc[0],
                                    wallet: 'starkey',
                                },
                            })
                        );

                        // Signature Verification
                        try {
                            const message = "To verify your account, please sign this message.";
                            const nonce = generateNonce(); // Use secure nonce generation
                            const hexMessage = '0x' + Buffer.from(message, 'utf8').toString('hex');

                            logger.debug('Signature request initiated', { account: responseAcc[0] });
                            const signatureResponse = await provider.signMessage({
                                message: hexMessage,
                                nonce,
                            });

                            if (signatureResponse) {
                                logger.info('Signature approved', { account: responseAcc[0] });
                                // Trigger success state only after signing
                                window.dispatchEvent(
                                    new CustomEvent(WALLET_EVENTS.POSTSIGNED_STATE, {
                                        detail: {
                                            timestamp: Date.now(),
                                            account: responseAcc[0],
                                        },
                                    })
                                );
                            }
                        } catch (signError) {
                            const error = new SignMessageError(ERROR_MESSAGES.SIGNING_FAILED, signError as Error);
                            logger.error('Signing failed', error, { account: responseAcc[0] });
                            window.dispatchEvent(
                                new CustomEvent(WALLET_EVENTS.ERROR, {
                                    detail: {
                                        timestamp: Date.now(),
                                        error: error,
                                    },
                                })
                            );
                            throw error; // Stop execution
                        }
                    }
                    break;
                }
                case 'ribbit': {

                    const dappMetadata: DappMetadata = {
                        name: 'multiwallet',
                        description: 'NFT Marketplace and Lootbox Platform',
                        logo: window.location.origin + '/favicon.ico',
                        url: window.location.origin,
                    };

                    const response: WalletInfo = await provider.connectToWallet(
                        dappMetadata
                    );

                    if (response?.connected) {
                        logger.info('Ribbit wallet connection approved');
                    }

                    if (response.walletAddress == null) {
                        throw new WalletConnectionError(ERROR_MESSAGES.NO_ACCOUNT_FOUND);
                    }

                    if (response?.connected) {
                        await updateAccounts();

                        if (response.walletAddress) {
                            setAccounts([response.walletAddress]); // Explicitly update state immediately
                            setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');

                            window.dispatchEvent(
                                new CustomEvent(WALLET_EVENTS.PRESIGNED_STATE, {
                                    detail: {
                                        timestamp: Date.now(),
                                        account: response.walletAddress,
                                    },
                                })
                            );

                            // Dispatch connection event
                            window.dispatchEvent(
                                new CustomEvent(WALLET_EVENTS.CONNECTED, {
                                    detail: {
                                        timestamp: Date.now(),
                                        account: response.walletAddress,
                                        wallet: 'ribbit',
                                    },
                                })
                            );

                            // Signature Verification
                            try {
                                const message = "To verify your account, please sign this message.";
                                const nonce = generateNonce(); // Use secure nonce generation
                                const hexMessage = '0x' + Buffer.from(message, 'utf8').toString('hex');

                                logger.debug('Signature request initiated', { account: response.walletAddress });
                                const signatureResponse = await provider.signMessage({
                                    message: hexMessage,
                                    nonce: parseInt(nonce),
                                    chainId: parseInt(getChainId()),
                                });

                                if (signatureResponse && signatureResponse.approved) {
                                    logger.info('Signature approved', { account: response.walletAddress });
                                    // Trigger success state only after signing
                                    window.dispatchEvent(
                                        new CustomEvent(WALLET_EVENTS.POSTSIGNED_STATE, {
                                            detail: {
                                                timestamp: Date.now(),
                                                account: response.walletAddress,
                                            },
                                        })
                                    );
                                } else {
                                    throw new SignMessageError(signatureResponse.error || ERROR_MESSAGES.SIGNING_REJECTED);
                                }
                            } catch (signError) {
                                const error = new SignMessageError(ERROR_MESSAGES.SIGNING_FAILED, signError as Error);
                                logger.error('Signing failed', error, { account: response.walletAddress });
                                window.dispatchEvent(
                                    new CustomEvent(WALLET_EVENTS.ERROR, {
                                        detail: {
                                            timestamp: Date.now(),
                                            error: error,
                                        },
                                    })
                                );
                                throw error;
                            }
                        }
                    } else {
                        throw new WalletConnectionError(ERROR_MESSAGES.CONNECTION_REJECTED);
                    }
                    break;
                }
                default: {
                    throw new WalletConnectionError(
                        `${ERROR_MESSAGES.UNSUPPORTED_WALLET}: ${walletType || selectedWallet}`
                    );
                }
            }

            return true;
        } catch (error) {
            const walletError = error instanceof WalletConnectionError 
                ? error 
                : new WalletConnectionError(ERROR_MESSAGES.CONNECTION_FAILED, error as Error);
            
            logger.error('Wallet connection failed', walletError, { 
                walletType: walletType || selectedWallet 
            });

            window.dispatchEvent(
                new CustomEvent(WALLET_EVENTS.ERROR, {
                    detail: {
                        timestamp: Date.now(),
                        error: walletError,
                    },
                })
            );
            return false;
        } finally {
            setLoading(false);
        }
    };

    const disconnectWallet = async () => {
        const provider = getCurrentProvider();
        if (!provider) return;

        try {
            switch (selectedWallet) {
                case 'starkey': {
                    await provider.disconnect();
                    break;
                }
                case 'ribbit': {
                    await provider.disconnect();
                    // any further clean up required do that.
                    break;
                }
            }

            resetWalletData();
            // Clear wallet selection on disconnect
            clearStoredWalletType();
            router.push('/');
        } catch (error) {
            logger.error('Wallet disconnect failed', error as Error, { walletType: selectedWallet });
            resetWalletData();
            // Clear wallet selection on error too
            clearStoredWalletType();
        }
    };

    const resetWalletData = () => {
        setAccounts([]);
        setBalance('');
        setNetworkData({});

        switch (selectedWallet) {
            case 'starkey': {
                setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');
                removeStorageItem(STORAGE_KEYS.STARKEY_ACCOUNTS);
                break;
            }
            case 'ribbit': {
                // Any required clean up
                break;
            }
        }
    };

    // Example function for fetching sequence number. To be used in sendTransaction.
    const getSequenceNumber = async (address: string): Promise<number> => {
        const rpcUrl = getRpcUrl();
        const data = await fetch(`${rpcUrl}/rpc/v1/accounts/${address}`);
        if (!data.ok) {
            throw new NetworkError(`Failed to fetch sequence number for ${address}`);
        }
        const accountData = await data.json();
        return accountData.sequence_number;
    };

    const sendRawTransaction = async (
        moduleAddress?: string,
        moduleName?: string,
        functionName?: string,
        params?: any[],
        runTimeParams: any[] = [],
        txExpiryTime: number = Math.ceil(Date.now() / 1000) + 3000
    ) => {
        const provider = getCurrentProvider();
        if (
            !provider ||
            !accounts.length ||
            !moduleAddress ||
            !moduleName ||
            !functionName
        )
            return;

        try {
            switch (selectedWallet) {
                case 'starkey': {
                    if (!walletCapabilities.rawTransactions) {
                        throw new TransactionError('Raw transactions not supported by current wallet');
                    }

                    let networkData = await getNetworkData();
                    const currentChainId = getChainId();
                    if (networkData.chainId !== currentChainId) {
                        setSelectedChainId(currentChainId);
                        await provider.changeNetwork({
                            chainId: currentChainId,
                        });
                    }

                    const rawTxPayload = [
                        accounts[0],
                        0, // sequence number
                        moduleAddress,
                        moduleName,
                        functionName,
                        runTimeParams,
                        params,
                        {},
                    ];

                    const data = await provider.createRawTransactionData(rawTxPayload);
                    const txHash = await provider.sendTransaction({
                        data,
                        from: accounts[0],
                        to: moduleAddress,
                        chainId: currentChainId,
                        value: '',
                    });

                    addTransactions(txHash || 'failed');
                    logger.info('Transaction sent successfully', { txHash, walletType: 'starkey' });
                    return txHash;
                }
                case 'ribbit': {
                    if (!walletCapabilities.rawTransactions) {
                        throw new TransactionError('Raw transactions not supported by current wallet');
                    }

                    const currentChainId = getChainId();
                    let chainId = SupraChainId.TESTNET;

                    if (currentChainId === DEFAULT_CHAIN_IDS.TESTNET) {
                        chainId = SupraChainId.TESTNET;
                    } else if (currentChainId === DEFAULT_CHAIN_IDS.MAINNET) {
                        chainId = SupraChainId.MAINNET;
                    }

                    const rawTxnRequest: RawTxnRequest = {
                        sender: accounts[0], // Use actual sender address
                        moduleAddress: moduleAddress!, // Use provided module address
                        moduleName: moduleName!, // Use provided module name
                        functionName: functionName!, // Use provided function name
                        typeArgs: runTimeParams, // Use converted runtime parameters
                        args: params || [], // Use provided parameters
                        chainId,
                    };

                    const rawTxnBase64: string =
                        await provider.createRawTransactionBuffer(rawTxnRequest);

                    // Send to wallet
                    const response: RawTransactionResponse =
                        await provider.signAndSendRawTransaction({
                            rawTxn: rawTxnBase64,
                            chainId,
                            meta: {
                                description: `Call ${moduleName}::${functionName}`, // Dynamic description
                            },
                        });

                    if (response.approved) {
                        const txHash = response.txHash || response.result || 'success';
                        addTransactions(txHash);
                        logger.info('Transaction sent successfully', { txHash, walletType: 'ribbit' });
                        return txHash;
                    } else {
                        throw new TransactionError(response.error || ERROR_MESSAGES.TRANSACTION_REJECTED);
                    }
                }
                default: {
                    throw new TransactionError(
                        `Raw transactions not supported for wallet: ${selectedWallet}`
                    );
                }
            }
        } catch (error) {
            const txError = error instanceof TransactionError 
                ? error 
                : new TransactionError(ERROR_MESSAGES.TRANSACTION_FAILED, undefined, error as Error);
            logger.error('Transaction failed', txError, { 
                walletType: selectedWallet,
                moduleAddress,
                moduleName,
                functionName 
            });
            throw txError;
        }
    };

    const signMessage = async (
        message: string,
        nonce?: string,
        account?: any,
        forceSign = false
    ) => {
        const provider = getCurrentProvider();
        if (!provider) return;

        // Generate secure nonce if not provided
        const secureNonce = nonce || generateNonce();

        switch (selectedWallet) {
            case 'starkey': {
                if (!walletCapabilities.signMessage) {
                    throw new SignMessageError('Message signing not supported by current wallet');
                }

                if (!accounts.length && !account) return;
                if (!accounts.length && account) {
                    accounts[0] = account;
                }
                if (getStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET) === 'true' && !forceSign) {
                    return;
                }

                setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'true');

                try {
                    const hexMessage = '0x' + Buffer.from(message, 'utf8').toString('hex');

                    const response = await provider.signMessage({
                        message: hexMessage,
                        nonce: secureNonce,
                    });

                    const { publicKey, signature } = response;
                    const verified = nacl.sign.detached.verify(
                        new TextEncoder().encode(message),
                        Uint8Array.from(Buffer.from(signature.slice(2), 'hex')),
                        Uint8Array.from(Buffer.from(publicKey.slice(2), 'hex'))
                    );

                    setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');
                    logger.info('Message signed successfully', { walletType: 'starkey' });
                    return { ...response, verified };
                } catch (error) {
                    setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');
                    throw new SignMessageError(ERROR_MESSAGES.SIGNING_FAILED, error as Error);
                }
            }
            case 'ribbit': {
                if (!walletCapabilities.signMessage) {
                    throw new SignMessageError('Message signing not supported by current wallet');
                }

                if (!accounts.length && !account) return;
                if (!accounts.length && account) {
                    accounts[0] = account;
                }
                if (getStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET) === 'true' && !forceSign) {
                    return;
                }

                setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'true');

                try {
                    const hexMessage = '0x' + Buffer.from(message, 'utf8').toString('hex');
                    const response: SignMessageResponse = await provider.signMessage({
                        message: hexMessage,
                        nonce: parseInt(secureNonce),
                        chainId: parseInt(getChainId()),
                    });

                    if (response.approved && response.publicKey && response.signature) {
                        const { publicKey, signature } = response;
                        const verified = nacl.sign.detached.verify(
                            new TextEncoder().encode(message),
                            Uint8Array.from(Buffer.from(signature.slice(2), 'hex')),
                            Uint8Array.from(Buffer.from(publicKey.slice(2), 'hex'))
                        );

                        setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');
                        logger.info('Message signed successfully', { walletType: 'ribbit' });
                        return { ...response, verified };
                    } else {
                        setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');
                        throw new SignMessageError(response.error || ERROR_MESSAGES.SIGNING_REJECTED);
                    }
                } catch (error) {
                    setStorageItem(STORAGE_KEYS.IS_SIGNING_WALLET, 'false');
                    throw new SignMessageError(ERROR_MESSAGES.SIGNING_FAILED, error as Error);
                }
            }
            default: {
                throw new SignMessageError(
                    `Message signing not supported for wallet: ${selectedWallet}`
                );
            }
        }
    };

    // Event handling for Starkey wallet only
    useEffect(() => {
        if (selectedWallet === 'starkey' && walletCapabilities.eventListeners) {
            const handleExtensionEvents = (event: any) => {
                if (event?.data?.name?.startsWith('starkey-')) {
                    switch (event?.data?.name) {
                        case 'starkey-extension-installed': {
                            checkIsExtensionInstalled();
                            break;
                        }
                        case 'starkey-wallet-updated': {
                            (async () => {
                                const responseAcc = await supraProvider.account();
                                if (responseAcc.length) {
                                    setAccounts(responseAcc);

                                    window.dispatchEvent(
                                        new CustomEvent(WALLET_EVENTS.CONNECTED, {
                                            detail: {
                                                timestamp: Date.now(),
                                                account: responseAcc[0],
                                            },
                                        })
                                    );

                                    await updateBalance();
                                    await getNetworkData();
                                } else {
                                    logger.debug('Starkey wallet updated: No accounts found - Resetting');
                                    resetWalletData();
                                    // router.push('/'); // Temporarily disabled to debug refresh
                                }
                                setLoading(false);
                            })();
                            break;
                        }
                        case 'starkey-wallet-disconnected': {
                            resetWalletData();
                            router.push('/');
                            setLoading(false);
                            break;
                        }
                        case 'starkey-window-removed': {
                            setLoading(false);
                            break;
                        }
                    }
                }
            };

            checkIsExtensionInstalled();
            window.addEventListener('message', handleExtensionEvents);
            return () => window.removeEventListener('message', handleExtensionEvents);
        }
    }, [selectedWallet, walletCapabilities, supraProvider]);

    const getAvailableWallets = useCallback(() => {
        const availableWallets: Array<{
            type: WalletType;
            name: string;
            isInstalled: boolean;
            capabilities: WalletCapabilities;
        }> = [];

        // Check each wallet type
        Object.entries(WALLET_CONFIGS).forEach(([walletType, config]) => {
            const provider = config.provider();
            const isInstalled = !!provider;

            switch (walletType as WalletType) {
                case 'starkey': {
                    availableWallets.push({
                        type: 'starkey',
                        name: 'Starkey Wallet',
                        isInstalled,
                        capabilities: config.capabilities,
                    });
                    break;
                }
                case 'ribbit': {
                    availableWallets.push({
                        type: 'ribbit',
                        name: 'Ribbit Wallet',
                        isInstalled,
                        capabilities: config.capabilities,
                    });
                    break;
                }
            }
        });

        return availableWallets;
    }, []);

    const updateSelectedWallet = (walletType: WalletType) => {
        setSelectedWallet(walletType);
        setWalletCapabilities(WALLET_CONFIGS[walletType].capabilities);
        setStoredWalletType(walletType);
    };

    return {
        // New wallet selection functionality
        selectedWallet,
        walletCapabilities,
        getAvailableWallets, // Add this new function

        // Existing interface (unchanged)
        getCurrentProvider,
        isExtensionInstalled,
        accounts,
        networkData,
        balance,
        transactions,
        selectedChainId,
        connectWallet, // Now accepts optional walletType parameter
        disconnectWallet,
        sendRawTransaction,
        signMessage,
        setSelectedChainId,
        // switchToChain,
        loading,
        // authFetch,
        // checkAndRevalidateToken,
        // signIn,
    };
};

export default useSupraMultiWallet;