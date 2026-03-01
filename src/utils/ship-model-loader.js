/**
 * Shared Ship Model Loader
 * Exposes loadAndPrepare(url, { tint, scaleTarget }) -> Promise<THREE.Object3D>
 * Normalizes GLTF/GLB loading, scaling to a target size, optional tinting, and adds an HDR wireframe overlay where appropriate.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createHDRWireframe } from '../utils.js';

const loader = new GLTFLoader();

/**
 * loadAndPrepare(url, options)
 * url: string path to model (absolute or relative)
 * options:
 *   - tint: 0xRRGGBB color to apply to emissive/tint
 *   - scaleTarget: numeric value for target max dimension (default 4)
 *   - flipY: boolean to rotate/model-orient (optional)
 */
export async function loadAndPrepare(url, { tint = 0x00ffff, scaleTarget = 4.0, flipY = true } = {}) {
    if (!url) throw new Error('No model url provided to loadAndPrepare');
    // Attempt to resolve candidate urls (try as provided first)
    let gltf;
    try {
        gltf = await loader.loadAsync(url);
    } catch (err) {
        // Try common fallbacks: try adding leading slash or switching extension .glb/.gltf
        const candidates = [];
        if (!url.startsWith('/')) candidates.push(`/${url}`);
        const base = url.replace(/\.(gltf|glb)$/i, '');
        candidates.push(`${base}.glb`, `${base}.gltf`);
        for (const c of candidates) {
            try {
                gltf = await loader.loadAsync(c);
                break;
            } catch (e) {
                // continue
            }
        }
        if (!gltf) throw err;
    }

    const scene = gltf.scene || gltf.scenes?.[0];
    if (!scene) throw new Error('No scene found in GLTF');

    // Clone to avoid modifying cached runtime asset trees
    const model = scene.clone(true);

    // Compute bounding box and normalize scale
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x || 1, size.y || 1, size.z || 1);
    const scale = (scaleTarget && maxDim > 0) ? (scaleTarget / maxDim) : 1.0;
    model.scale.setScalar(scale);

    // Optionally face forward (-Z)
    if (flipY) model.rotation.y = Math.PI;

    // Apply tint/emissive and attach HDR wireframe overlays where feasible
    model.traverse((child) => {
        if (child.isMesh) {
            try {
                // Clone material to avoid shared mutations
                if (child.material) child.material = child.material.clone();
                // If material is not PBR, coerce to MeshPhysicalMaterial for consistent appearance
                if (!(child.material instanceof THREE.MeshStandardMaterial || child.material instanceof THREE.MeshPhysicalMaterial)) {
                    const prevColor = child.material && child.material.color ? child.material.color.getHex() : 0x001111;
                    child.material = new THREE.MeshPhysicalMaterial({
                        color: prevColor,
                        emissive: new THREE.Color(tint),
                        emissiveIntensity: 0.2,
                        roughness: 0.1,
                        metalness: 1.0,
                        transparent: child.material && child.material.transparent ? child.material.transparent : true,
                        opacity: child.material && child.material.opacity ? child.material.opacity : 0.9
                    });
                } else {
                    // Ensure emissive exists
                    child.material.emissive = new THREE.Color(tint);
                    child.material.emissiveIntensity = child.material.emissiveIntensity || 0.2;
                }

                // Add HDR wireframe overlay (non-destructive)
                try {
                    const wire = new THREE.Mesh(child.geometry.clone(), createHDRWireframe(tint, { opacity: 0.8, blending: THREE.AdditiveBlending }));
                    wire.renderOrder = (child.renderOrder || 0) + 1;
                    child.add(wire);
                } catch (e) {
                    // geometry clone may fail for certain types; ignore
                }

                child.castShadow = true;
                child.receiveShadow = true;
            } catch (e) {
                // robustly ignore any per-child errors
                console.warn('ship-model-loader child prepare issue', e);
            }
        }
    });

    return model;
}