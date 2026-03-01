import * as THREE from 'three';
import { randomRange } from './utils.js';
import { playMusic } from './audio.js';
import { StardustAnimation } from './animations/stardust.js';
import { LandingHUDAnimation } from './animations/landing.js';

export class World {
    constructor(scene) {
        this.scene = scene;
        this.moveSpeed = 80; // Units per second
        this.chunks = [];
        this.chunkSize = 200;
        this.renderDistance = 4;
        
        this.curve = 0;
        this.time = 0;
        this.levelId = 1;

        this.environmentObjects = [];
        this.animatedBgObjects = [];
        this.lights = [];
        this.warpFactor = 0;
        this.warpLines = [];
        
        // Modular Animations
        this.stardust = new StardustAnimation(this.scene);
        this.landingHUD = new LandingHUDAnimation(this.scene);

        // Initial setup
        this.loadLevel(1);
    }

    createWarpLines() {
        // Remove old lines
        this.warpLines.forEach(l => this.scene.remove(l));
        this.warpLines = [];

        const lineCount = 100;
        const geo = new THREE.CylinderGeometry(0.1, 0.1, 1, 4);
        geo.rotateX(Math.PI / 2);
        const mat = new THREE.MeshBasicMaterial({ 
            color: 0x06f9f9, 
            transparent: true, 
            opacity: 0.3,
            blending: THREE.AdditiveBlending 
        });

        for (let i = 0; i < lineCount; i++) {
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(
                (Math.random() - 0.5) * 200,
                (Math.random() - 0.5) * 200,
                Math.random() * -1000
            );
            this.scene.add(mesh);
            this.warpLines.push(mesh);
        }
    }

    loadLevel(levelId) {
        this.levelId = levelId;
        this.clear();
        
        // Setup Panographic Backgrounds & Music
        this.setupAtmosphere(levelId);
        
        this.setupLighting();
        this.setupEnvironment();
        this.initTerrain();
        this.createWarpLines();
        
        // Re-initialize Stardust for every level
        this.stardust.init();
        
        // Only initialize Landing HUD for level 1
        if (this.levelId === 1) {
            this.landingHUD.init();
        }
    }

    setupAtmosphere(levelId) {
        const loader = new THREE.TextureLoader();
        let musicTrack = 'bgm';

        // Local panoramic background set (1–8)
        const panoImages = [
            'assets/images/gallery/1.jpg',  // space_nebula_planet_moon
            'assets/images/backgrounds/2.webp', // cosmic_galaxy_nebula_planets
            'assets/images/gallery/3.jpg',
            'assets/images/backgrounds/4.avif',
            'assets/images/gallery/5.jpg',  // futuristic_submerged_cityscape
            'assets/images/backgrounds/panoramic-view-of-the-milky-way-from-earth-at-nightgraphy-photo.webp', // 6: milky_way_panoramic_night_sky
            'assets/images/gallery/7.jpg',  // earth_moon_milky_way
            'assets/images/screenshots/8.png'   // cosmic_scene_surreal
        ];

        const pickRandomPano = () => {
            if (!panoImages.length) return null;
            const idx = Math.floor(Math.random() * panoImages.length);
            return panoImages[idx];
        };

        // Music Mappings
        // Use a dedicated "starpulse" track for mission/hangar ambience (level 1),
        // warp theme for high-threat/warp levels, otherwise default to bgm.
        if (levelId === 1) {
            musicTrack = 'starpulse';
        } else if (levelId === 2 || levelId === 4 || levelId === 6 || levelId === 92 || levelId >= 14) {
            musicTrack = 'warp_theme';
        } else {
            musicTrack = 'bgm';
        }

        // Apply random panoramic background per level load
        // Level 1 (Hangar/Landing) is locked to Image 1 as requested
        const bgUrl = levelId === 1 ? 'assets/images/gallery/1.jpg' : pickRandomPano();
        
        if (bgUrl) {
            loader.load(bgUrl, (texture) => {
                texture.mapping = THREE.EquirectangularReflectionMapping;
                this.scene.background = texture;
                this.scene.environment = texture;
                // Reduced background and environment intensity to darken the sector areas
                this.scene.backgroundIntensity = 0.6;
                this.scene.environmentIntensity = 0.8;
            });
        }

        playMusic(musicTrack);
    }

