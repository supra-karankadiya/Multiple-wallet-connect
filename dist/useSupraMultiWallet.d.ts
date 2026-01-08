import { WalletType } from './useSupraMultiWallet';

// Wallet connect options interface
export interface WalletConnectOptions {
    walletType?: WalletType;
    chainId?: string;
    autoSwitchNetwork?: boolean;
}

// Wallet capabilities interface
export interface WalletCapabilities {
    signMessage: boolean;
    accountSwitching: boolean;
    networkSwitching: boolean;
    rawTransactions: boolean;
    eventListeners: boolean;
    tokenRevalidation: boolean;
}

// Hook return type
export interface UseSupraMultiWalletReturn {
    // Wallet selection
    selectedWallet: WalletType;
    walletCapabilities: WalletCapabilities;
    getAvailableWallets: () => Array<{
        type: WalletType;
        name: string;
        isInstalled: boolean;
        capabilities: WalletCapabilities;
    }>;

    // Starkey wallet interface properties
    isConnected: boolean;
    isStarkeyInstalled: boolean;
    account: string | null;
    balance: string | null;
    chainId: string | null;

    // Existing interface
    getCurrentProvider: () => any;
    isExtensionInstalled: boolean;
    accounts: string[];
    networkData: any;
    transactions: { hash: string }[];
    selectedChainId: string;

    // Starkey wallet methods
    switchNetwork: (chainId: string) => Promise<void>;
    updateBalance: (address: string) => Promise<void>;
    sendTransaction: (payload: any) => Promise<string | null>;
    sendTx: (payload: any) => Promise<string | null>;
    sendAutomationTransaction: (payload: any) => Promise<string | null>;

    // Connection methods
    connectWallet: (options?: WalletConnectOptions) => Promise<boolean>;
    disconnectWallet: () => Promise<void>;
    sendRawTransaction: (
        moduleAddress?: string,
        moduleName?: string,
        functionName?: string,
        params?: any[],
        runTimeParams?: any[],
        txExpiryTime?: number
    ) => Promise<any>;
    signMessage: (
        message: string,
        nonce?: string,
        account?: any,
        forceSign?: boolean
    ) => Promise<any>;
    setSelectedChainId: (chainId: string) => void;

    // State
    loading: boolean;
}

// Export the hook
declare const useSupraMultiWallet: () => UseSupraMultiWalletReturn;

export default useSupraMultiWallet;

// Export types
export { WalletType };

// Export constants
export declare const WALLET_EVENTS: {
    CONNECTED: 'wallet-connected';
    PRESIGNED_STATE: 'presigned-state';
    POSTSIGNED_STATE: 'postsigned-state';
    ERROR: 'wallet-error';
};