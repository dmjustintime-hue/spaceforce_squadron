/**
 * Promise Utilities
 * Lightweight helpers for common async patterns: timeout, retry, raceTimeout, and safeExecute.
 */

export async function timeout(promise, ms, errMsg = 'Operation timed out') {
    let id;
    const timer = new Promise((_, rej) => id = setTimeout(() => rej(new Error(errMsg)), ms));
    try {
        return await Promise.race([promise, timer]);
    } finally {
        clearTimeout(id);
    }
}

export async function retry(fn, { attempts = 3, delayMs = 300, retryOn = () => true } = {}) {
    let lastErr;
    for (let i = 0; i < attempts; i++) {
        try {
            return await fn(i);
        } catch (e) {
            lastErr = e;
            if (i === attempts - 1 || !retryOn(e)) break;
            await new Promise(r => setTimeout(r, delayMs));
        }
    }
    throw lastErr;
}

export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * safeExecute(fn, fallback)
 * Executes async fn and returns its result, but never throws — returns fallback on error.
 *
 * Usage:
 * const res = await safeExecute(() => fetch(url).then(r=>r.json()), null);
 */
export async function safeExecute(fn, fallback = null) {
    try {
        return await fn();
    } catch (e) {
        console.warn('safeExecute caught', e);
        return fallback;
    }
}