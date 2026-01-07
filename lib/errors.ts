/**
 * Custom error classes for wallet operations
 */

/**
 * Base error class for all wallet-related errors
 */
export class WalletError extends Error {
    constructor(
        message: string,
        public readonly code?: string,
        public readonly cause?: Error
    ) {
        super(message);
        this.name = 'WalletError';
        Object.setPrototypeOf(this, WalletError.prototype);
    }
}

/**
 * Error thrown when wallet connection fails
 */
export class WalletConnectionError extends WalletError {
    constructor(message: string, cause?: Error) {
        super(message, 'WALLET_CONNECTION_ERROR', cause);
        this.name = 'WalletConnectionError';
        Object.setPrototypeOf(this, WalletConnectionError.prototype);
    }
}

/**
 * Error thrown when transaction fails
 */
export class TransactionError extends WalletError {
    constructor(message: string, public readonly txHash?: string, cause?: Error) {
        super(message, 'TRANSACTION_ERROR', cause);
        this.name = 'TransactionError';
        Object.setPrototypeOf(this, TransactionError.prototype);
    }
}

/**
 * Error thrown when message signing fails
 */
export class SignMessageError extends WalletError {
    constructor(message: string, cause?: Error) {
        super(message, 'SIGN_MESSAGE_ERROR', cause);
        this.name = 'SignMessageError';
        Object.setPrototypeOf(this, SignMessageError.prototype);
    }
}

/**
 * Error thrown when wallet is not installed
 */
export class WalletNotInstalledError extends WalletError {
    constructor(walletType: string) {
        super(`Wallet ${walletType} is not installed`, 'WALLET_NOT_INSTALLED');
        this.name = 'WalletNotInstalledError';
        Object.setPrototypeOf(this, WalletNotInstalledError.prototype);
    }
}

/**
 * Error thrown when network operation fails
 */
export class NetworkError extends WalletError {
    constructor(message: string, cause?: Error) {
        super(message, 'NETWORK_ERROR', cause);
        this.name = 'NetworkError';
        Object.setPrototypeOf(this, NetworkError.prototype);
    }
}

/**
 * Error thrown for invalid configuration
 */
export class ConfigurationError extends WalletError {
    constructor(message: string) {
        super(message, 'CONFIGURATION_ERROR');
        this.name = 'ConfigurationError';
        Object.setPrototypeOf(this, ConfigurationError.prototype);
    }
}
