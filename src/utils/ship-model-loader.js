/**
 * Enhanced Ship Model Loader
 * Provides intelligent model loading with fallback chains, texture management,
 * and consistent material processing for all ship models in the application.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import { createHDRWireframe } from '../utils.js';

// Model configuration with fallback chains and metadata
const SHIP_MODEL_CONFIG = {
    // Primary models with their fallbacks
    models: [
        {
            name: 'stealth_cruiser',
            path: '/assets/ships/stealt_crusier/scene.gltf',
            glbPath: '/assets/ships/stealt_crusier/scene.glb',
            objPath: '/assets/ships/stealt_crusier/stealth_cruiser.obj',
            mtlPath: '/assets/ships/stealt_crusier/stealth_cruiser.mtl',
            scaleTarget: 4.0,
            description: 'Stealth Cruiser - Advanced stealth ship',
            available: true // Enable with multiple format support
        },
        {
            name: 'space_ranger', 
            path: '/assets/ships/space_ranger/scene.gltf',
            scaleTarget: 4.0,
            description: 'Space Ranger - Versatile combat vessel',
            available: false // Mark as unavailable due to corruption
        },
        {
            name: 'procedural_fallback',
            path: null, // No file path - will be generated procedurally
            scaleTarget: 4.0,
            description: 'Procedural Fallback - Generated ship model',
            available: true // Always available
        }
    ],
    
    // Hull type to model mappings
    hullMappings: {
        interceptor: ['stealth_cruiser', 'space_ranger'],
        bomber: ['stealth_cruiser', 'space_ranger'], 
        scout: ['space_ranger', 'stealth_cruiser']
    },
    
    // Context-specific scale targets
    scaleTargets: {
        player: 4.0,
        designer: 6.0,
        loadout: 5.0
    }
};

// Initialize loaders with DRACO support for potential compression
const loader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
loader.setDRACOLoader(dracoLoader);

/**
 * Enhanced texture path resolution with caching
 */
function setTexturePath(modelPath) {
    if (texturePathCache.has(modelPath)) {
        loader.setResourcePath(texturePathCache.get(modelPath));
        return;
    }
    
    let texturePath = '';
    const pathParts = modelPath.split('/');
    
    if (pathParts.length >= 4 && pathParts[1] === 'assets' && pathParts[2] === 'ships') {
        const shipName = pathParts[3];
        texturePath = `/assets/ships/${shipName}/textures/`;
    }
    
    loader.setResourcePath(texturePath);
    texturePathCache.set(modelPath, texturePath);
    
    if (texturePath) {
        console.log(`GLTFLoader texture path set to: ${texturePath}`);
    }
}

/**
 * Intelligent model loading based on hull type and context
 */
export async function loadShipModel(hullType, context = 'player', options = {}) {
    const { tint = 0x00ffff, flipY = true } = options;
    
    // Get scale target for context
    const scaleTarget = SHIP_MODEL_CONFIG.scaleTargets[context] || 4.0;
    
    // Get model preference order for hull type
    let modelPreferences = SHIP_MODEL_CONFIG.hullMappings[hullType] || ['stealth_cruiser', 'space_ranger'];
    
    // Add procedural fallback as last resort
    modelPreferences.push('procedural_fallback');
    
    console.log(`Loading ship model for hull: ${hullType}, context: ${context}, trying models: ${modelPreferences.join(', ')}`);
    
    // Try each model in preference order
    for (const modelName of modelPreferences) {
        const modelConfig = SHIP_MODEL_CONFIG.models.find(m => m.name === modelName);
        if (!modelConfig) continue;
        
        // Check if model is available
        if (!modelConfig.available) {
            console.log(`Skipping unavailable model: ${modelConfig.name} - ${modelConfig.description}`);
            continue;
        }
        
        try {
            console.log(`Attempting to load model: ${modelConfig.name} - ${modelConfig.description}`);
            
            // Handle procedural fallback
            if (modelConfig.name === 'procedural_fallback') {
                const model = createProceduralShip(hullType, { tint, scaleTarget, flipY });
                console.log(`Successfully created procedural model for hull: ${hullType}`);
                return { model, modelName: modelConfig.name, modelConfig };
            }
            
            // Try multiple formats: GLTF -> GLB -> OBJ/MTL
            let model = null;
            
            // Strategy 1: Try GLTF
            try {
                model = await loadAndPrepare(modelConfig.path, { 
                    tint, 
                    scaleTarget, 
                    flipY,
                    modelName: modelConfig.name
                });
                console.log(`Successfully loaded GLTF model: ${modelConfig.name}`);
                return { model, modelName: modelConfig.name, modelConfig };
            } catch (gltfError) {
                console.warn(`GLTF failed for ${modelConfig.name}:`, gltfError);
            }
            
            // Strategy 2: Try GLB
            if (modelConfig.glbPath) {
                try {
                    model = await loadAndPrepare(modelConfig.glbPath, { 
                        tint, 
                        scaleTarget, 
                        flipY,
                        modelName: modelConfig.name
                    });
                    console.log(`Successfully loaded GLB model: ${modelConfig.name}`);
                    return { model, modelName: modelConfig.name, modelConfig };
                } catch (glbError) {
                    console.warn(`GLB failed for ${modelConfig.name}:`, glbError);
                }
            }
            
            // Strategy 3: Try OBJ/MTL
            if (modelConfig.objPath && modelConfig.mtlPath) {
                try {
                    model = await loadOBJModel(modelConfig.objPath, modelConfig.mtlPath, { 
                        tint, 
                        scaleTarget, 
                        flipY,
                        modelName: modelConfig.name
                    });
                    console.log(`Successfully loaded OBJ model: ${modelConfig.name}`);
                    return { model, modelName: modelConfig.name, modelConfig };
                } catch (objError) {
                    console.warn(`OBJ failed for ${modelConfig.name}:`, objError);
                }
            }
        } catch (error) {
            console.warn(`Failed to load model ${modelConfig.name}:`, error);
            continue;
        }
    }
    
    throw new Error(`Failed to load any ship model for hull type: ${hullType}`);
}

