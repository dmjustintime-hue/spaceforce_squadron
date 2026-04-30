import * as THREE from 'three';
import { createHDRWireframe } from './utils.js';
import { loadShipModel } from './utils/ship-model-loader.js';
import { parseEffectPercent } from './utils/effect-utils.js';

export class Player {
    constructor(scene) {
        this.scene = scene;
        this.mesh = new THREE.Group();
        // model loading handled via shared loadAndPrepare utility when needed
        this._scratchEuler = new THREE.Euler();
        this.moduleVisuals = null;
        this.lastEquippedSig = '';
        this.scene.add(this.mesh);

        // Create initial ship using GLTF model (s.gltf)
        this.setShipModel({ type: 'interceptor' });

        // Base Stats
        this.baseSpeed = 40;
        this.baseShootCooldown = 0.15;
        
        // Gameplay Props (will be modified by loadout)
        this.speed = this.baseSpeed;
        this.bounds = { x: 45, y: 20 };
        this.targetRotation = new THREE.Euler(0, 0, 0);
        
        this.shootTimer = 0;
        this.shootCooldown = this.baseShootCooldown;
        
        this.secondaryTimer = 0;
        this.secondaryCooldown = 1.5; // Slower cooldown for heavy weapon

        this.weaponLevel = 0; // 0: Single, 1: Spread, 2: Wide Spread
        
        // Loadout bonuses from inventory
        this.loadoutBonuses = {
            speedMultiplier: 1.0,
            fireRateMultiplier: 1.0,
            damageMultiplier: 1.0,
            shieldBonus: 0,
            creditsMultiplier: 1.0,
            scoreMultiplier: 1.0,
            hasAutoEvade: false,
            evadeChance: 0,
            shieldRechargeRate: 1.0
        };
    }

    applyLoadout(equippedList, subFaction = null) {
        // Reset to base stats
        this.loadoutBonuses = {
            speedMultiplier: 1.0,
            fireRateMultiplier: 1.0,
            damageMultiplier: 1.0,
            shieldBonus: 0,
            creditsMultiplier: 1.0,
            scoreMultiplier: 1.0,
            hasAutoEvade: false,
            evadeChance: 0,
            shieldRechargeRate: 1.0,
            ammoType: 'default',
            secondaryDamageMultiplier: 1.0
        };
        
        // Find hull
        const equippedHull = equippedList.find(item => item.item_data?.category === 'Ship Hull');
        const hullCfg = equippedHull?.item_data?.shipConfig || { type: 'interceptor' };
        if (equippedHull && equippedHull.item_data?.shipConfig) {
            this.setShipModel(equippedHull.item_data.shipConfig);
            const type = equippedHull.item_data.shipConfig.type;
            if (type === 'bomber') {
                this.loadoutBonuses.shieldBonus += 50;
                this.loadoutBonuses.speedMultiplier *= 0.8;
                this.loadoutBonuses.damageMultiplier += 0.2;
            } else if (type === 'scout') {
                this.loadoutBonuses.speedMultiplier *= 1.3;
                this.loadoutBonuses.shieldBonus -= 20;
            }
        } else {
            this.setShipModel({ type: 'interceptor' });
        }
        
        // Helper to extract percentages from strings like "+25% Damage"
        const parseVal = (str, keyword) => {
            // parseEffectPercent returns a numeric percent (e.g. 25), convert to fraction
            const pct = parseEffectPercent(str || '', keyword, 20);
            return pct / 100;
        };

        // Apply other slots
        equippedList.forEach(item => {
            if (item.item_data?.slot === 'Hull') return;
            const effect = item.item_data?.effect || '';
            const cat = item.item_data?.category || '';

            if (cat === 'Ammunition') {
                if (effect.includes('Plasma')) this.loadoutBonuses.ammoType = 'plasma';
                if (effect.includes('Ion')) this.loadoutBonuses.ammoType = 'ion';
                if (effect.includes('Vortex')) this.loadoutBonuses.ammoType = 'vortex';
            }
            
            this.loadoutBonuses.speedMultiplier += parseVal(effect, 'Speed') + parseVal(effect, 'Maneuverability');
            this.loadoutBonuses.shieldBonus += parseVal(effect, 'Shield') * 100 + parseVal(effect, 'Armor Integrity') * 100;
            this.loadoutBonuses.damageMultiplier += parseVal(effect, 'Damage');
            this.loadoutBonuses.fireRateMultiplier += parseVal(effect, 'Fire Rate');
            this.loadoutBonuses.creditsMultiplier += parseVal(effect, 'UNI') + parseVal(effect, 'Credit');
            this.loadoutBonuses.scoreMultiplier += parseVal(effect, 'Score');
            
            if (effect.includes('Auto-Evasion')) {
                this.loadoutBonuses.hasAutoEvade = true;
                this.loadoutBonuses.evadeChance += 0.15;
            }
        });

        // Apply Sub-Faction Perks
        if (subFaction && subFaction.perk) {
            const perk = subFaction.perk;
            if (perk.includes('Shield Recharge')) this.loadoutBonuses.shieldRechargeRate += 0.2;
            if (perk.includes('Speed Boost')) this.loadoutBonuses.speedMultiplier += 0.15;
            if (perk.includes('Secondary Damage')) this.loadoutBonuses.secondaryDamageMultiplier += 0.25;
            if (perk.includes('Armor Integrity')) this.loadoutBonuses.shieldBonus += 40;
            if (perk.includes('Fire Rate')) this.loadoutBonuses.fireRateMultiplier += 0.15;
            if (perk.includes('Auto-Evasion')) this.loadoutBonuses.evadeChance += 0.15;
            if (perk.includes('Loot Bonus')) this.loadoutBonuses.creditsMultiplier += 0.5;
            if (perk.includes('Primary Damage')) this.loadoutBonuses.damageMultiplier += 0.2;
        }
        
        this.speed = this.baseSpeed * this.loadoutBonuses.speedMultiplier;
        this.shootCooldown = this.baseShootCooldown / this.loadoutBonuses.fireRateMultiplier;

        this.addModuleVisuals(equippedList, hullCfg);
    }
    
