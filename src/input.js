import * as THREE from 'three';
import { store } from './store.js';
// Safe import for nipplejs which might have issues in some environments
import nipplejs from 'nipplejs'; 

export class InputManager {
    constructor() {
        this.playerMesh = null;
        this.input = {
            move: { x: 0, y: 0 },
            shoot: false, // Maps to Primary
            shootSecondary: false, // Maps to Secondary (Right Click)
            autoShoot: false
        };
        this.mousePos = { x: 0, y: 0 };
        this.keys = {};
        this.gyroData = { beta: 0, gamma: 0 };
        this.joystickInput = { x: 0, y: 0 };
        
        this.chatFocused = false;
        this.joystickLeft = null;
        this.joystickRight = null;
    }

    init() {
        // Keyboard
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (e.code === 'Space') this.input.shoot = true;
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
            if (e.code === 'Space') this.input.shoot = false;
        });

        // Mouse
        window.addEventListener('mousemove', (e) => {
            // Normalize -1 to 1
            this.mousePos.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mousePos.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        window.addEventListener('mousedown', (e) => {
             if (store.getState().mouseControls) {
                 if (e.button === 0) this.input.shoot = true;
                 if (e.button === 2) this.input.shootSecondary = true;
             }
        });
        window.addEventListener('mouseup', (e) => {
             if (store.getState().mouseControls) {
                 if (e.button === 0) this.input.shoot = false;
                 if (e.button === 2) this.input.shootSecondary = false;
             }
        });
        window.addEventListener('contextmenu', (e) => {
            if (store.getState().mouseControls) e.preventDefault();
        });

        // Gyroscope Data
        window.addEventListener('deviceorientation', (e) => {
            this.gyroData.beta = e.beta || 0;
            this.gyroData.gamma = e.gamma || 0;
        });

        // Mobile / Nipple.js
        this.initJoysticks();
    }
    
    setPlayerMesh(mesh) {
        this.playerMesh = mesh;
    }
    
    setChatFocus(focused) {
        this.chatFocused = focused;
    }

    initJoysticks() {
        const leftZone = document.getElementById('joystick-zone-left');
        const rightZone = document.getElementById('joystick-zone-right');
        
        // Defensive check for nipplejs availability
        const joystickLib = (nipplejs && nipplejs.create) ? nipplejs : (nipplejs && nipplejs.default) ? nipplejs.default : nipplejs;

        if (leftZone && joystickLib && typeof joystickLib.create === 'function') {
            // Use dynamic joysticks on mobile so they spawn where the player touches,
            // improving ergonomics across varied screen sizes and orientations.
            this.joystickLeft = joystickLib.create({
                zone: leftZone,
                mode: 'dynamic',
                color: 'cyan',
                size: 140,
                restOpacity: 0.25
            });

            this.joystickLeft.on('move', (evt, data) => {
                this.joystickInput = data.vector;
            });
            this.joystickLeft.on('end', () => {
                this.joystickInput = { x: 0, y: 0 };
            });
        }

        if (rightZone && joystickLib && typeof joystickLib.create === 'function') {
            this.joystickRight = joystickLib.create({
                zone: rightZone,
                mode: 'dynamic',
                color: 'magenta',
                size: 140,
                restOpacity: 0.25
            });

            this.joystickRight.on('move', (evt, data) => {
                this.input.shoot = data.distance > 0.1;
            });
            this.joystickRight.on('end', () => {
                this.input.shoot = false;
            });
        }
    }

    update() {
        if (this.chatFocused) {
            this.input.move.x = 0;
            this.input.move.y = 0;
            this.input.shoot = false;
            return this.input;
        }

        // Reset move
        this.input.move.x = 0;
        this.input.move.y = 0;

        // Keyboard
        if (this.keys['KeyW'] || this.keys['ArrowUp']) this.input.move.y = 1;
        else if (this.keys['KeyS'] || this.keys['ArrowDown']) this.input.move.y = -1;
        
        if (this.keys['KeyA'] || this.keys['ArrowLeft']) this.input.move.x = -1;
        else if (this.keys['KeyD'] || this.keys['ArrowRight']) this.input.move.x = 1;

        // Joystick (Nipple.js) mix
        if (this.joystickInput.x !== 0 || this.joystickInput.y !== 0) {
            this.input.move.x = this.joystickInput.x;
            this.input.move.y = this.joystickInput.y;
        }

        const state = store.getState();

        // Gyroscope mix (if enabled)
        if (state.gyroEnabled) {
            const sensitivity = 0.05;
            let xMove = 0;
            let yMove = 0;
            
            // Determine orientation angle (modern vs legacy)
            const angle = (screen.orientation && screen.orientation.angle) || window.orientation || 0;

            if (angle === 0 || angle === 180) {
                 // Portrait: Gamma is left/right tilt, Beta is forward/back
                 xMove = this.gyroData.gamma * sensitivity;
                 yMove = this.gyroData.beta * sensitivity;
            } else {
                 // Landscape: Beta is left/right tilt (roll), Gamma is up/down (pitch)
                 // Note: Direction depends on 90 vs -90 rotation
                 const sign = angle === 90 ? 1 : -1;
                 xMove = Math.max(-1, Math.min(1, this.gyroData.beta * sensitivity * sign)); 
                 yMove = Math.max(-1, Math.min(1, -this.gyroData.gamma * sensitivity * sign));
            }
            
            // Deadzone to prevent jitter
            if (Math.abs(xMove) > 0.05) this.input.move.x = xMove;
            if (Math.abs(yMove) > 0.05) this.input.move.y = yMove;
        }

        // Mouse Control mix (if enabled)
        if (state.mouseControls && this.playerMesh) {
            // Hardcoded bounds matching player.js
            const bounds = { x: 45, y: 20 };
            
            // Calculate desired world position
            const targetX = this.mousePos.x * bounds.x * 1.2; 
            const targetY = this.mousePos.y * bounds.y * 1.2;

            // Calculate offset from current position
            const diffX = targetX - this.playerMesh.position.x;
            const diffY = targetY - this.playerMesh.position.y;

            // Apply as movement force/velocity (P-controller)
            this.input.move.x = THREE.MathUtils.clamp(diffX * 2.0, -1, 1);
            this.input.move.y = THREE.MathUtils.clamp(diffY * 2.0, -1, 1);
        }
        
        return this.input;
    }
}