/**
 * Load OBJ model with MTL materials
 */
async function loadOBJModel(objPath, mtlPath, { tint = 0x00ffff, scaleTarget = 4.0, flipY = true, modelName = 'unknown' } = {}) {
    const mtlLoader = new MTLLoader();
    const objLoader = new OBJLoader();
    
    try {
        // Load materials first
        const materials = await new Promise((resolve, reject) => {
            mtlLoader.load(
                mtlPath,
                (materials) => {
                    materials.preload();
                    resolve(materials);
                },
                undefined,
                reject
            );
        });
        
        // Set materials to OBJ loader
        objLoader.setMaterials(materials);
        
        // Load OBJ geometry
        const object = await new Promise((resolve, reject) => {
            objLoader.load(
                objPath,
                (object) => resolve(object),
                undefined,
                reject
            );
        });
        
        // Apply transformations and processing
        return await processLoadedModel(object, { tint, scaleTarget, flipY, modelName });
        
    } catch (error) {
        throw new Error(`Failed to load OBJ model: ${error.message}`);
    }
}

/**
 * Process loaded model (common processing for GLTF and OBJ)
 */
async function processLoadedModel(object, { tint = 0x00ffff, scaleTarget = 4.0, flipY = true, modelName = 'unknown' } = {}) {
    // Clone to avoid modifying cached assets
    const model = object.clone(true);
    
    // Apply orientation
    if (flipY) model.rotation.y = Math.PI;
    
    // Calculate bounding box and scale
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    
    // Calculate scale factor
    const maxDimension = Math.max(size.x, size.y, size.z);
    const scaleFactor = maxDimension > 0 ? scaleTarget / maxDimension : 1;
    
    // Apply scale and centering
    model.scale.setScalar(scaleFactor);
    model.position.sub(center.multiplyScalar(scaleFactor));
    
    // Process materials and add wireframe
    let processedMeshes = 0;
    let skippedMeshes = 0;
    
    model.traverse((child) => {
        if (child.isMesh) {
            if (child.material) {
                // Clone material to avoid modifying shared materials
                const originalMaterial = child.material;
                child.material = originalMaterial.clone();
                
                // Apply tint if material supports it
                if (child.material.color) {
                    child.material.color.multiplyScalar(0.7).add(new THREE.Color(tint).multiplyScalar(0.3));
                }
                
                // Ensure material has proper properties
                if (child.material.metalness === undefined) child.material.metalness = 0.5;
                if (child.material.roughness === undefined) child.material.roughness = 0.5;
                
                processedMeshes++;
            } else {
                // Create default material
                child.material = new THREE.MeshPhysicalMaterial({
                    color: new THREE.Color(tint),
                    metalness: 0.7,
                    roughness: 0.3
                });
                processedMeshes++;
            }
            
            // Add wireframe overlay
            try {
                const wire = new THREE.Mesh(
                    child.geometry.clone(),
                    createHDRWireframe(tint, { opacity: 0.6, blending: THREE.AdditiveBlending })
                );
                wire.renderOrder = 1;
                child.add(wire);
            } catch (e) {
                console.warn('Failed to add wireframe to mesh:', e);
            }
            
            // Set shadows
            child.castShadow = true;
            child.receiveShadow = true;
        } else {
            skippedMeshes++;
        }
    });
    
    // Store metadata
    model.userData = {
        modelName,
        scaleTarget,
        scaleFactor,
        originalSize: size,
        processedAt: Date.now(),
        meshStats: { processed: processedMeshes, skipped: skippedMeshes }
    };
    
    console.log(`Model ${modelName} processed: ${processedMeshes} meshes, ${skippedMeshes} non-meshes`);
    
    return model;
}

