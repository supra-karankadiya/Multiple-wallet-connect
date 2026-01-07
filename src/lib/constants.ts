/**
 * Constants and configuration values for the wallet library
 */

// Storage keys
export const STORAGE_KEYS = {
    SELECTED_WALLET: 'multiwallet.selectedWallet',
    RECENT_WALLET: 'recent_wallet_type',
    USER_PROFILE_CACHE: 'user_profile_cache',
    USER_PROFILE_CACHE_TIMESTAMP: 'user_profile_cache_timestamp',
    IS_SIGNING_WALLET: 'isSigningWallet',
    STARKEY_ACCOUNTS: 'starkey.accounts.0',
} as const;

// Cache TTL (Time To Live) in milliseconds
export const CACHE_TTL = {
    PROFILE: 600 * 1000, // 10 minutes
    BALANCE: 30 * 1000, // 30 seconds
} as const;

// Timeouts and intervals (in milliseconds)
export const TIMEOUTS = {
    WALLET_DETECTION_POLL: 3000, // 3 seconds (reduced from 5s)
    WALLET_CHECK_INTERVAL: 2000, // 2 seconds
    WALLET_CHECK_MAX_DURATION: 30000, // 30 seconds
    CONNECTION_TIMEOUT: 30000, // 30 seconds
    BALANCE_POLL_INTERVAL: 30000, // 30 seconds
    MODAL_CLOSE_DELAY: 2500, // 2.5 seconds
    CLICK_OUTSIDE_DELAY: 2000, // 2 seconds
} as const;

// Wallet configuration
export const WALLET_DOWNLOAD_URLS = {
    starkey: 'https://chromewebstore.google.com/detail/starkey-wallet-the-offici/hcjhpkgbmechpabifbggldplacolbkoh',
    ribbit: 'https://ribbitwallet.com',
} as const;

// Default chain IDs
export const DEFAULT_CHAIN_IDS = {
    TESTNET: '6',
    MAINNET: '8',
} as const;

// Error messages
export const ERROR_MESSAGES = {
    WALLET_NOT_INSTALLED: 'Wallet extension not installed',
    CONNECTION_FAILED: 'Failed to connect wallet',
    CONNECTION_REJECTED: 'Connection rejected by user',
    NO_ACCOUNT_FOUND: 'No account found',
    SIGNING_FAILED: 'Message signing failed',
    SIGNING_REJECTED: 'Message signing rejected',
    TRANSACTION_FAILED: 'Transaction failed',
    TRANSACTION_REJECTED: 'Transaction rejected',
    NETWORK_ERROR: 'Network error occurred',
    UNSUPPORTED_WALLET: 'Unsupported wallet type',
    INVALID_ADDRESS: 'Invalid wallet address',
} as const;

// Connection stage messages
export const CONNECTION_MESSAGES = {
    CONNECTING: 'Connecting to wallet...',
    SIGNING: 'Please sign the message to verify your account',
    SUCCESS: 'Successfully connected',
    ERROR: 'Connection failed',
    CONNECTED_NOT_SIGNED: 'Connected but signature rejected',
} as const;
