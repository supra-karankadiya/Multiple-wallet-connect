/**
 * Storage utilities with fallback mechanisms
 */

import { STORAGE_KEYS } from './constants';
import { logger } from './logger';

type StorageType = 'localStorage' | 'sessionStorage' | 'cookie';

/**
 * Set item in storage with fallback
 */
export function setStorageItem(key: string, value: string, preferredType: StorageType = 'localStorage'): boolean {
    const types: StorageType[] = preferredType === 'localStorage' 
        ? ['localStorage', 'sessionStorage', 'cookie']
        : preferredType === 'sessionStorage'
        ? ['sessionStorage', 'localStorage', 'cookie']
        : ['cookie', 'localStorage', 'sessionStorage'];

    for (const type of types) {
        try {
            switch (type) {
                case 'localStorage':
                    if (typeof window !== 'undefined' && window.localStorage) {
                        window.localStorage.setItem(key, value);
                        return true;
                    }
                    break;
                case 'sessionStorage':
                    if (typeof window !== 'undefined' && window.sessionStorage) {
                        window.sessionStorage.setItem(key, value);
                        return true;
                    }
                    break;
                case 'cookie':
                    if (typeof document !== 'undefined') {
                        document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
                        return true;
                    }
                    break;
            }
        } catch (error) {
            logger.warn(`Failed to set ${key} in ${type}`, { error });
        }
    }
    return false;
}

/**
 * Get item from storage with fallback
 */
export function getStorageItem(key: string): string | null {
    // Try localStorage first
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            const value = window.localStorage.getItem(key);
            if (value !== null) return value;
        }
    } catch (error) {
        logger.warn(`Failed to read ${key} from localStorage`, { error });
    }

    // Try sessionStorage
    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            const value = window.sessionStorage.getItem(key);
            if (value !== null) return value;
        }
    } catch (error) {
        logger.warn(`Failed to read ${key} from sessionStorage`, { error });
    }

    // Try cookie
    try {
        if (typeof document !== 'undefined') {
            const match = document.cookie
                .split('; ')
                .find((r) => r.startsWith(key + '='));
            if (match) {
                return decodeURIComponent(match.split('=').slice(1).join('='));
            }
        }
    } catch (error) {
        logger.warn(`Failed to read ${key} from cookie`, { error });
    }

    return null;
}

/**
 * Remove item from all storage types
 */
export function removeStorageItem(key: string): void {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.removeItem(key);
        }
    } catch (error) {
        // Silent fail
    }

    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            window.sessionStorage.removeItem(key);
        }
    } catch (error) {
        // Silent fail
    }

    try {
        if (typeof document !== 'undefined') {
            document.cookie = `${key}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
        }
    } catch (error) {
        // Silent fail
    }
}

/**
 * Get cookie value
 */
function getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null;
    const match = document.cookie
        .split('; ')
        .find((r) => r.startsWith(name + '='));
    return match
        ? decodeURIComponent(match.split('=').slice(1).join('='))
        : null;
}

export { getCookie };
