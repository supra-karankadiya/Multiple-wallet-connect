'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
    Loader2,
    X,
    ExternalLink,
} from 'lucide-react';
import { WalletType } from '@/hooks/useSupraMultiWallet';
import useSupraMultiWallet from '@/hooks/useSupraMultiWallet';
import { STORAGE_KEYS, CACHE_TTL, TIMEOUTS, WALLET_DOWNLOAD_URLS, CONNECTION_MESSAGES } from '@/lib/constants';
import { getStorageItem, setStorageItem } from '@/lib/storage';
import { logger } from '@/lib/logger';
import starkeyIcon from '../assets/walletIcons/Starkey.png';
import ribbitIcon from '../assets/walletIcons/Ribbit.jpg';

// Re-export for backward compatibility
export const PROFILE_CACHE_KEY = STORAGE_KEYS.USER_PROFILE_CACHE;
export const PROFILE_CACHE_TIMESTAMP_KEY = STORAGE_KEYS.USER_PROFILE_CACHE_TIMESTAMP;

// Types
export interface UserProfile {
    address: string;
    username: string | null;
    profileImage: string | null;
}

interface ProfileCache {
    address: string;
    username: string | null;
    profileImage: string | null;
}

/**
 * Optional wallet icon URLs.
 * If provided, these will be used instead of the default bundled static images.
 * If not provided, the component will automatically use bundled PNG images.
 */
export interface WalletIcons {
    /** Custom URL for Starkey wallet icon (PNG recommended) */
    starkey?: string;
    /** Custom URL for Ribbit wallet icon (PNG recommended) */
    ribbit?: string;
}

export interface ConnectWalletHandlerProps {
    onConnect?: (account: string) => void;
    onDisconnect?: () => void;
    /**
     * Optional custom wallet icon URLs.
     * If not provided, bundled static images (Starkey.png, Ribbit.jpg) will be used automatically.
     * Images are automatically included in the package - no extra configuration needed.
     */
    walletIcons?: WalletIcons;
    children: (props: {
        isConnected: boolean;
        accounts: string[];
        loading: boolean;
        balance: string;
        userProfile: UserProfile | null;
        handleConnect: () => void;
        handleDisconnect: () => void;
    }) => React.ReactNode;
}

// Helper function to get wallet icon URL (provided or static fallback)
const getWalletIconUrl = (walletType: WalletType, providedUrl?: string): string => {
    if (providedUrl) {
        return providedUrl;
    }
    // Images are bundled as data URLs (strings) by tsup
    const staticIcon = walletType === 'starkey' ? starkeyIcon : ribbitIcon;
    return typeof staticIcon === 'string' ? staticIcon : String(staticIcon);
};

// Wallet configuration factory
const createWalletInfo = (walletIcons?: WalletIcons) => ({
    starkey: {
        name: 'Starkey Wallet',
        icon: (className?: string) => (
            <img
                src={getWalletIconUrl('starkey', walletIcons?.starkey)}
                alt="Starkey Wallet"
                className={className || "w-10 h-10 rounded-full"}
            />
        ),
        downloadUrl: WALLET_DOWNLOAD_URLS.starkey,
    },
    ribbit: {
        name: 'Ribbit Wallet',
        icon: (className?: string) => (
            <img
                src={getWalletIconUrl('ribbit', walletIcons?.ribbit)}
                alt="Ribbit Wallet"
                className={className || "w-10 h-10 rounded-full"}
            />
        ),
        downloadUrl: WALLET_DOWNLOAD_URLS.ribbit,
    },
} as const);

