/**
 * Simple Generic Object Pool
 * Usage:
 * import { Pool } from './utils/pool.js';
 *
 * const pool = new Pool({
 *   create: () => new THREE.Mesh(geometry, material),
 *   reset: (obj) => { obj.visible = false; /* reset transform etc */ },
 *   size: 50
 * });
 *
 * const obj = pool.acquire();
 * // use obj...
 * pool.release(obj);
 *
 * This utility reduces allocations for frequently created objects (bullets, particles).
 */

export class Pool {
    constructor({ create, reset = null, size = 16 } = {}) {
        if (typeof create !== 'function') throw new Error('Pool requires a create() factory function');
        this.create = create;
        this.reset = typeof reset === 'function' ? reset : () => {};
        this.free = [];
        this.all = new Set();
        // Pre-populate
        for (let i = 0; i < size; i++) {
            const o = this.create();
            this.free.push(o);
            this.all.add(o);
        }
    }

    acquire() {
        let obj = this.free.pop();
        if (!obj) {
            obj = this.create();
            this.all.add(obj);
        }
        return obj;
    }

    release(obj) {
        if (!this.all.has(obj)) {
            // Unknown object, ignore
            return;
        }
        try {
            this.reset(obj);
        } catch (e) {
            console.warn('Pool reset failed', e);
        }
        this.free.push(obj);
    }

    drain() {
        // Dispose all if they provide dispose()
        this.all.forEach(o => {
            try {
                if (typeof o.dispose === 'function') o.dispose();
            } catch (e) {}
        });
        this.free = [];
        this.all.clear();
    }

    stats() {
        return { total: this.all.size, free: this.free.length };
    }
}