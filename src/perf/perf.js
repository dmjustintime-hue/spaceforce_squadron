/**
 * Perf Toolkit: Initialize worker pool, detect GPU, expose helpers for other modules.
 * Usage: import { Perf } from './perf/perf.js'; await Perf.init();
 */

import { WorkerPool } from './worker-pool.js';
import { detectGPUCapabilities, tryCreateWebGPUDevice } from './gpu-utils.js';

export const Perf = {
    _pool: null,
    caps: null,
    webgpu: null,

    async init({ workerPoolSize } = {}) {
        try {
            this.caps = detectGPUCapabilities();

            // Create worker pool sized to half of logical cores by default
            this._pool = new WorkerPool({ size: workerPoolSize || Math.max(1, Math.floor((navigator.hardwareConcurrency || 2) / 2)) });

            // Try WebGPU in background but don't block init
            tryCreateWebGPUDevice().then(dev => {
                if (dev) {
                    this.webgpu = dev;
                    console.info('WebGPU device available');
                } else {
                    console.info('WebGPU unavailable');
                }
            }).catch(e => console.warn('WebGPU detection error', e));

            console.info('Perf initialized', { caps: this.caps, poolSize: this._pool.workers.length });
            return true;
        } catch (e) {
            console.warn('Perf init failed', e);
            return false;
        }
    },

    async hashArrayBuffer(buf) {
        if (!this._pool) return null;
        return this._pool.exec('hashArrayBuffer', { buffer: buf });
    },

    async sha1String(text) {
        if (!this._pool) return null;
        return this._pool.exec('sha1String', { text });
    },

    async compressFloats(floats, scale = 32767) {
        if (!this._pool) return { data: Array.from(new Int16Array(floats.map(f => Math.round(Math.max(-1, Math.min(1, f)) * scale)))), scale };
        return this._pool.exec('simpleCompressFloats', { floats, scale });
    },

    dispose() {
        if (this._pool) this._pool.dispose();
        this._pool = null;
        if (this.webgpu && this.webgpu.device) {
            try { this.webgpu.device.destroy?.(); } catch (e) {}
        }
        this.webgpu = null;
    }
};