    getMaxHealth() {
        return 100 + this.loadoutBonuses.shieldBonus;
    }
    
    getDamageMultiplier() {
        return this.loadoutBonuses.damageMultiplier;
    }

    upgradeWeapon() {
        if (this.weaponLevel < 2) {
            this.weaponLevel++;
        }
    }

    enableRapidFire() {
        this.shootCooldown = 0.08 / this.loadoutBonuses.fireRateMultiplier;
    }

    update(dt, input) {
        // V129 Idle Hover Animation
        const time = performance.now() * 0.001;
        const status = (typeof store !== 'undefined') ? store.getState().status : 'playing';
        
        if (status === 'menu' || status === 'playing') {
            const bob = Math.sin(time * 2) * 0.15;
            this.mesh.position.y += bob * dt;
            
            // Engine flicker animation
            this.mesh.traverse(child => {
                if (child.name === 'engine_glow' || (child.material && child.material.color && child.material.color.r > 0.8 && child.material.color.g > 0.4)) {
                    child.scale.setScalar(1 + Math.sin(time * 20) * 0.1);
                }
            });
        }

        // Movement
        this.mesh.position.x += input.move.x * this.speed * dt;
        this.mesh.position.y += input.move.y * this.speed * dt;

        // Bounds clamping
        this.mesh.position.x = Math.max(-this.bounds.x, Math.min(this.bounds.x, this.mesh.position.x));
        this.mesh.position.y = Math.max(-this.bounds.y, Math.min(this.bounds.y, this.mesh.position.y));

        // Banking/Tilting
        const maxBank = Math.PI / 4;
        const targetBank = -input.move.x * maxBank;
        const targetPitch = input.move.y * (Math.PI / 8);
        
        // Smooth rotation
        this.mesh.rotation.z += (targetBank - this.mesh.rotation.z) * 5 * dt;
        this.mesh.rotation.x += (targetPitch - this.mesh.rotation.x) * 5 * dt;
        
        const firingState = { primary: false, secondary: false };

        // Primary Fire (Left Click)
        this.shootTimer -= dt;
        if ((input.shoot || input.autoShoot) && this.shootTimer <= 0) {
            this.shootTimer = this.shootCooldown;
            firingState.primary = true;
        }

        // Secondary Fire (Right Click)
        this.secondaryTimer -= dt;
        if (input.shootSecondary && this.secondaryTimer <= 0) {
            this.secondaryTimer = this.secondaryCooldown;
            firingState.secondary = true;
        }

        return firingState;
    }
    