    clear() {
        // Remove chunks
        this.chunks.forEach(c => this.scene.remove(c));
        this.chunks = [];
        
        // Remove environment objects
        this.environmentObjects.forEach(o => this.scene.remove(o));
        this.environmentObjects = [];

        // Remove animated bg objects
        this.animatedBgObjects.forEach(o => {
            if (o.mesh) this.scene.remove(o.mesh);
        });
        this.animatedBgObjects = [];
        
        // Remove lights
        this.lights.forEach(l => this.scene.remove(l));
        this.lights = [];

        // Clear animations
        if (this.stardust) this.stardust.clear();
        if (this.landingHUD) this.landingHUD.clear();
    }

    async setupLighting() {
        // Toned down atmospheric ambient lighting
        const ambientLight = new THREE.AmbientLight(0x4040ff, 0.2);
        this.scene.add(ambientLight);
        this.lights.push(ambientLight);

        // Modular config loading
        const { WORLD_CONFIGS } = await import('./data/world-configs.js');
        if (WORLD_CONFIGS[this.levelId]) {
            WORLD_CONFIGS[this.levelId].setupLighting(this.scene, this.lights);
        }

        if (this.levelId === 4) {
            // Crimson Void - Toxic Hazard Zone
            const toxicLight = new THREE.DirectionalLight(0xff0033, 4);
            toxicLight.position.set(-150, 80, -100);
            this.scene.add(toxicLight);
            this.lights.push(toxicLight);

            const secondaryLight = new THREE.DirectionalLight(0xaa0055, 2);
            secondaryLight.position.set(100, -30, 80);
            this.scene.add(secondaryLight);
            this.lights.push(secondaryLight);

            const hazardGlow = new THREE.PointLight(0xff0055, 5, 300);
            hazardGlow.position.set(0, 20, -200);
            this.scene.add(hazardGlow);
            this.lights.push(hazardGlow);

            this.scene.fog = new THREE.FogExp2(0x1a0505, 0.007);
            this.scene.background = new THREE.Color(0x1a0000);

        } else if (this.levelId === 5) {
            // Crystal Expanse - Frozen Battlefield
            const crystalLight = new THREE.DirectionalLight(0x00ddff, 5);
            crystalLight.position.set(-100, 120, -80);
            this.scene.add(crystalLight);
            this.lights.push(crystalLight);

            const iceLight = new THREE.DirectionalLight(0xaaffff, 3);
            iceLight.position.set(120, -40, 100);
            this.scene.add(iceLight);
            this.lights.push(iceLight);

            const shimmerLight = new THREE.PointLight(0xffffff, 6, 350);
            shimmerLight.position.set(0, 30, -250);
            this.scene.add(shimmerLight);
            this.lights.push(shimmerLight);

            this.scene.fog = new THREE.FogExp2(0x0a1a2a, 0.005);
            this.scene.background = new THREE.Color(0x0a1520);
        } else if (this.levelId === 6) {
            // Quantum Storm – ion storm nebula
            const stormKey = new THREE.DirectionalLight(0x66ccff, 4);
            stormKey.position.set(-120, 80, -150);
            this.scene.add(stormKey);
            this.lights.push(stormKey);

            const stormFill = new THREE.DirectionalLight(0xff00ff, 2.5);
            stormFill.position.set(150, -30, 50);
            this.scene.add(stormFill);
            this.lights.push(stormFill);

            const lightning = new THREE.PointLight(0xffffff, 10, 400);
            lightning.position.set(0, 40, -260);
            this.scene.add(lightning);
            this.lights.push(lightning);

            this.scene.fog = new THREE.FogExp2(0x050816, 0.006);
            this.scene.background = new THREE.Color(0x050812);
        } else if (this.levelId === 7) {
            // Singularity Edge – fractured gravity well
            const edgeKey = new THREE.DirectionalLight(0xff3366, 3.5);
            edgeKey.position.set(-80, 100, -220);
            this.scene.add(edgeKey);
            this.lights.push(edgeKey);

            const edgeRim = new THREE.DirectionalLight(0x5500ff, 2.5);
            edgeRim.position.set(200, 50, 50);
            this.scene.add(edgeRim);
            this.lights.push(edgeRim);

            const edgeGlow = new THREE.PointLight(0xff0099, 6, 380);
            edgeGlow.position.set(0, -10, -320);
            this.scene.add(edgeGlow);
            this.lights.push(edgeGlow);

            this.scene.fog = new THREE.FogExp2(0x050008, 0.0065);
            this.scene.background = new THREE.Color(0x020008);
        } else if (this.levelId === 8) {
            // Event Horizon – blinding accretion rim
            const horizonKey = new THREE.DirectionalLight(0xffdd88, 4.5);
            horizonKey.position.set(0, 140, -260);
            this.scene.add(horizonKey);
            this.lights.push(horizonKey);

            const horizonFill = new THREE.DirectionalLight(0xff5500, 2.5);
            horizonFill.position.set(-180, 40, -80);
            this.scene.add(horizonFill);
            this.lights.push(horizonFill);

            const horizonGlow = new THREE.PointLight(0xffaa33, 8, 420);
            horizonGlow.position.set(0, 0, -320);
            this.scene.add(horizonGlow);
            this.lights.push(horizonGlow);

            this.scene.fog = new THREE.FogExp2(0x120400, 0.006);
            this.scene.background = new THREE.Color(0x1a0700);
        } else if (this.levelId === 9) {
            // Nexus Arena – holographic combat grid
            const arenaKey = new THREE.DirectionalLight(0x00ffff, 3.5);
            arenaKey.position.set(-120, 90, -140);
            this.scene.add(arenaKey);
            this.lights.push(arenaKey);

            const arenaMagenta = new THREE.DirectionalLight(0xff00ff, 3);
            arenaMagenta.position.set(130, -50, 60);
            this.scene.add(arenaMagenta);
            this.lights.push(arenaMagenta);

            const arenaSpot = new THREE.SpotLight(0xffffff, 6, 300, Math.PI / 3, 0.4, 1);
            arenaSpot.position.set(0, 180, -120);
            arenaSpot.target.position.set(0, 0, -200);
            this.scene.add(arenaSpot);
            this.scene.add(arenaSpot.target);
            this.lights.push(arenaSpot);

            this.scene.fog = new THREE.FogExp2(0x02040a, 0.0045);
            this.scene.background = new THREE.Color(0x05060c);
        } else if (this.levelId === 10) {
            // Omega Protocol – endgame apocalyptic sky
            const omegaKey = new THREE.DirectionalLight(0xff3300, 5);
            omegaKey.position.set(-160, 120, -220);
            this.scene.add(omegaKey);
            this.lights.push(omegaKey);

            const omegaFill = new THREE.DirectionalLight(0xffffcc, 2.5);
            omegaFill.position.set(160, -20, -60);
            this.scene.add(omegaFill);
            this.lights.push(omegaFill);

            const omegaCore = new THREE.PointLight(0xffffff, 10, 500);
            omegaCore.position.set(0, 20, -350);
            this.scene.add(omegaCore);
            this.lights.push(omegaCore);

            this.scene.fog = new THREE.FogExp2(0x150200, 0.0075);
            this.scene.background = new THREE.Color(0x1f0300);
        } else if (this.levelId === 11) {
            // Cyber Core
            const matrixLight = new THREE.DirectionalLight(0x00ff00, 3);
            matrixLight.position.set(100, 100, 100);
            this.scene.add(matrixLight);
            this.lights.push(matrixLight);
            
            const dataLight = new THREE.PointLight(0x00ff00, 2, 300);
            dataLight.position.set(0, 0, -200);
            this.scene.add(dataLight);
            this.lights.push(dataLight);

            this.scene.fog = new THREE.FogExp2(0x001100, 0.008);
            this.scene.background = new THREE.Color(0x000500);
        } else if (this.levelId === 12) {
            // Solar Flare
            const sunLight = new THREE.DirectionalLight(0xffaa00, 5);
            sunLight.position.set(0, 50, -100);
            this.scene.add(sunLight);
            this.lights.push(sunLight);

            this.scene.fog = new THREE.FogExp2(0x331100, 0.006);
            this.scene.background = new THREE.Color(0x220a00);
        } else if (this.levelId === 13) {
            // Derelict Graveyard
            const debrisLight = new THREE.DirectionalLight(0xaaccff, 2);
            debrisLight.position.set(-100, 50, 50);
            this.scene.add(debrisLight);
            this.lights.push(debrisLight);

            this.scene.fog = new THREE.FogExp2(0x111115, 0.007);
            this.scene.background = new THREE.Color(0x0b0b0e);
        } else if (this.levelId === 14) {
            // Temple of Sol - Golden Atmosphere
            const sunLight = new THREE.DirectionalLight(0xffd700, 4);
            sunLight.position.set(0, 100, 100);
            this.scene.add(sunLight);
            this.lights.push(sunLight);

            const fillLight = new THREE.AmbientLight(0x443300, 0.5);
            this.scene.add(fillLight);
            this.lights.push(fillLight);

            this.scene.fog = new THREE.FogExp2(0x332200, 0.005);
            this.scene.background = new THREE.Color(0x221100);
        } else if (this.levelId === 15) {
            // Emerald City - Green/Teal
            const mainLight = new THREE.DirectionalLight(0x00ffaa, 3);
            mainLight.position.set(100, 50, -50);
            this.scene.add(mainLight);
            this.lights.push(mainLight);

            const glowLight = new THREE.PointLight(0x00ff00, 2, 300);
            glowLight.position.set(0, 0, -200);
            this.scene.add(glowLight);
            this.lights.push(glowLight);

            this.scene.fog = new THREE.FogExp2(0x001105, 0.006);
            this.scene.background = new THREE.Color(0x000a05);
        } else if (this.levelId === 16) {
            // Stargate Nexus - Divine Blue/White
            const divineLight = new THREE.DirectionalLight(0xaaddff, 4);
            divineLight.position.set(0, 200, 0);
            this.scene.add(divineLight);
            this.lights.push(divineLight);

            const starLight = new THREE.PointLight(0xffffff, 5, 500);
            starLight.position.set(0, 0, -400);
            this.scene.add(starLight);
            this.lights.push(starLight);

            this.scene.fog = new THREE.FogExp2(0x000510, 0.004);
            this.scene.background = new THREE.Color(0x000205);
        } else if (this.levelId >= 90) {
            // Combat Arena
            import('./data/world-configs.js').then(({ WORLD_CONFIGS }) => {
                if (WORLD_CONFIGS[90]) WORLD_CONFIGS[90].setupLighting(this.scene, this.lights);
            });
            return; // Handled by config
            const arenaLight = new THREE.DirectionalLight(0xffffff, 1.5);
            arenaLight.position.set(50, 100, 50);
            this.scene.add(arenaLight);
            this.lights.push(arenaLight);
            
            const ambient = new THREE.AmbientLight(0x404040);
            this.scene.add(ambient);
            this.lights.push(ambient);

            // Digital Grid Background
            this.scene.background = new THREE.Color(0x000510);
            this.scene.fog = new THREE.FogExp2(0x000510, 0.002);
        }
    }

