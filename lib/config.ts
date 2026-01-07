/**
 * Configuration management for the wallet library
 */

import { DEFAULT_CHAIN_IDS } from './constants';

export interface WalletConfig {
    rpcUrl?: {
        testnet?: string;
        mainnet?: string;
    };
    chainId?: string;
    enableLogging?: boolean;
    balancePollInterval?: number;
    walletDetectionTimeout?: number;
}

const defaultConfig: Required<WalletConfig> = {
    rpcUrl: {
        testnet: 'https://rpc-testnet.supra.com',
        mainnet: 'https://rpc-mainnet.supra.com',
    },
    chainId: process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || DEFAULT_CHAIN_IDS.TESTNET,
    enableLogging: process.env.NODE_ENV === 'development',
    balancePollInterval: 30000,
    walletDetectionTimeout: 3000,
};

let config: Required<WalletConfig> = { ...defaultConfig };

/**
 * Initialize wallet configuration
 */
export function initConfig(userConfig?: WalletConfig): void {
    config = {
        rpcUrl: {
            testnet: userConfig?.rpcUrl?.testnet || defaultConfig.rpcUrl.testnet,
            mainnet: userConfig?.rpcUrl?.mainnet || defaultConfig.rpcUrl.mainnet,
        },
        chainId: userConfig?.chainId || defaultConfig.chainId,
        enableLogging: userConfig?.enableLogging ?? defaultConfig.enableLogging,
        balancePollInterval: userConfig?.balancePollInterval || defaultConfig.balancePollInterval,
        walletDetectionTimeout: userConfig?.walletDetectionTimeout || defaultConfig.walletDetectionTimeout,
    };
}

/**
 * Get current configuration
 */
export function getConfig(): Readonly<Required<WalletConfig>> {
    return { ...config };
}

/**
 * Get RPC URL based on chain ID
 */
export function getRpcUrl(chainId?: string): string {
    const targetChainId = chainId || config.chainId;
    const isMainnet = targetChainId === DEFAULT_CHAIN_IDS.MAINNET;
    return isMainnet ? config.rpcUrl.mainnet : config.rpcUrl.testnet;
}

/**
 * Get current chain ID
 */
export function getChainId(): string {
    return config.chainId;
}

// Initialize with defaults
initConfig();
