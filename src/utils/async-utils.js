/**
 * Async/Promise Utilities
 * Consolidates error handling patterns and common async operation patterns.
 * Eliminates scattered try-catch blocks and improves async error handling.
 */

/**
 * Retry logic for failed async operations
 * @param {Function} asyncFn - Async function to retry
 * @param {number} maxRetries - Maximum attempts
 * @param {number} delayMs - Delay between retries
 * @param {Function} onRetry - Optional callback after each retry
 */
export async function retryAsync(asyncFn, maxRetries = 3, delayMs = 1000, onRetry) {
    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await asyncFn();
        } catch (error) {
            lastError = error;
            if (attempt < maxRetries) {
                onRetry?.(attempt, error);
                await delay(delayMs);
            }
        }
    }
    
    throw lastError;
}

/**
 * Simple delay utility
 * @param {number} ms - Milliseconds to delay
 */
export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Timeout wrapper for async operations
 * @param {Promise} promise - Promise to wrap
 * @param {number} timeoutMs - Timeout in milliseconds
 * @param {string} timeoutMessage - Error message on timeout
 */
export async function withTimeout(promise, timeoutMs = 5000, timeoutMessage = 'Operation timeout') {
    return Promise.race([
        promise,
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error(timeoutMessage)), timeoutMs)
        )
    ]);
}

/**
 * Sequential async execution
 * @param {Array<Function>} asyncFns - Array of async functions
 */
export async function executeSequentially(asyncFns) {
    const results = [];
    for (const fn of asyncFns) {
        results.push(await fn());
    }
    return results;
}

/**
 * Parallel execution with error handling
 * @param {Array<Function>} asyncFns - Array of async functions
 * @param {boolean} failFast - Reject on first error
 */
export async function executeInParallel(asyncFns, failFast = false) {
    if (failFast) {
        return Promise.all(asyncFns.map(fn => fn()));
    }
    
    return Promise.allSettled(asyncFns.map(fn => fn()))
        .then(results =>
            results.map((result, index) => ({
                index,
                status: result.status,
                value: result.status === 'fulfilled' ? result.value : null,
                error: result.status === 'rejected' ? result.reason : null
            }))
        );
}

/**
 * Debounce async operations
 * @param {Function} asyncFn - Async function to debounce
 * @param {number} delayMs - Debounce delay
 */
export function debounceAsync(asyncFn, delayMs = 300) {
    let timeoutId;
    let lastPromise;
    
    return async function debouncedAsync(...args) {
        clearTimeout(timeoutId);
        return new Promise((resolve, reject) => {
            timeoutId = setTimeout(async () => {
                try {
                    lastPromise = asyncFn(...args);
                    const result = await lastPromise;
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            }, delayMs);
        });
    };
}

/**
 * Throttle async operations
 * @param {Function} asyncFn - Async function to throttle
 * @param {number} delayMs - Throttle delay
 */
export function throttleAsync(asyncFn, delayMs = 300) {
    let isWaiting = false;
    let lastArgs;
    let shouldRun = false;
    
    return async function throttledAsync(...args) {
        lastArgs = args;
        
        if (!isWaiting) {
            isWaiting = true;
            try {
                return await asyncFn(...args);
            } finally {
                await delay(delayMs);
                isWaiting = false;
                
                if (shouldRun) {
                    shouldRun = false;
                    return throttledAsync(...lastArgs);
                }
            }
        } else {
            shouldRun = true;
        }
    };
}

/**
 * Cache async function results
 * @param {Function} asyncFn - Async function to cache
 * @param {number} ttlMs - Time to live for cache entries
 */
export function cacheAsync(asyncFn, ttlMs = 60000) {
    const cache = new Map();
    
    return async function cachedAsync(...args) {
        const key = JSON.stringify(args);
        const cached = cache.get(key);
        
        if (cached && Date.now() < cached.expiresAt) {
            return cached.value;
        }
        
        const result = await asyncFn(...args);
        cache.set(key, {
            value: result,
            expiresAt: Date.now() + ttlMs
        });
        
        return result;
    };
}

/**
 * Safe async execution with fallback
 * @param {Function} primaryFn - Primary async function
 * @param {Function} fallbackFn - Fallback if primary fails
 */
export async function asyncWithFallback(primaryFn, fallbackFn) {
    try {
        return await primaryFn();
    } catch (error) {
        console.warn('Primary async operation failed, using fallback:', error);
        try {
            return await fallbackFn();
        } catch (fallbackError) {
            console.error('Fallback also failed:', fallbackError);
            throw fallbackError;
        }
    }
}

/**
 * Async operation with progress callback
 * @param {Function} asyncFn - Async function
 * @param {Function} onProgress - Progress callback
 */
export async function asyncWithProgress(asyncFn, onProgress) {
    return new Promise((resolve, reject) => {
        Promise.resolve()
            .then(() => {
                onProgress?.(0, 'Starting...');
                return asyncFn(onProgress);
            })
            .then(result => {
                onProgress?.(100, 'Complete');
                resolve(result);
            })
            .catch(error => {
                onProgress?.(100, 'Error');
                reject(error);
            });
    });
}

/**
 * Queue for serializing async operations
 */
export class AsyncQueue {
    constructor() {
        this.queue = [];
        this.isProcessing = false;
    }
    
    /**
     * Add async operation to queue
     * @param {Function} asyncFn - Async function to queue
     */
    enqueue(asyncFn) {
        return new Promise((resolve, reject) => {
            this.queue.push({ asyncFn, resolve, reject });
            this.processQueue();
        });
    }
    
    async processQueue() {
        if (this.isProcessing || this.queue.length === 0) return;
        
        this.isProcessing = true;
        while (this.queue.length > 0) {
            const { asyncFn, resolve, reject } = this.queue.shift();
            try {
                const result = await asyncFn();
                resolve(result);
            } catch (error) {
                reject(error);
            }
        }
        this.isProcessing = false;
    }
    
    /**
     * Clear the queue
     */
    clear() {
        this.queue = [];
    }
    
    /**
     * Get queue size
     */
    get size() {
        return this.queue.length;
    }
}

/**
 * Pool for managing async operations with concurrency limit
 */
export class AsyncPool {
    constructor(concurrency = 4) {
        this.concurrency = concurrency;
        this.running = 0;
        this.queue = [];
    }
    
    /**
     * Run async function in pool
     * @param {Function} asyncFn - Async function
     */
    run(asyncFn) {
        return new Promise((resolve, reject) => {
            this.queue.push({ asyncFn, resolve, reject });
            this.process();
        });
    }
    
    async process() {
        while (this.running < this.concurrency && this.queue.length > 0) {
            this.running++;
            const { asyncFn, resolve, reject } = this.queue.shift();
            
            try {
                const result = await asyncFn();
                resolve(result);
            } catch (error) {
                reject(error);
            } finally {
                this.running--;
                this.process();
            }
        }
    }
    
    /**
     * Get pool statistics
     */
    getStats() {
        return {
            running: this.running,
            queued: this.queue.length,
            total: this.running + this.queue.length
        };
    }
}