    reset() {
        this.mesh.position.set(0, 0, 0);
        this.mesh.rotation.set(0, 0, 0);
        this.weaponLevel = 0;
        this.shootCooldown = this.baseShootCooldown;
        this.loadoutBonuses = {
            speedMultiplier: 1.0,
            fireRateMultiplier: 1.0,
            damageMultiplier: 1.0,
            shieldBonus: 0,
            creditsMultiplier: 1.0,
            scoreMultiplier: 1.0,
            hasAutoEvade: false
        };
        this.speed = this.baseSpeed;
    }

    // --- Ship Construction Helpers ---

    clearMesh() {
        while(this.mesh.children.length > 0){ 
            const child = this.mesh.children[0];
            if(child.geometry) child.geometry.dispose();
            if(child.material) child.material.dispose();
            this.mesh.remove(child);
        }
    }

    async setShipModel(shipData) {
        const type = shipData.type || 'interceptor';

        // Avoid redundant reloads of the same ship type
        if (this.currentShipType === type && this.mesh.children.length > 0) return;
        this.currentShipType = type;

        this.clearMesh();

        // Determine tint based on hull type
        const tintMap = {
            bomber: 0xff5533,
            scout: 0x33ddff,
            interceptor: 0x00ffff
        };
        const tint = tintMap[type] || tintMap.interceptor;

        // Use intelligent model loading system
        try {
            const { model, modelName } = await loadShipModel(type, 'player', { tint, flipY: true });
            console.log(`Player loaded model: ${modelName} for hull: ${type}`);
            this.mesh.add(model);
            return;
        } catch (e) {
            console.warn('All model loading attempts failed for player ship, falling back to procedural:', e);
        }

        // Procedural Fallback based on type
        if (type === 'bomber') this.createBomberShip();
        else if (type === 'scout') this.createScoutShip();
        else this.createDefaultShip();
    }

    clearModuleVisuals() {
        if (!this.moduleVisuals) return;
        this.mesh.remove(this.moduleVisuals);
        this.moduleVisuals.traverse?.(c => {
            if (c.isMesh) {
                if (c.geometry) c.geometry.dispose();
                if (c.material) c.material.dispose();
            }
        });
        this.moduleVisuals = null;
    }

    addModuleVisuals(equippedList, hullCfg = null) {
        const hullType = hullCfg?.type || this.currentShipType || 'interceptor';

        // Signature to avoid thrashing every frame / call
        const sig = equippedList
            .map(i => `${i?.item_data?.id || i?.item_data?.name || ''}`)
            .sort()
            .join('|') + `|${hullType}`;
        if (sig === this.lastEquippedSig && this.moduleVisuals) return;
        this.lastEquippedSig = sig;

        this.clearModuleVisuals();

        const tintMap = { bomber: 0xff5533, scout: 0x33ddff, interceptor: 0x00ffff };
        const tint = tintMap[hullType] || tintMap.interceptor;

        const g = new THREE.Group();
        const mat = new THREE.MeshBasicMaterial({
            color: tint,
            wireframe: true,
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending
        });

        const slotToDefaults = {
            core: { geo: new THREE.OctahedronGeometry(0.8, 0), pos: [0, 0.6, -0.4], rot: [0, 0, 0], scale: [1, 1, 1] },
            engine: { geo: new THREE.CylinderGeometry(0.28, 0.4, 1.3, 10), pos: [0, -0.2, 1.2], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 1] },
            shields: { geo: new THREE.SphereGeometry(1.2, 10, 10), pos: [0, 0.2, 0.0], rot: [0, 0, 0], scale: [1.0, 0.65, 1.1] },
            tactical: { geo: new THREE.BoxGeometry(1.4, 0.35, 0.8), pos: [0, 0.6, 0.7], rot: [0, 0, 0], scale: [1, 1, 1] },
            cockpit: { geo: new THREE.ConeGeometry(0.5, 1.0, 10), pos: [0, 0.75, -1.2], rot: [0, 0, Math.PI], scale: [1, 1, 1] },
            ammo: { geo: new THREE.BoxGeometry(0.65, 0.65, 0.65), pos: [-0.9, -0.2, 0.0], rot: [0, 0, 0], scale: [1, 1, 1] },
            sub1: { geo: new THREE.BoxGeometry(0.55, 0.55, 0.55), pos: [1.0, -0.2, 0.2], rot: [0, 0, 0], scale: [1, 1, 1] },
            sub2: { geo: new THREE.BoxGeometry(0.55, 0.55, 0.55), pos: [1.0, -0.2, -0.4], rot: [0, 0, 0], scale: [1, 1, 1] }
        };