/**
 * Create procedural ship model as fallback
 */
function createProceduralShip(hullType, { tint = 0x00ffff, scaleTarget = 4.0, flipY = true } = {}) {
    const group = new THREE.Group();
    
    // Create geometry based on hull type
    let geometry;
    switch (hullType) {
        case 'bomber':
            geometry = new THREE.BoxGeometry(3, 1, 4);
            break;
        case 'scout':
            geometry = new THREE.ConeGeometry(1, 3, 8);
            break;
        case 'interceptor':
        default:
            geometry = new THREE.CylinderGeometry(0.5, 1.5, 3, 8);
            break;
    }
    
    // Create material with proper PBR properties
    const material = new THREE.MeshPhysicalMaterial({
        color: 0x444466,
        emissive: new THREE.Color(tint),
        emissiveIntensity: 0.3,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.9
    });
    
    const ship = new THREE.Mesh(geometry, material);
    
    // Apply orientation
    if (flipY) ship.rotation.y = Math.PI;
    
    // Add wireframe overlay
    try {
        const wire = new THREE.Mesh(
            geometry.clone(), 
            createHDRWireframe(tint, { opacity: 0.8, blending: THREE.AdditiveBlending })
        );
        wire.renderOrder = 1;
        ship.add(wire);
    } catch (e) {
        console.warn('Failed to add wireframe to procedural ship:', e);
    }
    
    // Set shadows
    ship.castShadow = true;
    ship.receiveShadow = true;
    
    // Add to group
    group.add(ship);
    
    // Store metadata
    group.userData = {
        modelName: 'procedural_fallback',
        hullType,
        generatedAt: Date.now(),
        isProcedural: true
    };
    
    return group;
}

/**
 * Get available ship models information
 */
export function getAvailableShipModels() {
    return SHIP_MODEL_CONFIG.models.map(model => ({
        name: model.name,
        path: model.path,
        description: model.description,
        scaleTarget: model.scaleTarget
    }));
}

/**
 * Get model preferences for a hull type
 */
export function getModelPreferences(hullType) {
    return SHIP_MODEL_CONFIG.hullMappings[hullType] || ['stealth_cruiser', 'space_ranger'];
}
/**
 * Enhanced error handling with GLTF corruption recovery attempts
 */
