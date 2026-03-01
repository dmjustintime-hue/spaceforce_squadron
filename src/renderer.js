import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export class RendererManager {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 5, 15);
        this.camera.lookAt(0, 0, -20);
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 0.5; // Further reduced exposure for darker atmosphere
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        this.composer = null;
        this.bloomPass = null;

        // Simple orbit state for menu "world viewer" mode
        this.menuCameraAngle = 0;
        this.shakeIntensity = 0;
    }

    init(container) {
        if (!container) return;
        container.appendChild(this.renderer.domElement);

        this.composer = new EffectComposer(this.renderer);
        const renderPass = new RenderPass(this.scene, this.camera);
        this.composer.addPass(renderPass);

        // Initialize Bloom Pass (kept off by default per previous requirement, but toggleable now)
        this.bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            1.2, // strength (increased for more pronounced glow)
            0.6, // radius (slightly wider bloom)
            0.8  // threshold (lowered to capture more highlights)
        );
        this.bloomPass.enabled = true; // enabled by default for improved visuals
        this.composer.addPass(this.bloomPass);

        // Slightly raise exposure for richer highlights, clamp kept reasonable
        this.renderer.toneMappingExposure = 0.65;

        window.addEventListener('resize', () => this.onWindowResize(), false);
    }

    setBrightness(value) {
        this.renderer.toneMappingExposure = value;
    }

    toggleBloom(enabled) {
        if (this.bloomPass) {
            this.bloomPass.enabled = enabled;
        }
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        if (this.composer) this.composer.setSize(window.innerWidth, window.innerHeight);
    }

    shake(intensity = 1.0) {
        // Clamp shake for accessibility
        const finalIntensity = Math.min(intensity, 4.0);
        this.shakeIntensity = Math.max(this.shakeIntensity, finalIntensity);
    }

    /**
     * Orbit-style camera motion for menu / hangar state.
     * Slowly rotates around the origin to showcase the current world,
     * similar to a "world viewer" camera.
     */
    updateMenuCamera(dt) {
        if (!dt || dt <= 0) return;

        // Advance orbit angle
        this.menuCameraAngle += dt * 0.15;

        const radius = 45;
        const height = 18;
        const targetZ = -50;

        const x = Math.cos(this.menuCameraAngle) * radius;
        const z = Math.sin(this.menuCameraAngle) * radius + targetZ;

        this.camera.position.set(x, height, z);
        this.camera.lookAt(0, 0, targetZ);
    }

    render() {
        // Apply camera shake if active
        if (this.shakeIntensity > 0.01) {
            const s = this.shakeIntensity;
            this.camera.position.x += (Math.random() - 0.5) * s;
            this.camera.position.y += (Math.random() - 0.5) * s;
            this.shakeIntensity *= 0.9; // Decay
        }

        if (this.composer) {
            this.composer.render();
        } else {
            this.renderer.render(this.scene, this.camera);
        }
    }
}