        const slotToEquipped = {
            core: equippedList.find(i => i.item_data?.slot === 'Core System') || null,
            engine: equippedList.find(i => i.item_data?.slot === 'Engine System') || null,
            shields: equippedList.find(i => i.item_data?.slot === 'Shield Generator') || null,
            tactical: equippedList.find(i => i.item_data?.slot === 'Tactical Suite') || null,
            cockpit: equippedList.find(i => i.item_data?.slot === 'Avionics') || null,
            ammo: equippedList.find(i => i.item_data?.slot === 'Ammo Type') || null,
            sub1: equippedList.find(i => i.item_data?.slot === 'Subsystem') || null,
            sub2: equippedList.filter(i => i.item_data?.slot === 'Subsystem')[1] || null
        };

        const attachmentPoints = hullCfg?.attachmentPoints || null;

        for (const [slotId, cfg] of Object.entries(slotToDefaults)) {
            const equipped = slotToEquipped[slotId];
            if (!equipped) continue;

            const ap = attachmentPoints && attachmentPoints[slotId] ? attachmentPoints[slotId] : cfg;
            const mesh = new THREE.Mesh(cfg.geo, mat);
            if (ap.pos) mesh.position.set(ap.pos[0], ap.pos[1], ap.pos[2]);
            if (ap.rot) mesh.rotation.set(ap.rot[0], ap.rot[1], ap.rot[2]);
            if (ap.scale) mesh.scale.set(ap.scale[0], ap.scale[1], ap.scale[2]);
            g.add(mesh);
        }