export const ConnectWalletHandler: React.FC<ConnectWalletHandlerProps> = ({
    onConnect,
    onDisconnect,
    walletIcons,
    children,
}) => {
    const WALLET_INFO = useMemo(() => createWalletInfo(walletIcons), [walletIcons]);
    // Core wallet hook
    const starKeyWalletHook = useSupraMultiWallet();
    const getAvailableWallets = starKeyWalletHook.getAvailableWallets;

    // State
    const [loading, setLoading] = useState<boolean>(false);
    const [showWalletModal, setShowWalletModal] = useState(false);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [walletBalance, setWalletBalance] = useState<string>('0.00');
    const [availableWallets, setAvailableWallets] = useState<
        Array<{
            type: WalletType;
            name: string;
            isInstalled: boolean;
            capabilities: any;
        }>
    >([]);
    const [recentWallet, setRecentWallet] = useState<WalletType | null>(null);
    const [selectedWallet, setSelectedWallet] = useState<WalletType | null>(null);
    const [hoveredWallet, setHoveredWallet] = useState<WalletType | null>(null);
    const [connectionStage, setConnectionStage] = useState<
        'idle' | 'connecting' | 'signing' | 'success' | 'error' | 'connected-not-signed'
    >('idle');
    const [connectionStageStartTime, setConnectionStageStartTime] = useState<number | null>(null);
    const [canClickOutside, setCanClickOutside] = useState(false);

    // Cache helper function
    const getProfileFromCache = useCallback((): ProfileCache | null => {
        try {
            if (typeof window === 'undefined') return null;

            const cachedData = getStorageItem(PROFILE_CACHE_KEY);
            const timestamp = getStorageItem(PROFILE_CACHE_TIMESTAMP_KEY);

            if (!cachedData || !timestamp) return null;

            const now = Date.now();
            const cacheTime = parseInt(timestamp);

            if (now - cacheTime > CACHE_TTL.PROFILE) {
                return null;
            }

            return JSON.parse(cachedData) as ProfileCache;
        } catch (error) {
            logger.error('Failed to read profile from cache', error as Error);
            return null;
        }
    }, []);

    // Balance update function
    const updateWalletBalance = useCallback(async () => {
        const provider = starKeyWalletHook.getCurrentProvider();
        if (!provider) return;

        try {
            await new Promise((resolve) => setTimeout(resolve, 1));

            switch (starKeyWalletHook.selectedWallet) {
                case 'starkey': {
                    const balance = await provider.balance();
                    if (balance && balance.formattedBalance) {
                        setWalletBalance(balance.formattedBalance);
                    }
                    break;
                }
                case 'ribbit': {
                    const walletBalanceRequest = {
                        chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || '6'),
                        resourceType: '0x1::supra_coin::SupraCoin',
                        decimals: 8,
                    };
                    try {
                        const balance = await provider.getWalletBalance(walletBalanceRequest);
                        const balanceStr = balance.balance;
                        logger.debug('Ribbit balance fetched', { balance: balanceStr });
                        if (balanceStr) {
                            setWalletBalance(balanceStr);
                        }
                    } catch (error) {
                        logger.error('Failed to fetch Ribbit balance', error as Error);
                        // Do not crash, just keep balance as is (0.00)
                    }
                    break;
                }
            }
        } catch (error) {
            logger.error('Failed to update wallet balance', error as Error);
        }
    }, [starKeyWalletHook.selectedWallet, starKeyWalletHook.getCurrentProvider]);

    // Connect wallet function
    const connectWallet = useCallback(async (walletType?: WalletType) => {
        if (walletType) {
            setLoading(true);
            setSelectedWallet(walletType);
            setConnectionStage('connecting');
            try {
                const success = await starKeyWalletHook.connectWallet(walletType);
                if (success) {
                    setStorageItem(STORAGE_KEYS.RECENT_WALLET, walletType);
                    setRecentWallet(walletType);
                    if (starKeyWalletHook.accounts.length > 0) {
                        onConnect?.(starKeyWalletHook.accounts[0]);
                    }
                }
            } catch (error: any) {
                logger.error('Failed to connect wallet', error as Error, { walletType });
                toast.error(`Connection failed: ${error.message || 'Unknown error'}`);
                setConnectionStage('idle');
            } finally {
                setLoading(false);
            }
        } else {
            handleConnectClick();
        }
    }, [starKeyWalletHook, onConnect]);

    // Handle connect click
    const handleConnectClick = () => {
        const installedWallets = availableWallets.filter((w) => w.isInstalled);

        if (installedWallets.length === 0) {
            setShowWalletModal(true);
        } else if (installedWallets.length === 1) {
            setShowWalletModal(true);
            //connectWallet(installedWallets[0].type);
        } else {
            setShowWalletModal(true);
        }
    };

    // Disconnect wallet function
    const handleDisconnectWallet = useCallback(async () => {
        setLoading(true);
        try {
            await starKeyWalletHook.disconnectWallet();
            setUserProfile(null);
            setWalletBalance('0.00');
            onDisconnect?.();
        } catch (error) {
            logger.error('Failed to disconnect wallet', error as Error);
        } finally {
            setLoading(false);
        }
    }, [starKeyWalletHook, onDisconnect]);

    // Get connection stage info
    const getConnectionStageInfo = useCallback(() => {
        const wallet = selectedWallet ? WALLET_INFO[selectedWallet] : null;

        switch (connectionStage) {
            case 'connecting':
                return {
                    title: `Waiting for ${wallet?.name || 'Wallet'}`,
                    subtitle: CONNECTION_MESSAGES.CONNECTING,
                    buttonText: 'Connecting',
                };
            case 'signing':
                return {
                    title: 'Sign to verify',
                    subtitle: CONNECTION_MESSAGES.SIGNING,
                    buttonText: 'Signing',
                };
            case 'success':
                return {
                    title: `Connected to ${wallet?.name.replace(' Wallet', '') || 'Wallet'}`,
                    subtitle: CONNECTION_MESSAGES.SUCCESS,
                    buttonText: 'Connected',
                };
            case 'error':
                return {
                    title: 'Error',
                    subtitle: CONNECTION_MESSAGES.ERROR,
                    buttonText: 'Close',
                };

            case 'connected-not-signed':
                return {
                    title: `Connected to ${wallet?.name.replace(' Wallet', '') || 'Wallet'}`,
                    subtitle: CONNECTION_MESSAGES.CONNECTED_NOT_SIGNED,
                    buttonText: 'Connected',
                };
            default:
                return null;
        }
    }, [connectionStage, selectedWallet, WALLET_INFO]);

    // Load recent wallet on mount
    useEffect(() => {
        const recent = getStorageItem(STORAGE_KEYS.RECENT_WALLET) as WalletType;
        if (recent && ['starkey', 'ribbit'].includes(recent)) {
            setRecentWallet(recent);
        }
    }, []);

    // Check available wallets - optimized with debouncing
    useEffect(() => {
        const checkWallets = () => {
            const wallets = getAvailableWallets();
            setAvailableWallets(wallets);
        };

        checkWallets();
        const interval = setInterval(checkWallets, TIMEOUTS.WALLET_CHECK_INTERVAL);
        const timeout = setTimeout(() => clearInterval(interval), TIMEOUTS.WALLET_CHECK_MAX_DURATION);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [getAvailableWallets]);

    // Update balance when wallet connects
    useEffect(() => {
        if (starKeyWalletHook.accounts.length > 0) {
            updateWalletBalance();
        }
    }, [starKeyWalletHook.accounts, starKeyWalletHook.selectedWallet]);

    // Listen for wallet events
    useEffect(() => {
        const handlePresignedState = () => { setConnectionStage(() => 'signing'); };
        const handlePostsignedState = () => {
            setConnectionStage('success');
            setTimeout(() => {
                setConnectionStage('idle');
                setShowWalletModal(false);
                updateWalletBalance();
            }, TIMEOUTS.MODAL_CLOSE_DELAY);
        };
        const handleWalletError = () => {
            if (connectionStage == "signing") {
                setConnectionStage(() => 'connected-not-signed');
            } else {
                setConnectionStage(() => 'error');
            }

            setTimeout(() => {
                setShowWalletModal(false);
                setSelectedWallet(null);
                setConnectionStage('idle');
                setLoading(false);
            }, TIMEOUTS.MODAL_CLOSE_DELAY);
        };

        const handleStarkeyEvents = (event: any) => {
            if (event?.data?.name?.startsWith('starkey-')) {
                switch (event?.data?.name) {
                    case 'starkey-wallet-updated':
                    case 'starkey-wallet-connected':
                        setTimeout(updateWalletBalance, 1);
                        break;
                    case 'starkey-wallet-disconnected':
                        setWalletBalance('0.00');
                        break;
                }
            }
        };

        window.addEventListener('presigned-state', handlePresignedState);
        window.addEventListener('postsigned-state', handlePostsignedState);
        window.addEventListener('wallet-error', handleWalletError);
        window.addEventListener('message', handleStarkeyEvents);

        return () => {
            window.removeEventListener('presigned-state', handlePresignedState);
            window.removeEventListener('postsigned-state', handlePostsignedState);
            window.removeEventListener('wallet-error', handleWalletError);
            window.removeEventListener('message', handleStarkeyEvents);
        };
    }, [connectionStage]);

    // Listen for profile updates
    useEffect(() => {
        const handleProfileUpdated = (event: CustomEvent<UserProfile>) => {
            const { address, username, profileImage } = event.detail;
            if (starKeyWalletHook.accounts[0] === address) {
                setUserProfile({ address, username, profileImage });
            }
        };

        window.addEventListener('profile-updated', handleProfileUpdated as EventListener);
        return () => {
            window.removeEventListener('profile-updated', handleProfileUpdated as EventListener);
        };
    }, [starKeyWalletHook.accounts]);

    // Periodic balance refresh - optimized with smart polling
    useEffect(() => {
        if (starKeyWalletHook.accounts.length > 0) {
            // Only poll when tab is active
            const handleVisibilityChange = () => {
                if (!document.hidden) {
                    updateWalletBalance();
                }
            };

            document.addEventListener('visibilitychange', handleVisibilityChange);
            const balanceInterval = setInterval(() => {
                if (!document.hidden) {
                    updateWalletBalance();
                }
            }, TIMEOUTS.BALANCE_POLL_INTERVAL);

            return () => {
                clearInterval(balanceInterval);
                document.removeEventListener('visibilitychange', handleVisibilityChange);
            };
        }
    }, [starKeyWalletHook.accounts, updateWalletBalance]);

    // Track connection stage timing
    useEffect(() => {
        if (connectionStage === 'connecting' || connectionStage === 'signing') {
            setConnectionStageStartTime(Date.now());
            setCanClickOutside(false);

            const timer = setTimeout(() => {
                setCanClickOutside(true);
            }, TIMEOUTS.CLICK_OUTSIDE_DELAY);

            return () => clearTimeout(timer);
        } else {
            setConnectionStageStartTime(null);
            setCanClickOutside(false);
        }
    }, [connectionStage]);

    // Handle modal close with loading state check
    const handleModalClose = useCallback((open: boolean) => {
        if (!open) {
            // Allow closing if:
            // 1. Connection stage is idle or success
            // 2. User has been in loading state for > 2s and can click outside
            if (
                connectionStage === 'idle' ||
                connectionStage === 'success' ||
                connectionStage === 'connected-not-signed' ||
                connectionStage === 'error' ||
                (canClickOutside && (connectionStage === 'connecting' || connectionStage === 'signing'))
            ) {
                setShowWalletModal(false);
                setSelectedWallet(null);
                setLoading(false);
                setCanClickOutside(false);
                setConnectionStageStartTime(null);
                setTimeout(() => {
                    setConnectionStage('idle');
                }, 100);
            }
        }
    }, [connectionStage, canClickOutside]);

    return (
        <>
            {children({
                isConnected: starKeyWalletHook.accounts.length > 0,
                accounts: starKeyWalletHook.accounts,
                loading: loading || starKeyWalletHook.loading,
                balance: walletBalance,
                userProfile,
                handleConnect: handleConnectClick,
                handleDisconnect: handleDisconnectWallet,
            })}

            {/* Wallet Selection Modal */}
            <Dialog
                open={showWalletModal}
                onOpenChange={handleModalClose}
            >
                <VisuallyHidden asChild><DialogTitle>Select a wallet</DialogTitle></VisuallyHidden>
                <VisuallyHidden asChild><DialogDescription>Select a wallet to connect to MyDApp</DialogDescription></VisuallyHidden>
                <DialogContent
                    className="z-[100] px-4 py-6 w-[90%] mx-auto max-w-sm bg-gradient-to-br from-brand-dark via-gray-900 to-brand-dark border border-brand-dark sm:rounded-3xl rounded-3xl"
                >


                    {/* Add visual indicator when clickable */}
                    {canClickOutside && (connectionStage === 'connecting' || connectionStage === 'signing') && (
                        <div className="absolute top-4 right-4">
                            <X className="h-5 w-5" />
                        </div>
                    )}

                    <div className="">
                        {connectionStage === 'idle' ? (
                            <>
                                <p className="text-center text-sm text-brand-light/75 mb-6 text-white">
                                    Select Wallet
                                </p>

                                <div className="space-y-3">
                                    {availableWallets.map((wallet) => {
                                        return (
                                            <div key={wallet.type} className="w-full relative">
                                                <motion.button
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.05, ease: 'easeInOut' }}
                                                    onClick={() => {
                                                        wallet.isInstalled
                                                            ? connectWallet(wallet.type)
                                                            : window.open(WALLET_INFO[wallet.type].downloadUrl, '_blank');
                                                    }}
                                                    type="button"
                                                    disabled={loading && wallet.isInstalled}
                                                    onMouseEnter={() => setHoveredWallet(wallet.type)}
                                                    onMouseLeave={() => setHoveredWallet(null)}
                                                    className="w-full px-4 py-2 rounded-2xl border border-gray-950/60 hover:border-gray-800/80 bg-gray-950/20 hover:bg-gray-900/40 transition-all duration-300 flex items-center gap-4 group"
                                                >
                                                    <div className="flex-shrink-0">
                                                        {WALLET_INFO[wallet.type].icon()}
                                                    </div>

                                                    <div className="flex-1 text-left">
                                                        <h3 className="font-medium text-white">
                                                            {WALLET_INFO[wallet.type].name}
                                                        </h3>
                                                        {!wallet.isInstalled && (
                                                            <p className="text-sm text-gray-400">
                                                                Not installed - Click to download
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="flex-shrink-0">
                                                        {recentWallet === wallet.type && wallet.isInstalled ? (
                                                            <span className="bg-gray-800/60 text-gray-300 text-xs px-3 py-1 rounded-full border border-gray-700/40">
                                                                Recent
                                                            </span>
                                                        ) : wallet.isInstalled ? (
                                                            loading && wallet.type === selectedWallet ? (
                                                                <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                                                            ) : (
                                                                hoveredWallet === wallet.type && (
                                                                    <span className="text-gray-400 text-sm font-medium">
                                                                        Connect
                                                                    </span>
                                                                )
                                                            )
                                                        ) : (
                                                            <ExternalLink className="h-4 w-4 text-gray-500" />
                                                        )}
                                                    </div>
                                                </motion.button>
                                            </div>
                                        );
                                    })}
                                </div>


                            </>
                        ) : (
                                            <div className="w-full text-center py-8">
                                {(() => {
                                    const stageInfo = getConnectionStageInfo();
                                    const wallet = selectedWallet ? WALLET_INFO[selectedWallet] : null;

                                    return (
                                        <>
                                            <div className="relative flex justify-center mb-6">
                                                {connectionStage === 'success' || connectionStage === 'connected-not-signed' ? (
                                                    <div className="w-20 h-20 rounded-full border-4 border-green-500 flex items-center justify-center">
                                                        {wallet && (
                                                            <div className="w-12 h-12 flex items-center justify-center">
                                                                {wallet.icon('w-12 h-12 rounded-full')}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : connectionStage === 'error' ? (
                                                    <div className="w-20 h-20 rounded-full border-4 border-red-500 flex items-center justify-center">
                                                        {wallet && (
                                                            <div className="w-12 h-12 flex items-center justify-center">
                                                                {wallet.icon('w-12 h-12 rounded-full')}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="relative">
                                                        <div className="w-20 h-20 rounded-full border-4 border-gray-600 border-t-gray-400 animate-spin"></div>
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            {wallet && (
                                                                <div className="w-12 h-12 flex items-center justify-center">
                                                                    {wallet.icon('w-12 h-12 rounded-full')}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-semibold text-white mb-2">
                                                {stageInfo?.title}
                                            </h3>

                                            <p className="text-sm text-gray-400 mb-6">
                                                {stageInfo?.subtitle}
                                            </p>

                                            <Button
                                                disabled
                                                className="w-full bg-gray-700 text-gray-400 cursor-not-allowed rounded-2xl py-3"
                                            >
                                                {stageInfo?.buttonText}
                                            </Button>
                                        </>
                                    );
                                })()}
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default ConnectWalletHandler;