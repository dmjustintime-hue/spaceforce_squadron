import * as THREE from 'three';

export function randomRange(min, max) {
    return Math.random() * (max - min) + min;
}

export function createNeonMaterial(color) {
    return new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.5,
        roughness: 0.4,
        metalness: 0.8
    });
}

/**
 * Create an HDR-style wireframe material for tactical overlays.
 * toneMapped: false ensures the wireframe remains bright even under tone mapping (HDR look).
 */
export function createHDRWireframe(color = 0x00ffff, { opacity = 0.8, blending = THREE.AdditiveBlending } = {}) {
    return new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity,
        blending,
        depthWrite: false,
        toneMapped: false // preserve HDR-like brightness
    });
}

/**
 * stableKey(obj, fields)
 * Build a small deterministic fingerprint string from selected object fields.
 * - obj: source object
 * - fields: array of field names to include (if omitted, uses all top-level keys sorted)
 *
 * Returns a stable string like: "score:100|balance:50|standing:10"
 * Useful for dedupe checks where JSON.stringify order variance is undesirable.
 */
export function stableKey(obj = {}, fields = null) {
    if (!obj || typeof obj !== 'object') return String(obj);
    const keys = Array.isArray(fields) && fields.length > 0
        ? fields.slice()
        : Object.keys(obj);
    keys.sort();
    const parts = [];
    for (const k of keys) {
        try {
            const val = obj[k];
            // Normalize simple types; for objects/arrays, stringify in a stable way
            if (val === null || val === undefined) {
                parts.push(`${k}:`);
            } else if (typeof val === 'object') {
                // If object, sort its keys recursively (shallow)
                if (Array.isArray(val)) {
                    parts.push(`${k}:[${val.map(v => (typeof v === 'object' ? JSON.stringify(v) : String(v))).join(',')}]`);
                } else {
                    const subKeys = Object.keys(val).sort();
                    const subParts = subKeys.map(sk => `${sk}=${String(val[sk])}`);
                    parts.push(`${k}:{${subParts.join(',')}}`);
                }
            } else {
                parts.push(`${k}:${String(val)}`);
            }
        } catch (e) {
            parts.push(`${k}:[unserializable]`);
        }
    }
    return parts.join('|');
}