        this.moduleVisuals = g;
        this.mesh.add(g);
    }

    createDefaultShip() {
        // Interceptor Class
        const bodyGeo = new THREE.ConeGeometry(1, 4, 8);
        const bodyMat = new THREE.MeshPhysicalMaterial({ 
            color: 0x001111, 
            roughness: 0.15, 
            metalness: 1.0, 
            emissive: 0x0044aa, 
            emissiveIntensity: 0.4,
            clearcoat: 1.0
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.castShadow = true;
        body.rotation.x = -Math.PI / 2;

        const wire = new THREE.Mesh(bodyGeo.clone(), createHDRWireframe(0x00ffff, { opacity: 0.9, blending: THREE.AdditiveBlending }));
        body.add(wire);
        
        this.mesh.add(body);

        const engineGeo = new THREE.CylinderGeometry(0.3, 0.1, 1, 6);
        const engineMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
        
        const leftEngine = new THREE.Mesh(engineGeo, engineMat);
        leftEngine.rotation.x = -Math.PI / 2;
        leftEngine.position.set(-1, 0, 1.5);
        leftEngine.add(new THREE.Mesh(engineGeo.clone(), new THREE.MeshBasicMaterial({ color: 0xffaa00, wireframe: true, transparent: true, opacity: 0.5 })));
        this.mesh.add(leftEngine);
        
        const rightEngine = new THREE.Mesh(engineGeo, engineMat);
        rightEngine.rotation.x = -Math.PI / 2;
        rightEngine.position.set(1, 0, 1.5);
        this.mesh.add(rightEngine);

        const wingGeo = new THREE.BufferGeometry();
        const vertices = new Float32Array([0, 0, 1, 3, 0, 2, 0, 0, -1]);
        wingGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        wingGeo.computeVertexNormals();
        const wingMat = new THREE.MeshStandardMaterial({ color: 0x0088ff, side: THREE.DoubleSide });
        
        const leftWing = new THREE.Mesh(wingGeo, wingMat);
        leftWing.position.set(0.5, 0, 0);
        this.mesh.add(leftWing);
        
        const rightWing = new THREE.Mesh(wingGeo, wingMat);
        rightWing.position.set(-0.5, 0, 0);
        rightWing.scale.x = -1;
        this.mesh.add(rightWing);
    }

    createBomberShip() {
        // Heavy Hull - Boxy/Aggressive
        const bodyGeo = new THREE.BoxGeometry(1.5, 1.2, 5);
        const bodyMat = new THREE.MeshPhysicalMaterial({ 
            color: 0x0a100a, 
            roughness: 0.4, 
            metalness: 0.8, 
            emissive: 0x224422, 
            emissiveIntensity: 0.2,
            clearcoat: 0.5,
            sheen: 1.0,
            sheenRoughness: 0.5
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.castShadow = true;

        const wire = new THREE.Mesh(bodyGeo.clone(), new THREE.MeshBasicMaterial({ color: 0x44ff44, wireframe: true, transparent: true, opacity: 0.5 }));
        body.add(wire);

        this.mesh.add(body);

        // Cockpit
        const cockpit = new THREE.Mesh(
            new THREE.BoxGeometry(1.2, 0.5, 2),
            new THREE.MeshPhysicalMaterial({ 
                color: 0xffaa00, 
                metalness: 1.0, 
                roughness: 0.05,
                clearcoat: 1.0,
                transmission: 0.2,
                thickness: 1.0
            })
        );
        cockpit.position.set(0, 0.6, -0.5);
        this.mesh.add(cockpit);

        // Heavy Wings
        const wingGeo = new THREE.BoxGeometry(4, 0.2, 2.5);
        const wingMat = new THREE.MeshStandardMaterial({ color: 0x445544 });
        const wings = new THREE.Mesh(wingGeo, wingMat);
        wings.position.set(0, -0.2, 1);
        this.mesh.add(wings);

        // 4 Engines
        const engineGeo = new THREE.CylinderGeometry(0.4, 0.3, 1.5, 8);
        const engineMat = new THREE.MeshBasicMaterial({ color: 0xff4400 });
        
        [-1.8, -0.8, 0.8, 1.8].forEach(x => {
            const eng = new THREE.Mesh(engineGeo, engineMat);
            eng.rotation.x = -Math.PI / 2;
            eng.position.set(x, 0, 2.5);
            this.mesh.add(eng);
        });
    }

    createScoutShip() {
        // Stealth Scout - Needle shape
        const bodyGeo = new THREE.ConeGeometry(0.6, 6, 4);
        const bodyMat = new THREE.MeshPhysicalMaterial({ 
            color: 0x050505, 
            roughness: 0.1, 
            metalness: 1.0, 
            emissive: 0x00ffff, 
            emissiveIntensity: 0.1,
            clearcoat: 1.0,
            clearcoatRoughness: 0.0
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.castShadow = true;
        body.rotation.x = -Math.PI / 2;

        const wire = new THREE.Mesh(bodyGeo.clone(), new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true, transparent: true, opacity: 0.6 }));
        body.add(wire);

        this.mesh.add(body);

        // X-Wings
        const wingGeo = new THREE.BufferGeometry();
        // Triangle shape
        const vertices = new Float32Array([0,0,0, 2,0,1, 0,0,2]);
        wingGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        wingGeo.computeVertexNormals();
        const wingMat = new THREE.MeshStandardMaterial({ color: 0x333333, side: THREE.DoubleSide });

        // 4 Wings in X config
        for(let i=0; i<4; i++) {
            const w = new THREE.Mesh(wingGeo, wingMat);
            w.position.set(0, 0, 0.5);
            w.rotation.z = (Math.PI / 4) + (i * Math.PI / 2);
            w.scale.setScalar(0.8);
            this.mesh.add(w);
        }

        // Single Main Engine
        const engine = new THREE.Mesh(
            new THREE.CylinderGeometry(0.4, 0.1, 1, 8),
            new THREE.MeshBasicMaterial({ color: 0x00ffff })
        );
        engine.rotation.x = -Math.PI / 2;
        engine.position.set(0, 0, 3);
        this.mesh.add(engine);
    }
}