    async setupEnvironment() {
        // Modular config loading
        const { WORLD_CONFIGS } = await import('./data/world-configs.js');
        const configId = this.levelId >= 90 ? 90 : this.levelId;
        if (WORLD_CONFIGS[configId]) {
            WORLD_CONFIGS[configId].setupEnvironment(this.scene, this.environmentObjects, this.animatedBgObjects);
        }

        // Common Stars
        const starGeo = new THREE.BufferGeometry();
        const starCount = 2000;
        const posArray = new Float32Array(starCount * 3);
        
        for(let i = 0; i < starCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 1000;
        }
        
        starGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const starMat = new THREE.PointsMaterial({
            size: 1.2, 
            color: 0x88ccff,
            transparent: true,
            opacity: 0.4
        });
        
        this.starMesh = new THREE.Points(starGeo, starMat);
        this.scene.add(this.starMesh);
        this.environmentObjects.push(this.starMesh);

        if (this.levelId === 2) {
            // Giant Planet (Saturn-like)
            const geo = new THREE.SphereGeometry(300, 32, 32);
            const mat = new THREE.MeshStandardMaterial({ 
                color: 0xddbb99, 
                roughness: 0.8 
            });
            const planet = new THREE.Mesh(geo, mat);
            planet.position.set(-300, 100, -600);
            this.scene.add(planet);
            this.environmentObjects.push(planet);

            // Rings
            const ringGeo = new THREE.RingGeometry(350, 500, 64);
            const ringMat = new THREE.MeshBasicMaterial({ 
                color: 0xccaa88, 
                side: THREE.DoubleSide, 
                transparent: true, 
                opacity: 0.4 
            });
            const rings = new THREE.Mesh(ringGeo, ringMat);
            rings.rotation.x = Math.PI / 2.2;
            rings.position.copy(planet.position);
            this.scene.add(rings);
            this.environmentObjects.push(rings);

        } else if (this.levelId === 3) {
            // Black Hole
            const geo = new THREE.SphereGeometry(80, 64, 64);
            const mat = new THREE.MeshBasicMaterial({ color: 0x000000 });
            const bh = new THREE.Mesh(geo, mat);
            bh.position.set(0, 0, -500);
            this.scene.add(bh);
            this.environmentObjects.push(bh);

            // Accretion Disk Glow
            const diskGeo = new THREE.RingGeometry(90, 200, 64);
            const diskMat = new THREE.MeshBasicMaterial({ 
                color: 0xff0033, 
                side: THREE.DoubleSide, 
                transparent: true, 
                opacity: 0.5,
                blending: THREE.AdditiveBlending
            });
            const disk = new THREE.Mesh(diskGeo, diskMat);
            disk.rotation.x = Math.PI / 1.6;
            disk.position.copy(bh.position);
            this.scene.add(disk);
            this.environmentObjects.push(disk);

        } else if (this.levelId === 4) {
            // Crimson Void - Dense Asteroid Field
            for(let i = 0; i < 25; i++) {
                const size = randomRange(8, 25);
                const geo = new THREE.DodecahedronGeometry(size, 0);
                const mat = new THREE.MeshStandardMaterial({ 
                    color: 0x661111,
                    emissive: 0x330000,
                    emissiveIntensity: 0.3,
                    roughness: 0.9,
                    flatShading: true
                });
                const asteroid = new THREE.Mesh(geo, mat);
                asteroid.position.set(
                    (Math.random() - 0.5) * 400,
                    (Math.random() - 0.5) * 150,
                    (Math.random() - 0.5) * 800 - 200
                );
                asteroid.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
                this.scene.add(asteroid);
                this.environmentObjects.push(asteroid);
            }

        } else if (this.levelId === 5) {
            // Crystal Expanse - Giant Ice Crystals
            for(let i = 0; i < 30; i++) {
                const height = randomRange(20, 60);
                const geo = new THREE.ConeGeometry(height * 0.3, height, 6);
                const mat = new THREE.MeshStandardMaterial({ 
                    color: 0x88ccff,
                    emissive: 0x0088ff,
                    emissiveIntensity: 0.5,
                    roughness: 0.1,
                    metalness: 0.9,
                    transparent: true,
                    opacity: 0.85,
                    flatShading: true
                });
                const crystal = new THREE.Mesh(geo, mat);
                crystal.position.set(
                    (Math.random() - 0.5) * 500,
                    randomRange(-10, 40),
                    (Math.random() - 0.5) * 900 - 200
                );
                crystal.rotation.set(
                    (Math.random() - 0.5) * Math.PI * 0.3,
                    Math.random() * Math.PI * 2,
                    (Math.random() - 0.5) * Math.PI * 0.3
                );
                this.scene.add(crystal);
                this.environmentObjects.push(crystal);
            }
        } else if (this.levelId === 6) {
            // Quantum Storm – volumetric energy clouds
            for (let i = 0; i < 18; i++) {
                const radius = randomRange(20, 50);
                const geo = new THREE.SphereGeometry(radius, 24, 24);
                const mat = new THREE.MeshStandardMaterial({
                    color: 0x44bbff,
                    emissive: 0x1188ff,
                    emissiveIntensity: 0.7,
                    roughness: 0.6,
                    transparent: true,
                    opacity: 0.5
                });
                const cloud = new THREE.Mesh(geo, mat);
                cloud.position.set(
                    (Math.random() - 0.5) * 500,
                    randomRange(-30, 80),
                    (Math.random() - 0.5) * 900 - 250
                );
                this.scene.add(cloud);
                this.environmentObjects.push(cloud);
            }
        } else if (this.levelId === 7) {
            // Singularity Edge – torn rock shards
            for (let i = 0; i < 28; i++) {
                const size = randomRange(10, 35);
                const geo = new THREE.TetrahedronGeometry(size, 1);
                const mat = new THREE.MeshStandardMaterial({
                    color: 0x330011,
                    emissive: 0xaa0044,
                    emissiveIntensity: 0.5,
                    roughness: 0.9,
                    flatShading: true
                });
                const shard = new THREE.Mesh(geo, mat);
                shard.position.set(
                    (Math.random() - 0.5) * 450,
                    (Math.random() - 0.5) * 140,
                    (Math.random() - 0.5) * 900 - 250
                );
                shard.rotation.set(
                    Math.random() * Math.PI,
                    Math.random() * Math.PI,
                    Math.random() * Math.PI
                );
                this.scene.add(shard);
                this.environmentObjects.push(shard);
            }
        } else if (this.levelId === 8) {
            // Event Horizon – bright accretion ring
            const coreGeo = new THREE.SphereGeometry(90, 48, 48);
            const coreMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
            const core = new THREE.Mesh(coreGeo, coreMat);
            core.position.set(0, 0, -600);
            this.scene.add(core);
            this.environmentObjects.push(core);

            const ringGeo = new THREE.RingGeometry(110, 220, 96);
            const ringMat = new THREE.MeshBasicMaterial({
                color: 0xff8844,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.7,
                blending: THREE.AdditiveBlending
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.rotation.x = Math.PI / 1.8;
            ring.position.copy(core.position);
            this.scene.add(ring);
            this.environmentObjects.push(ring);
        } else if (this.levelId === 9) {
            // Nexus Arena – floating holographic pylons
            for (let i = 0; i < 16; i++) {
                const height = randomRange(25, 55);
                const geo = new THREE.BoxGeometry(4, height, 4);
                const mat = new THREE.MeshStandardMaterial({
                    color: 0x00ffff,
                    emissive: 0x00ffff,
                    emissiveIntensity: 1.0,
                    roughness: 0.1,
                    metalness: 0.9,
                    transparent: true,
                    opacity: 0.9
                });
                const pylon = new THREE.Mesh(geo, mat);
                pylon.position.set(
                    (Math.random() - 0.5) * 280,
                    randomRange(-5, 45),
                    (Math.random() - 0.5) * 500 - 250
                );
                this.scene.add(pylon);
                this.environmentObjects.push(pylon);
            }
        } else if (this.levelId === 10) {
            // Omega Protocol – burning debris field
            for (let i = 0; i < 35; i++) {
                const size = randomRange(6, 22);
                const geo = new THREE.DodecahedronGeometry(size, 0);
                const mat = new THREE.MeshStandardMaterial({
                    color: 0x552211,
                    emissive: 0xff4400,
                    emissiveIntensity: 0.6,
                    roughness: 0.8,
                    flatShading: true
                });
                const debris = new THREE.Mesh(geo, mat);
                debris.position.set(
                    (Math.random() - 0.5) * 520,
                    (Math.random() - 0.5) * 160,
                    (Math.random() - 0.5) * 900 - 260
                );
                debris.rotation.set(
                    Math.random() * Math.PI,
                    Math.random() * Math.PI,
                    Math.random() * Math.PI
                );
                this.scene.add(debris);
                this.environmentObjects.push(debris);
            }
        } else if (this.levelId === 11) {
            // Cyber Core - Floating Data Cubes
            for (let i = 0; i < 40; i++) {
                const s = randomRange(2, 8);
                const geo = new THREE.BoxGeometry(s, s, s);
                const mat = new THREE.MeshBasicMaterial({ 
                    color: 0x00ff00, 
                    wireframe: true,
                    transparent: true,
                    opacity: 0.4
                });
                const cube = new THREE.Mesh(geo, mat);
                cube.position.set(
                    (Math.random() - 0.5) * 400,
                    randomRange(-20, 60),
                    (Math.random() - 0.5) * 800 - 200
                );
                this.scene.add(cube);
                this.environmentObjects.push(cube);
            }
        } else if (this.levelId === 12) {
            // Solar Flare - Giant Sun & Particles
            const sunGeo = new THREE.SphereGeometry(400, 32, 32);
            const sunMat = new THREE.MeshBasicMaterial({ color: 0xff4400 });
            const sun = new THREE.Mesh(sunGeo, sunMat);
            sun.position.set(0, -300, -800);
            this.scene.add(sun);
            this.environmentObjects.push(sun);
            
            // Solar particles
            for (let i = 0; i < 30; i++) {
                const geo = new THREE.OctahedronGeometry(randomRange(5, 15));
                const mat = new THREE.MeshBasicMaterial({ color: 0xffff00 });
                const part = new THREE.Mesh(geo, mat);
                part.position.set(
                    (Math.random() - 0.5) * 500,
                    randomRange(0, 100),
                    (Math.random() - 0.5) * 600 - 200
                );
                this.scene.add(part);
                this.environmentObjects.push(part);
            }
        } else if (this.levelId === 13) {
            // Derelict Graveyard - Metal beams
             for (let i = 0; i < 20; i++) {
                const w = randomRange(2, 5);
                const h = randomRange(20, 80);
                const geo = new THREE.BoxGeometry(w, h, w);
                const mat = new THREE.MeshStandardMaterial({ 
                    color: 0x555566,
                    roughness: 0.7,
                    metalness: 0.8
                });
                const beam = new THREE.Mesh(geo, mat);
                beam.position.set(
                    (Math.random() - 0.5) * 300,
                    randomRange(-50, 50),
                    (Math.random() - 0.5) * 600 - 200
                );
                beam.rotation.set(Math.random(), Math.random(), Math.random());
                this.scene.add(beam);
                this.environmentObjects.push(beam);
            }
        } else if (this.levelId === 14) {
            // Temple of Sol - Pyramids
            for(let i=0; i<10; i++) {
                const geo = new THREE.ConeGeometry(30, 40, 4);
                const mat = new THREE.MeshStandardMaterial({ 
                    color: 0xffd700, 
                    metalness: 0.8, 
                    roughness: 0.2,
                    flatShading: true
                });
                const pyramid = new THREE.Mesh(geo, mat);
                pyramid.position.set(
                    (Math.random()-0.5)*400,
                    -30,
                    (Math.random()-0.5)*800 - 200
                );
                this.scene.add(pyramid);
                this.environmentObjects.push(pyramid);
            }
        } else if (this.levelId === 15) {
            // Emerald City - Floating Monoliths
            for(let i=0; i<20; i++) {
                const geo = new THREE.BoxGeometry(10, 60, 10);
                const mat = new THREE.MeshStandardMaterial({ 
                    color: 0x00aa55, 
                    emissive: 0x004422,
                    roughness: 0.4 
                });
                const monolith = new THREE.Mesh(geo, mat);
                monolith.position.set(
                    (Math.random()-0.5)*300,
                    (Math.random()-0.5)*100,
                    (Math.random()-0.5)*800 - 200
                );
                this.scene.add(monolith);
                this.environmentObjects.push(monolith);
            }
        } else if (this.levelId === 16) {
            // Stargate Nexus - Rings
            for(let i=0; i<8; i++) {
                const geo = new THREE.TorusGeometry(60, 2, 16, 64);
                const mat = new THREE.MeshStandardMaterial({ 
                    color: 0xccffff, 
                    emissive: 0x0088ff,
                    emissiveIntensity: 0.5
                });
                const ring = new THREE.Mesh(geo, mat);
                ring.position.set(0, 0, -200 - (i * 200));
                this.scene.add(ring);
                this.environmentObjects.push(ring);
            }
        }
    }

    initTerrain() {
        // Initial chunks
        for (let i = -1; i < this.renderDistance; i++) {
            this.createChunk(i * this.chunkSize);
        }
    }

    createChunk(zOffset) {
        const group = new THREE.Group();

        // Floor Geometry - higher detail for powerful devices
        const geometry = new THREE.PlaneGeometry(this.chunkSize, this.chunkSize, 64, 64);
        
        const posAttribute = geometry.attributes.position;
        for (let i = 0; i < posAttribute.count; i++) {
            const x = posAttribute.getX(i);
            const distFromCenter = Math.abs(x);
            
            let height = 0;
            if (distFromCenter > 20) {
                height = (Math.random() * 30) * ((distFromCenter - 20) / 50);
                if (this.levelId === 3) height *= 1.5; // Spikier in void
            }
            posAttribute.setZ(i, height);
        }
        
        geometry.computeVertexNormals();

        let material;
        if (this.levelId === 1) {
            material = new THREE.MeshPhysicalMaterial({
                color: 0x220033,
                emissive: 0xaa00aa,
                emissiveIntensity: 0.3,
                wireframe: true,
                roughness: 0.1,
                metalness: 0.9,
                clearcoat: 1.0,
                reflectivity: 1.0
            });
        } else if (this.levelId === 2) {
            // Dusty/Rocky
            material = new THREE.MeshStandardMaterial({
                color: 0x443322,
                emissive: 0x442200,
                emissiveIntensity: 0.1,
                wireframe: true, // Keep wireframe style but different colors
                roughness: 0.9,
            });
        } else if (this.levelId === 3) {
            // Void Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x110022,
                emissive: 0x550022,
                emissiveIntensity: 0.4,
                wireframe: true,
                roughness: 0.5,
            });
        } else if (this.levelId === 4) {
            // Crimson Hazard Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x220011,
                emissive: 0x660022,
                emissiveIntensity: 0.6,
                wireframe: true,
                roughness: 0.4,
            });
        } else if (this.levelId === 5) {
            // Crystal Ice Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x113344,
                emissive: 0x0088ff,
                emissiveIntensity: 0.7,
                wireframe: true,
                roughness: 0.2,
                metalness: 0.5,
            });
        } else if (this.levelId === 6) {
            // Quantum Storm Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x001822,
                emissive: 0x1199ff,
                emissiveIntensity: 0.6,
                wireframe: true,
                roughness: 0.3,
                metalness: 0.4,
            });
        } else if (this.levelId === 7) {
            // Singularity Edge Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x16000b,
                emissive: 0xaa0044,
                emissiveIntensity: 0.7,
                wireframe: true,
                roughness: 0.4,
            });
        } else if (this.levelId === 8) {
            // Event Horizon Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x221006,
                emissive: 0xff6600,
                emissiveIntensity: 0.6,
                wireframe: true,
                roughness: 0.5,
            });
        } else if (this.levelId === 9) {
            // Nexus Arena Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x020814,
                emissive: 0x00ffff,
                emissiveIntensity: 0.8,
                wireframe: true,
                roughness: 0.25,
                metalness: 0.6,
            });
        } else if (this.levelId === 10) {
            // Omega Protocol Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x230003,
                emissive: 0xff2200,
                emissiveIntensity: 0.8,
                wireframe: true,
                roughness: 0.35,
                metalness: 0.4,
            });
        } else if (this.levelId === 11) {
            // Cyber Grid
             material = new THREE.MeshBasicMaterial({
                color: 0x003300,
                wireframe: true
            });
        } else if (this.levelId === 12) {
            // Solar Surface
            material = new THREE.MeshStandardMaterial({
                color: 0x441100,
                emissive: 0xff3300,
                emissiveIntensity: 0.4,
                wireframe: true
            });
        } else if (this.levelId === 13) {
            // Metal Plating
            material = new THREE.MeshStandardMaterial({
                color: 0x222222,
                roughness: 0.6,
                metalness: 0.7,
                wireframe: true
            });
        } else if (this.levelId === 14) {
            // Sol Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x443300,
                emissive: 0xffd700,
                emissiveIntensity: 0.4,
                wireframe: true
            });
        } else if (this.levelId === 15) {
            // Emerald Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x002211,
                emissive: 0x00ff44,
                emissiveIntensity: 0.5,
                wireframe: true
            });
        } else if (this.levelId === 16) {
            // Nexus Grid
            material = new THREE.MeshStandardMaterial({
                color: 0x001122,
                emissive: 0x00ffff,
                emissiveIntensity: 0.6,
                wireframe: true,
                transparent: true,
                opacity: 0.5
            });
        } else if (this.levelId >= 90) {
            // Combat Grid
             material = new THREE.MeshBasicMaterial({
                color: this.levelId === 92 ? 0xff0000 : 0x00ff00, // Red for PvP, Green for PvAI
                wireframe: true,
                transparent: true,
                opacity: 0.3
            });
        }

        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = -Math.PI / 2;
        // Local position within group
        mesh.position.set(0, 0, 0); 
        
        group.add(mesh);

        // Decor for Levels
        if (this.levelId === 2) {
            // Floating Rocks handled by EntityManager (Enemies) for gameplay collision
        }

        // Chunk placement
        group.position.z = -zOffset - (this.chunkSize / 2);
        group.position.y = -10;
        
        this.scene.add(group);
        this.chunks.push(group);
    }

    update(dt, score) {
        this.time += dt;

        // Hyperspace Streaks
        this.warpLines.forEach(line => {
            const speed = this.moveSpeed * (1 + this.warpFactor * 15);
            line.position.z += speed * dt;
            line.scale.z = 1 + this.warpFactor * 30;
            line.material.opacity = this.warpFactor > 0 ? this.warpFactor * 0.5 : 0;
            
            if (line.position.z > 50) {
                line.position.z = -800;
                line.position.x = (Math.random() - 0.5) * 200;
                line.position.y = (Math.random() - 0.5) * 200;
            }
        });

        // Level 3 Curve Logic (Score > 3000)
        let targetCurve = 0;
        if (score > 3000) {
            // Complex curve composed of two sines for variety
            targetCurve = Math.sin(this.time * 0.5) * 0.8 + Math.sin(this.time * 0.2) * 0.4;
        } else if (score > 2500) {
            // Transition phase - slight wobble
            targetCurve = Math.sin(this.time * 1.0) * 0.2;
        }

        // Smoothly interpolate current curve
        this.curve += (targetCurve - this.curve) * dt * 2.0;

        // Move stars slightly for parallax
        this.starMesh.rotation.z += dt * 0.05 + (this.curve * dt * 0.1);

        const speed = this.moveSpeed * dt;
        const lateralSpeed = this.curve * 30 * dt; // Horizontal shift speed

        // Move chunks
        for (let i = this.chunks.length - 1; i >= 0; i--) {
            const chunk = this.chunks[i];
            chunk.position.z += speed;
            chunk.position.x -= lateralSpeed; // Move world opposite to curve direction
            
            // Bank the terrain slightly
            chunk.rotation.z = this.curve * 0.1;

            // Recycle
            if (chunk.position.z > this.chunkSize) {
                let minZ = Infinity;
                this.chunks.forEach(c => minZ = Math.min(minZ, c.position.z));
                chunk.position.z = minZ - this.chunkSize;
                
                // Keep the chunk aligned with the continuous strip relative to the one before it?
                // Since we move ALL chunks laterally every frame, the relative alignment stays consistent.
                // We just need to wrap the X position so it doesn't drift too far if we reset? 
                // No, we want the whole world to shift.
            }
        }
        
        // Update Modular Animations
        if (this.stardust) {
            this.stardust.update(dt, this.time, this.moveSpeed, lateralSpeed);
        }
        if (this.levelId === 1 && this.landingHUD) {
            this.landingHUD.update(this.time);
        }

        // Update animated background objects
        this.animatedBgObjects.forEach(obj => {
            if (obj.update) obj.update(this.time);
        });

        return this.curve;
    }
}