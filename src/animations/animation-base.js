/**
 * Animation Base Class
 * Provides shared animation lifecycle and rendering patterns.
 * Consolidates camera, stardust, landing, and other animation implementations.
 */

export class AnimationBase {
    constructor(scene, options = {}) {
        this.scene = scene;
        this.mesh = null;
        this.isInitialized = false;
        this.isRunning = true;
        this.startTime = Date.now();
        this.frameCount = 0;
        
        // Configuration
        this.config = {
            autoStart: options.autoStart !== false,
            enableStats: options.enableStats || false,
            ...options
        };
    }

    /**
     * Initialize animation assets and resources
     * Should be overridden in subclass
     */
    async init() {
        this.isInitialized = true;
        if (this.config.autoStart) {
            this.start();
        }
    }

    /**
     * Start animation playback
     */
    start() {
        this.isRunning = true;
        this.startTime = Date.now();
        this.frameCount = 0;
    }

    /**
     * Pause animation playback
     */
    pause() {
        this.isRunning = false;
    }

    /**
     * Resume animation from pause
     */
    resume() {
        this.isRunning = true;
    }

    /**
     * Stop and reset animation
     */
    stop() {
        this.isRunning = false;
        this.frameCount = 0;
        this.startTime = Date.now();
    }

    /**
     * Get elapsed time since animation start (in seconds)
     */
    getElapsedTime() {
        if (!this.isRunning) return 0;
        return (Date.now() - this.startTime) / 1000;
    }

    /**
     * Update animation state
     * Should be called each frame. Override in subclass for custom logic.
     * @param {number} time - Elapsed time in seconds
     * @param {number} deltaTime - Frame delta time in seconds
     */
    update(time = null, deltaTime = null) {
        if (!this.isRunning || !this.isInitialized) return;
        
        if (time === null) {
            time = this.getElapsedTime();
        }
        
        this.frameCount++;
        this.onUpdate(time, deltaTime);
    }

    /**
     * Override in subclass for animation logic
     * @param {number} time - Elapsed time in seconds
     * @param {number} deltaTime - Frame delta time in seconds
     */
    onUpdate(time, deltaTime) {
        // Override in subclass
    }

    /**
     * Render animation (called by main render loop)
     */
    render() {
        this.update();
    }

    /**
     * Cleanup and dispose resources
     */
    clear() {
        this.stop();
        this.isInitialized = false;
        
        if (this.mesh) {
            this.scene.remove(this.mesh);
            
            // Dispose geometry
            if (this.mesh.geometry) {
                this.mesh.geometry.dispose();
            }
            
            // Dispose material(s)
            if (this.mesh.material) {
                if (Array.isArray(this.mesh.material)) {
                    this.mesh.material.forEach(mat => mat.dispose());
                } else {
                    this.mesh.material.dispose();
                }
            }
            
            this.mesh = null;
        }
    }

    /**
     * Get animation statistics
     */
    getStats() {
        return {
            isRunning: this.isRunning,
            isInitialized: this.isInitialized,
            elapsedTime: this.getElapsedTime(),
            frameCount: this.frameCount,
            fps: this.frameCount / (this.getElapsedTime() || 1)
        };
    }

    /**
     * Create a property animation (easing)
     * @param {Object} target - Target object
     * @param {string} property - Property name
     * @param {number} start - Start value
     * @param {number} end - End value
     * @param {number} duration - Duration in seconds
     * @param {Function} easing - Easing function
     * @param {Function} callback - Called when complete
     */
    animateProperty(target, property, start, end, duration, easing = this.easeLinear, callback = null) {
        const anim = {
            target,
            property,
            start,
            end,
            duration,
            easing,
            startTime: this.getElapsedTime(),
            callback,
            active: true
        };
        
        return anim;
    }

    /**
     * Update property animations
     * @param {Array} animations - Array of animation objects
     */
    updateAnimations(animations) {
        const currentTime = this.getElapsedTime();
        
        animations.forEach((anim, idx) => {
            if (!anim.active) return;
            
            const elapsed = currentTime - anim.startTime;
            const progress = Math.min(elapsed / anim.duration, 1);
            const value = anim.start + (anim.end - anim.start) * anim.easing(progress);
            
            anim.target[anim.property] = value;
            
            if (progress >= 1) {
                anim.active = false;
                if (anim.callback) anim.callback();
            }
        });
    }

    /**
     * Easing functions
     */
    static easeLinear(t) {
        return t;
    }

    static easeInQuad(t) {
        return t * t;
    }

    static easeOutQuad(t) {
        return t * (2 - t);
    }

    static easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    static easeInCubic(t) {
        return t * t * t;
    }

    static easeOutCubic(t) {
        return (--t) * t * t + 1;
    }

    static easeInSine(t) {
        return 1 - Math.cos((t * Math.PI) / 2);
    }

    static easeOutSine(t) {
        return Math.sin((t * Math.PI) / 2);
    }
}

/**
 * Particle Animation Base Class
 * For animations with particle systems (stardust, effects, etc)
 */
export class ParticleAnimation extends AnimationBase {
    constructor(scene, options = {}) {
        super(scene, options);
        this.particles = [];
        this.particlePool = [];
    }

    /**
     * Create a particle pool for efficient reuse
     * @param {number} count - Pool size
     * @param {Function} factory - Particle factory function
     */
    createParticlePool(count, factory) {
        for (let i = 0; i < count; i++) {
            const particle = factory();
            particle.active = false;
            this.particlePool.push(particle);
        }
    }

    /**
     * Get a particle from pool (or create new)
     */
    getParticle() {
        let particle = this.particlePool.find(p => !p.active);
        if (!particle) {
            particle = { active: false };
        }
        particle.active = true;
        this.particles.push(particle);
        return particle;
    }

    /**
     * Return particle to pool
     */
    returnParticle(particle) {
        particle.active = false;
        const idx = this.particles.indexOf(particle);
        if (idx > -1) {
            this.particles.splice(idx, 1);
        }
    }

    /**
     * Clear all active particles
     */
    clearParticles() {
        this.particles.forEach(p => {
            p.active = false;
            if (p.mesh && this.scene) {
                this.scene.remove(p.mesh);
            }
        });
        this.particles = [];
    }

    /**
     * Update all active particles
     * @param {number} time - Elapsed time
     */
    updateParticles(time) {
        this.particles = this.particles.filter(p => {
            if (p.update) {
                p.update(time);
            }
            return p.active;
        });
    }

    /**
     * Get particle count
     */
    getParticleCount() {
        return this.particles.length;
    }

    clear() {
        this.clearParticles();
        super.clear();
    }
}
