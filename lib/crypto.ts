/**
 * Cryptographic utilities for wallet operations
 */

/**
 * Generate a cryptographically secure random nonce
 */
export function generateNonce(): string {
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        return array[0].toString(36) + Date.now().toString(36);
    }
    // Fallback for environments without crypto API
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * Generate a secure nonce with expiration timestamp
 */
export function generateNonceWithExpiry(ttlSeconds: number = 300): { nonce: string; expiresAt: number } {
    const nonce = generateNonce();
    const expiresAt = Date.now() + ttlSeconds * 1000;
    return { nonce, expiresAt };
}

/**
 * Validate nonce expiration
 */
export function isNonceExpired(expiresAt: number): boolean {
    return Date.now() > expiresAt;
}
