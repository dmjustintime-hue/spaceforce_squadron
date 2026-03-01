/**
 * Caching Utilities
 * Consolidates caching patterns for memory and storage-based caches.
 * Provides LRU cache, TTL-based cache, and storage wrapper implementations.
 */

/**
 * Simple in-memory cache with optional TTL
 */
export class MemoryCache {
    constructor(options = {}) {
        this.data = new Map();
        this.ttl = options.ttl || null; // milliseconds, null = no expiry
        this.maxSize = options.maxSize || 100;
        this.onEvict = options.onEvict || null;
    }
    
    /**
     * Get value from cache
     */
    get(key) {
        const entry = this.data.get(key);
        if (!entry) return null;
        
        // Check expiry
        if (entry.expiresAt && Date.now() > entry.expiresAt) {
            this.data.delete(key);
            return null;
        }
        
        return entry.value;
    }
    
    /**
     * Set value in cache
     */
    set(key, value) {
        // Evict old entry if exists
        if (this.data.has(key)) {
            this.data.delete(key);
        }
        
        // Check size limit
        if (this.data.size >= this.maxSize) {
            const firstKey = this.data.keys().next().value;
            this.data.delete(firstKey);
            this.onEvict?.(firstKey);
        }
        
        // Add new entry
        this.data.set(key, {
            value,
            expiresAt: this.ttl ? Date.now() + this.ttl : null
        });
    }
    
    /**
     * Check if key exists
     */
    has(key) {
        return this.get(key) !== null;
    }
    
    /**
     * Delete entry
     */
    delete(key) {
        return this.data.delete(key);
    }
    
    /**
     * Clear cache
     */
    clear() {
        this.data.clear();
    }
    
    /**
     * Get cache size
     */
    get size() {
        return this.data.size;
    }
}

/**
 * LRU (Least Recently Used) Cache
 */
export class LRUCache {
    constructor(maxSize = 100) {
        this.maxSize = maxSize;
        this.cache = new Map();
    }
    
    /**
     * Get value and mark as recently used
     */
    get(key) {
        if (!this.cache.has(key)) {
            return null;
        }
        
        // Move to end (most recent)
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        
        return value;
    }
    
    /**
     * Set value and mark as recently used
     */
    set(key, value) {
        // Remove if exists
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }
        
        // Remove least recently used if at capacity
        if (this.cache.size >= this.maxSize) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
        
        this.cache.set(key, value);
    }
    
    /**
     * Check if key exists
     */
    has(key) {
        return this.cache.has(key);
    }
    
    /**
     * Delete entry
     */
    delete(key) {
        return this.cache.delete(key);
    }
    
    /**
     * Clear cache
     */
    clear() {
        this.cache.clear();
    }
    
    /**
     * Get cache size
     */
    get size() {
        return this.cache.size;
    }
    
    /**
     * Get cache stats
     */
    getStats() {
        return {
            size: this.cache.size,
            maxSize: this.maxSize,
            utilization: (this.cache.size / this.maxSize * 100).toFixed(1) + '%'
        };
    }
}

/**
 * Two-level cache: memory + storage (localStorage/IndexedDB)
 */
export class HybridCache {
    constructor(options = {}) {
        this.namespace = options.namespace || 'cache';
        this.useStorage = options.useStorage || false;
        this.storageTtl = options.storageTtl || 24 * 60 * 60 * 1000; // 24 hours
        this.memoryCache = new MemoryCache({ maxSize: options.maxMemorySize || 100 });
    }
    
    /**
     * Get from cache (memory first, then storage)
     */
    get(key) {
        // Try memory cache first
        let value = this.memoryCache.get(key);
        if (value !== null) return value;
        
        // Try storage
        if (this.useStorage) {
            try {
                const stored = localStorage.getItem(`${this.namespace}:${key}`);
                if (stored) {
                    const { value, expiresAt } = JSON.parse(stored);
                    if (!expiresAt || Date.now() < expiresAt) {
                        // Cache in memory for future access
                        this.memoryCache.set(key, value);
                        return value;
                    } else {
                        // Expired, remove from storage
                        localStorage.removeItem(`${this.namespace}:${key}`);
                    }
                }
            } catch (e) {
                console.warn('HybridCache: Storage read failed', e);
            }
        }
        
        return null;
    }
    
