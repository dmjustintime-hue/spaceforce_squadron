/**
 * GPU / Mobile detection utilities
 * Exposes lightweight helpers to detect WebGPU, WebGL2, and to choose rendering paths.
 */

export function detectGPUCapabilities() {
    const caps = {
        webgpu: false,
        webgl2: false,
        maxConcurrency: navigator.hardwareConcurrency || 1,
        isLowPower: false,
        userAgent: navigator.userAgent || ''
    };

    // WebGPU detection
    if (typeof navigator.gpu !== 'undefined') {
        caps.webgpu = true;
    }

    // WebGL2 detection (OffscreenCanvas support)
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2');
        if (gl) caps.webgl2 = true;
    } catch (e) {}

    // Low power heuristic for mobile devices
    const ua = caps.userAgent.toLowerCase();
    if (/mobi|android|iphone|ipad/.test(ua) || caps.maxConcurrency <= 2) {
        caps.isLowPower = true;
    }

    // OffscreenCanvas + Worker-friendly
    caps.offscreen = typeof OffscreenCanvas !== 'undefined';

    return caps;
}

/**
 * Best-effort attempt to create a GPU-backed device (WebGPU) - returns null on failure.
 * Non-throwing.
 */
export async function tryCreateWebGPUDevice() {
    if (!('gpu' in navigator)) return null;
    try {
        const adapter = await navigator.gpu.requestAdapter();
        if (!adapter) return null;
        const device = await adapter.requestDevice();
        return { adapter, device };
    } catch (e) {
        console.warn('WebGPU init failed', e);
        return null;
    }
}