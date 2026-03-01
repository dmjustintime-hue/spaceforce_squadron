/**
 * Quick-Wins Helper
 * Small non-invasive helpers used across UI and dev flows:
 * - toastSafe: shows toast if toast util available, otherwise console.logs
 * - fetchJsonSafe: small wrapper around fetch + promise-utils.timeout + retry
 */

import { timeout, retry, safeExecute } from '../utils/promise-utils.js';

export function toastSafe(message, type = 'info', opts = {}) {
    try {
        if (window.toast && typeof window.toast[type] === 'function') {
            window.toast[type](message, opts);
            return;
        }
        // fallback: create minimal ephemeral UI
        const el = document.createElement('div');
        el.innerText = `[${type.toUpperCase()}] ${message}`;
        el.style.cssText = 'position:fixed;right:16px;bottom:16px;background:#062626;color:#fff;padding:8px 12px;border-radius:6px;z-index:99999;font-family:Orbitron, sans-serif;';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), opts.durationMs || 3500);
    } catch (e) {
        console.log(`${type}: ${message}`);
    }
}

/**
 * fetchJsonSafe(url, options, { timeoutMs, retries })
 * Uses timeout + retry to perform resilient JSON fetches.
 * Returns parsed JSON or null on failure.
 */
export async function fetchJsonSafe(url, options = {}, { timeoutMs = 8000, retries = 2 } = {}) {
    const attempt = async () => {
        const res = await timeout(fetch(url, options), timeoutMs, 'fetch timeout');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    };

    try {
        return await retry(() => attempt(), { attempts: retries + 1, delayMs: 400, retryOn: () => true });
    } catch (e) {
        console.warn('fetchJsonSafe failed for', url, e);
        return null;
    }
}

/**
 * wrapAsyncHandler(handler)
 * Returns a function that catches errors and reports via toastSafe and console.
 * Useful for wiring UI event handlers that call async functions.
 */
export function wrapAsyncHandler(handler) {
    return async function (...args) {
        try {
            await handler.apply(this, args);
        } catch (e) {
            toastSafe(e.message || 'Unexpected error', 'error', { durationMs: 5000 });
            console.error(e);
        }
    };
}