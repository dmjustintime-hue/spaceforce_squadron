import { store, actions } from '../store.js';

export class SettingsController {
    constructor(game) {
        this.game = game;
    }

    init() {
        const settingsBtn = document.getElementById('settings-btn');
        const settingsModal = document.getElementById('settings-modal');
        const closeSettings = document.getElementById('close-settings');
        const cameraBtn = document.getElementById('camera-btn');
        const leaderboardToggleBtn = document.getElementById('leaderboard-toggle-btn');
        const gyroBtn = document.getElementById('gyro-toggle');
        const touchBtn = document.getElementById('touch-toggle');
        const mouseBtn = document.getElementById('mouse-toggle');
        const brightnessSlider = document.getElementById('brightness-slider');
        const crtBtn = document.getElementById('crt-toggle');
        const bloomBtn = document.getElementById('bloom-toggle');

        // simple state-sync helper
        const syncToggle = (btn, prop) => {
            if (!btn) return;
            const state = store.getState();
            btn.innerText = state[prop] ? 'ON' : 'OFF';
            btn.classList.toggle('active', !!state[prop]);
        };

        if (settingsBtn && settingsModal) {
            settingsBtn.addEventListener('click', () => {
                console.log('Settings button clicked');
                settingsModal.classList.add('open');
            });
        }
        if (closeSettings && settingsModal) {
            closeSettings.addEventListener('click', () => settingsModal.classList.remove('open'));
        }
        if (cameraBtn && this.game && typeof this.game.toggleCameraMode === 'function') {
            cameraBtn.addEventListener('click', () => this.game.toggleCameraMode());
        }
        if (leaderboardToggleBtn) {
            leaderboardToggleBtn.addEventListener('click', () => {
                const lb = document.getElementById('leaderboard');
                if (!lb) return;
                const isOpen = lb.style.display === 'block';
                lb.style.display = isOpen ? 'none' : 'block';
                lb.dataset.open = (!isOpen).toString();
            });
        }
        if (gyroBtn) {
            gyroBtn.addEventListener('click', () => {
                console.log('Gyro toggle pressed');
                this.handleGyroToggle();
            });
        }
        if (touchBtn) {
            touchBtn.addEventListener('click', () => {
                store.dispatch({ type: actions.TOGGLE_TOUCH });
                syncToggle(touchBtn, 'touchControls');
            });
        }
        if (mouseBtn) {
            mouseBtn.addEventListener('click', () => {
                store.dispatch({ type: actions.TOGGLE_MOUSE });
                syncToggle(mouseBtn, 'mouseControls');
            });
        }

        // sync initial toggle labels immediately
        syncToggle(gyroBtn, 'gyroEnabled');
        syncToggle(touchBtn, 'touchControls');
        syncToggle(mouseBtn, 'mouseControls');

        if (brightnessSlider) {
            // Set initial value from renderer
            if (this.game.rendererManager) {
                brightnessSlider.value = this.game.rendererManager.renderer.toneMappingExposure;
                const valEl = document.getElementById('brightness-value');
                if (valEl) valEl.innerText = brightnessSlider.value;
            }

            brightnessSlider.addEventListener('input', (e) => {
                const val = parseFloat(e.target.value);
                const valEl = document.getElementById('brightness-value');
                if (valEl) valEl.innerText = val.toFixed(2);
                if (this.game.rendererManager) {
                    this.game.rendererManager.setBrightness(val);
                }
            });
        }

        if (crtBtn) {
            crtBtn.addEventListener('click', () => {
                const staticOverlay = document.querySelector('.crt-static-overlay');
                const movingOverlay = document.querySelector('.scanline-moving');
                const isEnabled = staticOverlay.style.display !== 'none';
                
                if (isEnabled) {
                    staticOverlay.style.display = 'none';
                    movingOverlay.style.display = 'none';
                    crtBtn.innerText = 'OFF';
                    crtBtn.classList.remove('active');
                } else {
                    staticOverlay.style.display = 'block';
                    movingOverlay.style.display = 'block';
                    crtBtn.innerText = 'ON';
                    crtBtn.classList.add('active');
                }
            });
            // Initial state sync
            crtBtn.classList.add('active');
            crtBtn.innerText = 'ON';
        }

        if (bloomBtn) {
            bloomBtn.addEventListener('click', () => {
                if (this.game.rendererManager) {
                    const isEnabled = !this.game.rendererManager.bloomPass.enabled;
                    this.game.rendererManager.toggleBloom(isEnabled);
                    bloomBtn.innerText = isEnabled ? 'ON' : 'OFF';
                    bloomBtn.classList.toggle('active', isEnabled);
                }
            });
            // Start with bloom enabled for improved visuals and sync button state
            if (this.game.rendererManager) {
                this.game.rendererManager.toggleBloom(true);
                bloomBtn.innerText = 'ON';
                bloomBtn.classList.add('active');
            }
        }

        const restoreDefaults = document.getElementById('restore-settings-btn');
        if (restoreDefaults) {
            restoreDefaults.addEventListener('click', () => {
                if (confirm("Reset simulation parameters to factory standards?")) {
                    location.reload();
                }
            });
        }
    }

    handleGyroToggle() {
        const state = store.getState();
        if (!state.gyroAvailable) {
            if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
                DeviceOrientationEvent.requestPermission()
                    .then(response => {
                        if (response === 'granted') {
                            store.dispatch({ type: actions.SET_GYRO_AVAILABLE, payload: true });
                            store.dispatch({ type: actions.TOGGLE_GYRO });
                        }
                    })
                    .catch(console.error);
            } else {
                store.dispatch({ type: actions.SET_GYRO_AVAILABLE, payload: true });
                store.dispatch({ type: actions.TOGGLE_GYRO });
            }
        } else {
            store.dispatch({ type: actions.TOGGLE_GYRO });
        }
    }
}