    /**
     * Set in cache (memory + optionally storage)
     */
    set(key, value) {
        // Always cache in memory
        this.memoryCache.set(key, value);
        
        // Optionally cache in storage
        if (this.useStorage) {
            try {
                const entry = {
                    value,
                    expiresAt: Date.now() + this.storageTtl
                };
                localStorage.setItem(`${this.namespace}:${key}`, JSON.stringify(entry));
            } catch (e) {
                console.warn('HybridCache: Storage write failed', e);
            }
        }
    }
    
    /**
     * Delete from cache
     */
    delete(key) {
        this.memoryCache.delete(key);
        if (this.useStorage) {
            localStorage.removeItem(`${this.namespace}:${key}`);
        }
    }
    
    /**
     * Clear cache
     */
    clear() {
        this.memoryCache.clear();
        
        if (this.useStorage) {
            const keysToDelete = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith(`${this.namespace}:`)) {
                    keysToDelete.push(key);
                }
            }
            keysToDelete.forEach(key => localStorage.removeItem(key));
        }
    }
    
    /**
     * Get cache stats
     */
    getStats() {
        return {
            memory: {
                size: this.memoryCache.size,
                maxSize: this.memoryCache.maxSize
            },
            storage: this.useStorage ? this.countStorageEntries() : 0
        };
    }
    
    /**
     * Count storage entries
     */
    countStorageEntries() {
        let count = 0;
        for (let i = 0; i < localStorage.length; i++) {
            if (localStorage.key(i).startsWith(`${this.namespace}:`)) {
                count++;
            }
        }
        return count;
    }
}

/**
 * Request deduplication cache
 * Prevents duplicate concurrent requests for the same resource
 */
export class RequestCache {
    constructor() {
        this.requests = new Map();
    }
    
    /**
     * Get or create request promise
     */
    async getOrCreate(key, asyncFn) {
        // Return existing request if in progress
        if (this.requests.has(key)) {
            return this.requests.get(key);
        }
        
        // Create new request
        const promise = asyncFn().finally(() => {
            this.requests.delete(key);
        });
        
        this.requests.set(key, promise);
        return promise;
    }
    
    /**
     * Clear specific request
     */
    clear(key) {
        return this.requests.delete(key);
    }
    
    /**
     * Clear all requests
     */
    clearAll() {
        this.requests.clear();
    }
    
    /**
     * Get pending requests count
     */
    getPendingCount() {
        return this.requests.size;
    }
}

/**
 * Cache decorators/wrappers
 */

/**
 * Create cached version of async function
 */
export function cacheAsyncResult(asyncFn, cache = new MemoryCache({ ttl: 60000 })) {
    return async function cachedAsync(...args) {
        const key = JSON.stringify(args);
        let cached = cache.get(key);
        
        if (cached !== null) {
            return cached;
        }
        
        const result = await asyncFn(...args);
        cache.set(key, result);
        return result;
    };
}

/**
 * Create memoized version of function
 */
export function memoize(fn, cache = new LRUCache(100)) {
    return function memoized(...args) {
        const key = JSON.stringify(args);
        
        if (cache.has(key)) {
            return cache.get(key);
        }
        
        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
}

/**
 * Cache invalidation helper
 */
export class CacheInvalidation {
    constructor() {
        this.caches = [];
    }
    
    /**
     * Register cache for invalidation
     */
    register(cache) {
        this.caches.push(cache);
    }
    
    /**
     * Invalidate specific key across all caches
     */
    invalidateKey(key) {
        this.caches.forEach(cache => {
            if (cache.delete) {
                cache.delete(key);
            }
        });
    }
    
    /**
     * Invalidate all caches
     */
    invalidateAll() {
        this.caches.forEach(cache => {
            if (cache.clear) {
                cache.clear();
            }
        });
    }
    
    /**
     * Get stats from all caches
     */
    getStats() {
        return this.caches.map((cache, index) => ({
            index,
            stats: cache.getStats?.()
        }));
    }
}
