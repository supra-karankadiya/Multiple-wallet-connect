/**
 * Structured logging utility for the wallet library
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
    level: LogLevel;
    message: string;
    timestamp: number;
    context?: Record<string, unknown>;
    error?: Error;
}

class Logger {
    private isDevelopment = process.env.NODE_ENV === 'development';

    private log(level: LogLevel, message: string, context?: Record<string, unknown>, error?: Error): void {
        if (!this.isDevelopment && level === 'debug') {
            return; // Skip debug logs in production
        }

        const entry: LogEntry = {
            level,
            message,
            timestamp: Date.now(),
            context,
            error,
        };

        const logMethod = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
        
        if (error) {
            logMethod(`[${level.toUpperCase()}] ${message}`, {
                ...context,
                error: {
                    name: error.name,
                    message: error.message,
                    stack: error.stack,
                },
            });
        } else {
            logMethod(`[${level.toUpperCase()}] ${message}`, context || {});
        }
    }

    debug(message: string, context?: Record<string, unknown>): void {
        this.log('debug', message, context);
    }

    info(message: string, context?: Record<string, unknown>): void {
        this.log('info', message, context);
    }

    warn(message: string, context?: Record<string, unknown>): void {
        this.log('warn', message, context);
    }

    error(message: string, error?: Error, context?: Record<string, unknown>): void {
        this.log('error', message, context, error);
    }
}

export const logger = new Logger();
