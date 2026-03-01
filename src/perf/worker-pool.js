/**
 * Lightweight Worker Pool
 * Allows dispatching tasks to a set of web workers with a simple promise interface.
 * Workers run src/perf/worker-thread.js as a module.
 */

export class WorkerPool {
    constructor({ size = Math.max(1, Math.floor(navigator.hardwareConcurrency / 2)) } = {}) {
        this.size = size;
        this.workers = [];
        this.free = [];
        this.idCounter = 1;

        for (let i = 0; i < this.size; i++) {
            try {
                const w = new Worker('./src/perf/worker-thread.js', { type: 'module' });
                w._id = i;
                this.workers.push(w);
                this.free.push(w);
            } catch (e) {
                console.warn('Worker creation failed', e);
                break;
            }
        }
    }

    async exec(task, payload = {}) {
        // task: string command; payload: any serializable data
        if (this.free.length === 0) {
            // simple round-robin fallback to first worker, or run on main thread if none
            if (this.workers.length === 0) {
                return await this._mainThreadExec(task, payload);
            }
            const w = this.workers[this.idCounter++ % this.workers.length];
            return this._postToWorker(w, task, payload);
        }
        const worker = this.free.pop();
        try {
            const res = await this._postToWorker(worker, task, payload);
            return res;
        } finally {
            this.free.push(worker);
        }
    }

    _postToWorker(worker, task, payload) {
        return new Promise((resolve, reject) => {
            const id = `${Date.now()}-${Math.random().toString(36).slice(2,9)}`;
            const onMsg = (ev) => {
                if (!ev.data || ev.data.id !== id) return;
                worker.removeEventListener('message', onMsg);
                if (ev.data.error) reject(new Error(ev.data.error));
                else resolve(ev.data.result);
            };
            worker.addEventListener('message', onMsg);
            worker.postMessage({ id, task, payload });
            // timeout safety
            const t = setTimeout(() => {
                worker.removeEventListener('message', onMsg);
                reject(new Error('Worker timed out'));
            }, 12_000);
            // wrap resolve/reject to clear the timeout
            const origResolve = resolve;
            const origReject = reject;
            resolve = (v) => { clearTimeout(t); origResolve(v); };
            reject = (e) => { clearTimeout(t); origReject(e); };
        });
    }

    async _mainThreadExec(task, payload) {
        // Basic fallback for small operations (kept minimal)
        switch (task) {
            case 'hashArrayBuffer':
                return await (async () => {
                    const buf = payload.buffer;
                    if (!buf) return null;
                    const digest = await crypto.subtle.digest('SHA-1', buf);
                    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2,'0')).join('');
                })();
            default:
                throw new Error('Unknown main-thread task');
        }
    }

    dispose() {
        this.workers.forEach(w => {
            try { w.terminate(); } catch (e) {}
        });
        this.workers = [];
        this.free = [];
    }
}