export async function loadAndPrepare(url, { tint = 0x00ffff, scaleTarget = 4.0, flipY = true, modelName = 'unknown' } = {}) {
    if (!url) throw new Error('No model url provided to loadAndPrepare');
    
    // Set texture path based on model location
    setTexturePath(url);
    
    // Attempt to resolve candidate urls with different loading strategies
    let gltf;
    let lastError;
    
    // Strategy 1: Direct load
    try {
        gltf = await loader.loadAsync(url);
    } catch (err) {
        lastError = err;
        console.warn(`Direct load failed for ${modelName}:`, err);
        
        // Strategy 2: Try with fresh loader instance
        try {
            const freshLoader = new GLTFLoader();
            freshLoader.setPath(url.substring(0, url.lastIndexOf('/') + 1));
            gltf = await freshLoader.loadAsync(url.substring(url.lastIndexOf('/') + 1));
            console.log(`Fresh loader succeeded for ${modelName}`);
        } catch (freshErr) {
            console.warn(`Fresh loader failed for ${modelName}:`, freshErr);
            
            // Strategy 3: Try loading without texture path
            try {
                const noPathLoader = new GLTFLoader();
                gltf = await noPathLoader.loadAsync(url);
                console.log(`No-path loader succeeded for ${modelName}`);
            } catch (noPathErr) {
                console.warn(`No-path loader failed for ${modelName}:`, noPathErr);
                lastError = noPathErr;
                
                // Enhanced error classification with GLTF corruption detection
                if (err instanceof RangeError && err.message.includes('typed array length')) {
                    console.error(`GLTF buffer corruption detected in ${modelName} (${url}) - buffer length: ${err.message.match(/\d+/)?.[0] || 'unknown'}`);
                    console.log('GLTF data appears corrupted. This model will be skipped and fallback will be used.');
                    // Don't try fallback variants for corrupted GLTF data - skip to next model
                    throw new Error(`GLTF buffer corruption in ${modelName}: ${err.message}`);
                } else if (err.name === 'AbortError') {
                    console.warn(`Model loading aborted for ${modelName}:`, err);
                } else if (err.message.includes('404')) {
                    console.warn(`Model file not found for ${modelName} (${url}):`, err);
                } else {
                    console.warn(`All loading strategies failed for ${modelName} (${url}):`, err);
                }
                
                // Only try fallback variants for non-corruption errors
                if (!(err instanceof RangeError && err.message.includes('typed array length'))) {
                    const candidates = [];
                    if (!url.startsWith('/')) candidates.push(`/${url}`);
                    const base = url.replace(/\.(gltf|glb)$/i, '');
                    candidates.push(`${base}.glb`, `${base}.gltf`);
                    
                    for (const c of candidates) {
                        try {
                            setTexturePath(c);
                            console.log(`Trying fallback variant for ${modelName}: ${c}`);
                            gltf = await loader.loadAsync(c);
                            console.log(`Successfully loaded fallback for ${modelName}: ${c}`);
                            break;
                        } catch (e) {
                            console.warn(`Fallback variant failed for ${modelName} (${c}):`, e);
                            lastError = e;
                        }
                    }
                }
            }
        }
    }
    
    if (!gltf) {
        console.error(`All loading attempts failed for model ${modelName}:`, lastError);
        throw lastError || new Error(`Failed to load GLTF model: ${modelName}`);
    }

    const scene = gltf.scene || gltf.scenes?.[0];
    if (!scene) throw new Error(`No scene found in GLTF for model: ${modelName}`);

    // Clone to avoid modifying cached runtime asset trees
    const model = scene.clone(true);

    // Enhanced bounding box and scale calculation
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x || 1, size.y || 1, size.z || 1);
    const scale = (scaleTarget && maxDim > 0) ? (scaleTarget / maxDim) : 1.0;
    model.scale.setScalar(scale);
    
    // Store metadata for debugging
    model.userData = {
        modelName,
        originalPath: url,
        loadedScale: scale,
        originalSize: size,
        loadTime: Date.now()
    };

    // Optionally face forward (-Z)
    if (flipY) model.rotation.y = Math.PI;

    // Enhanced material processing with better error handling
    let processedMeshes = 0;
    let skippedMeshes = 0;
    
    model.traverse((child) => {
        if (child.isMesh) {
            try {
                // Clone material to avoid shared mutations
                if (child.material) {
                    child.material = child.material.clone();
                }
                
                // Enhanced material conversion with type detection
                const originalMaterial = child.material;
                let needsWireframe = true;
                
                if (!(originalMaterial instanceof THREE.MeshStandardMaterial || originalMaterial instanceof THREE.MeshPhysicalMaterial)) {
                    // Convert non-PBR materials to MeshPhysicalMaterial
                    const prevColor = originalMaterial && originalMaterial.color ? originalMaterial.color.getHex() : 0x001111;
                    const prevOpacity = originalMaterial && typeof originalMaterial.opacity === 'number' ? originalMaterial.opacity : 0.9;
                    const prevTransparent = originalMaterial ? originalMaterial.transparent : true;
                    
                    child.material = new THREE.MeshPhysicalMaterial({
                        color: prevColor,
                        emissive: new THREE.Color(tint),
                        emissiveIntensity: 0.2,
                        roughness: 0.1,
                        metalness: 1.0,
                        transparent: prevTransparent,
                        opacity: prevOpacity
                    });
                    
                    console.log(`Converted material for ${modelName} - ${child.name || 'unnamed mesh'}`);
                } else {
                    // Enhance existing PBR materials
                    child.material.emissive = new THREE.Color(tint);
                    child.material.emissiveIntensity = child.material.emissiveIntensity || 0.2;
                    
                    // Ensure material has proper properties
                    if (child.material.metalness === undefined) child.material.metalness = 1.0;
                    if (child.material.roughness === undefined) child.material.roughness = 0.1;
                }

                // Add HDR wireframe overlay with better error handling
                if (needsWireframe && child.geometry) {
                    try {
                        const wire = new THREE.Mesh(
                            child.geometry.clone(), 
                            createHDRWireframe(tint, { opacity: 0.8, blending: THREE.AdditiveBlending })
                        );
                        wire.renderOrder = (child.renderOrder || 0) + 1;
                        child.add(wire);
                    } catch (wireError) {
                        console.warn(`Failed to add wireframe to ${child.name || 'unnamed mesh'}:`, wireError);
                    }
                }

                child.castShadow = true;
                child.receiveShadow = true;
                processedMeshes++;
                
            } catch (e) {
                console.warn(`Material processing failed for ${child.name || 'unnamed mesh'} in model ${modelName}:`, e);
                skippedMeshes++;
            }
        }
    });
    
    console.log(`Model ${modelName} processed: ${processedMeshes} meshes enhanced, ${skippedMeshes} skipped`);
    return model;
}