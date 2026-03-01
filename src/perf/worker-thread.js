/**
 * Worker thread: listens for simple tasks and returns results.
 * Keep tasks minimal and serializable. Extendable for image processing, hashing, light AI preprocessing.
 */

self.addEventListener('message', async (ev) => {
    const { id, task, payload } = ev.data || {};
    if (!id) return;

    try {
        let result = null;
        switch (task) {
            case 'sha1String':
                result = await sha1String(payload.text || '');
                break;
            case 'hashArrayBuffer':
                result = await hashArrayBuffer(payload.buffer);
                break;
            case 'simpleCompressFloats':
                // Example: quantize float array to 16-bit for transfer/storage
                result = compressFloat32Array(payload.floats || [], payload.scale || 32767);
                break;
            default:
                throw new Error('Unknown task:' + task);
        }
        self.postMessage({ id, result });
    } catch (err) {
        self.postMessage({ id, error: (err && err.message) ? err.message : String(err) });
    }
});

// Helpers
async function sha1String(str) {
    const enc = new TextEncoder().encode(str);
    const digest = await crypto.subtle.digest('SHA-1', enc);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2,'0')).join('');
}

async function hashArrayBuffer(buf) {
    const digest = await crypto.subtle.digest('SHA-1', buf);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2,'0')).join('');
}

function compressFloat32Array(src, scale) {
    const out = new Int16Array(src.length);
    for (let i = 0; i < src.length; i++) {
        let v = Math.max(-1, Math.min(1, src[i]));
        out[i] = Math.round(v * scale);
    }
    return { data: Array.from(out), scale };
}