import { store, actions } from './store.js';
import { db } from './database.js';
import { initAudio, startMusic } from './audio.js';
import { MarketManager } from './market.js';
import { CodexController } from './ui/codex-controller.js';
import { LeaderboardController } from './ui/leaderboard-controller.js';
import { ProfileController } from './ui/profile-controller.js';
import { SettingsController } from './ui/settings-controller.js';
import { FactionsController } from './ui/factions-controller.js';
import { DesignerController } from './ui/designer/designer-controller.js';
import { LogsController } from './ui/logs-controller.js';
import { getRankForStats } from './ranks.js';

// UI utilities (shared modal API & tabs)
import { setupTabs, toggleModal } from './ui/ui-utils.js';

export class UIManager {
    constructor(game) {
        this.game = game; // Reference to main Game class
        this.unsubscribe = null;
        this.market = new MarketManager();
        this.codexController = new CodexController();
        this.leaderboardController = new LeaderboardController();
        this.profileController = new ProfileController();
        this.settingsController = new SettingsController(game);
        this.factionsController = new FactionsController();
        this.loadoutController = new DesignerController();
        this.logsController = new LogsController();
    }

    async init() {
        // Load UI templates
        await this.loadTemplates();
        
        // Init Logs
        this.logsController.init();
        
        // Wire up hangar sector tabs now that the buttons exist in the DOM
        if (this.game && this.game.hangarManager && typeof this.game.hangarManager.setupSectorTabs === 'function') {
            this.game.hangarManager.setupSectorTabs();
        }
        // Wire up gameplay mode tabs (Missions / Team / PvP)
        if (this.game && this.game.hangarManager && typeof this.game.hangarManager.setupModeTabs === 'function') {
            this.game.hangarManager.setupModeTabs();
        }
        
        // Initialize market module
        this.market.init();
        
        // Hangar Listeners
        const marketBtn = document.getElementById('open-market-btn');
        if (marketBtn) marketBtn.addEventListener('click', () => this.market.open());

        const openCodex = document.getElementById('open-codex-btn');
        const closeCodex = document.getElementById('close-codex-btn');
        if (openCodex) openCodex.addEventListener('click', () => this.codexController.open());
        if (closeCodex) closeCodex.addEventListener('click', () => this.codexController.close());
        this.codexController.init();

        const openLeaderboard = document.getElementById('open-leaderboard-btn');
        const closeLeaderboard = document.getElementById('close-leaderboard-btn');
        if (openLeaderboard) openLeaderboard.addEventListener('click', () => this.leaderboardController.open());
        if (closeLeaderboard) closeLeaderboard.addEventListener('click', () => this.leaderboardController.close());

        const openProfile = document.getElementById('open-profile-btn');
        const closeProfile = document.getElementById('close-profile-btn');
        if (openProfile) openProfile.addEventListener('click', () => this.profileController.open());
        if (closeProfile) closeProfile.addEventListener('click', () => this.profileController.close());

        const openFactions = document.getElementById('open-factions-btn');
        const closeFactions = document.getElementById('close-factions-btn');
        if (openFactions) openFactions.addEventListener('click', () => this.factionsController.open());
        if (closeFactions) closeFactions.addEventListener('click', () => this.factionsController.close());

        const openLoadout = document.getElementById('open-loadout-btn');
        const closeLoadout = document.getElementById('close-loadout-btn');
        if (openLoadout) openLoadout.addEventListener('click', () => this.loadoutController.open());
        if (closeLoadout) closeLoadout.addEventListener('click', () => this.loadoutController.close());

        const openDeploy = document.getElementById('open-deployment-btn');
        const closeDeploy = document.getElementById('close-deployment-btn');
        if (openDeploy) openDeploy.addEventListener('click', () => toggleModal('deployment-modal', true));
        if (closeDeploy) closeDeploy.addEventListener('click', () => toggleModal('deployment-modal', false));

        const chatToggle = document.getElementById('chat-toggle-btn');
        if (chatToggle) {
            chatToggle.addEventListener('click', () => {
                const chat = document.getElementById('chat-container');
                if (chat) {
                    const isHidden = chat.style.display === 'none';
                    chat.style.display = isHidden ? 'flex' : 'none';
                }
            });
        }
        const restartBtn = document.getElementById('restart-btn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                const gameOverEl = document.getElementById('game-over');
                if (gameOverEl) {
                    gameOverEl.style.display = 'none';
                    gameOverEl.classList.remove('visible');
                }
                this.game.showHangar();
            });
        }

        // Load pilot data
        this.loadPilotProfile();

        // Chat Focus Handling
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.addEventListener('focus', () => { 
                if (this.game.inputManager) this.game.inputManager.setChatFocus(true); 
            });
            chatInput.addEventListener('blur', () => { 
                if (this.game.inputManager) this.game.inputManager.setChatFocus(false); 
            });
        }
        
        // Start Audio on Interaction
        const startAudio = () => {
             initAudio();
             startMusic();
        };
        window.addEventListener('click', startAudio, { once: true });
        window.addEventListener('touchstart', startAudio, { once: true });

        // Settings Modal
        this.settingsController.init();
        // removed inline initSettings implementation (moved to SettingsController)
        
        // Device Detection & Gyro Auto-Start
        const isTouch = window.matchMedia("(hover: none)").matches;
        if (isTouch) {
            store.dispatch({ type: actions.SET_TOUCH, payload: true }); 
            
            // Try to enable gyro on first interaction for mobile
            const enableGyroOnInteract = () => {
                if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
                    DeviceOrientationEvent.requestPermission()
                        .then(response => {
                            if (response === 'granted') {
                                store.dispatch({ type: actions.SET_GYRO_AVAILABLE, payload: true });
                                // Enable gyro by default on mobile if permitted
                                const state = store.getState();
                                if (!state.gyroEnabled) store.dispatch({ type: actions.TOGGLE_GYRO });
                            }
                        })
                        .catch(e => console.log("Gyro permission rejected/error", e));
                } else if (window.DeviceOrientationEvent) {
                    // Non-iOS mobile
                    store.dispatch({ type: actions.SET_GYRO_AVAILABLE, payload: true });
                    const state = store.getState();
                    if (!state.gyroEnabled) store.dispatch({ type: actions.TOGGLE_GYRO });
                }
                window.removeEventListener('click', enableGyroOnInteract);
                window.removeEventListener('touchstart', enableGyroOnInteract);
            };
            
            window.addEventListener('click', enableGyroOnInteract);
            window.addEventListener('touchstart', enableGyroOnInteract);
        } else {
            // Desktop: Enable Mouse Controls by default
            const state = store.getState();
            if (!state.mouseControls) {
                store.dispatch({ type: actions.TOGGLE_MOUSE });
            }
        }

        // Store Subscription
        this.unsubscribe = store.subscribe((state) => this.render(state));
        
        // Finalize Codex Init (Rank grid etc)
        this.codexController.init();
    }

    async loadTemplates() {
        const uiLayer = document.getElementById('ui-layer');
        
        // Load and inject all UI templates
        const templates = [
            'hangar.html',
            'market.html', 
            'game-hud.html',
            'game-over.html',
            'settings.html',
            'leaderboard.html',
            'profile.html',
            'codex.html',
            'factions.html',
            'designer/shell.html',
            'designer/page-slots.html',
            'designer/page-inventory.html',
            'designer/page-market.html',
            'designer/page-config.html',
            'logs.html'
        ];
        
        for (const template of templates) {
            try {
                const response = await fetch(`./src/ui/${template}`);
                const html = await response.text();
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = html;
                while (tempDiv.firstChild) {
                    uiLayer.appendChild(tempDiv.firstChild);
                }
            } catch (e) {
                console.error(`Failed to load template ${template}:`, e);
            }
        }
    }

    // removed initSettings() and handleGyroToggle() (moved to SettingsController)

    render(state) {
        // Score & Health
        const scoreEl = document.getElementById('score');
        if (scoreEl) scoreEl.innerText = (state.score || 0).toLocaleString().padStart(6, '0');

        const maxHealth = state.maxHealth || 100;

        const hpText = document.getElementById('health-percent-text');
        const healthPercentInt = Math.max(0, Math.floor((state.health / maxHealth) * 100));
        if (hpText) hpText.innerText = `${healthPercentInt}%`;

        const creditsEl = document.getElementById('menu-credits');
        if (creditsEl) creditsEl.innerText = Math.floor(state.credits || 0).toLocaleString();
        
        const healthFill = document.getElementById('health-fill');
        const healthPercentFloat = (state.health / maxHealth) * 100;
        if (healthFill) healthFill.style.width = `${Math.max(0, healthPercentFloat)}%`;
        
        // Show active loadout in HUD during gameplay
        const loadoutEl = document.getElementById('active-loadout');
        if (loadoutEl && state.status === 'playing' && state.inventory.length > 0) {
            loadoutEl.style.display = 'block';
            const activeItems = state.inventory.slice(0, 3).map(item => 
                `• ${item.item_data?.name || 'System'}`
            ).join('<br>');
            loadoutEl.innerHTML = `<div style="margin-bottom:4px; font-weight:bold;">ACTIVE SYSTEMS</div>${activeItems}`;
        } else if (loadoutEl) {
            loadoutEl.style.display = 'none';
        }
        
        // Settings Buttons
        const gyroBtn = document.getElementById('gyro-toggle');
        if (gyroBtn) {
            gyroBtn.innerText = state.gyroEnabled ? 'ENABLED' : 'DISABLED';
            gyroBtn.classList.toggle('active', state.gyroEnabled);
        }

        const touchBtn = document.getElementById('touch-toggle');
        if (touchBtn) {
            touchBtn.innerText = state.touchControls ? 'ENABLED' : 'DISABLED';
            touchBtn.classList.toggle('active', state.touchControls);
        }

        const mouseBtn = document.getElementById('mouse-toggle');
        if (mouseBtn) {
            mouseBtn.innerText = state.mouseControls ? 'ON' : 'OFF';
            mouseBtn.classList.toggle('active', state.mouseControls);
        }
        
        // Settings labels adjustment (shorter for grid layout)
        const gyroBtnLabel = document.getElementById('gyro-toggle');
        if (gyroBtnLabel) {
            gyroBtnLabel.innerText = state.gyroEnabled ? 'ON' : 'OFF';
        }

        const touchBtnLabel = document.getElementById('touch-toggle');
        if (touchBtnLabel) {
            touchBtnLabel.innerText = state.touchControls ? 'ON' : 'OFF';
        }

        // Visibility of Joysticks
        const displayStyle = (state.touchControls && state.status === 'playing') ? 'block' : 'none';
        const joyLeft = document.getElementById('joystick-zone-left');
        const joyRight = document.getElementById('joystick-zone-right');
        if (joyLeft) joyLeft.style.display = displayStyle;
        if (joyRight) joyRight.style.display = displayStyle;

        // Chat & Leaderboard are now managed by toggles. Only hide if status is invalid.
        const chatContainer = document.getElementById('chat-container');
        const leaderboard = document.getElementById('leaderboard');
        if (state.status !== 'menu' && state.status !== 'playing') {
            if (chatContainer) chatContainer.style.display = 'none';
            if (leaderboard) leaderboard.style.display = 'none';
        }

        // Game Over logic
        const gameOverEl = document.getElementById('game-over');
        if (state.status === 'gameover' && gameOverEl.style.display !== 'flex') {
            this.showGameOver(state.score);
        } else if (state.status === 'playing' && gameOverEl.style.display === 'flex') {
            gameOverEl.style.display = 'none';
            gameOverEl.classList.remove('visible');
        }
    }

    async loadPilotProfile() {
        try {
            const user = await window.websim.getCurrentUser();
            const avatarUrl = `https://images.websim.com/avatar/${user.username}`;
            
            // Hangar avatar - use optimized background with lazy loading hint
            const hangarAvatar = document.getElementById('pilot-avatar');
            if (hangarAvatar) {
                hangarAvatar.style.backgroundImage = `url('${avatarUrl}')`;
                hangarAvatar.setAttribute('role', 'img');
                hangarAvatar.setAttribute('aria-label', `${user.username} pilot avatar`);
            }

            // HUD avatar icon during gameplay
            const hudAvatar = document.getElementById('pilot-avatar-hud');
            if (hudAvatar) {
                hudAvatar.style.backgroundImage = `url('${avatarUrl}')`;
                hudAvatar.setAttribute('role', 'img');
                hudAvatar.setAttribute('aria-label', `${user.username} pilot avatar (in-flight)`);
            }
            
            // Callsign
            const callsign = document.getElementById('pilot-callsign');
            if (callsign) {
                callsign.querySelector('span').innerText = user.username.toUpperCase();
            }

            // Modal Profile Data
            const modalAvatar = document.getElementById('pilot-avatar-modal');
            if (modalAvatar) {
                modalAvatar.style.backgroundImage = `url('${avatarUrl}')`;
            }
            const modalCallsign = document.getElementById('pilot-callsign-modal');
            if (modalCallsign) {
                modalCallsign.innerText = user.username.toUpperCase();
            }
            
            // Game over profile
            const gameoverProfile = document.getElementById('pilot-profile-gameover');
            if (gameoverProfile) {
                const avatar = gameoverProfile.querySelector('div');
                avatar.style.backgroundImage = `url('${avatarUrl}')`;
                avatar.setAttribute('role', 'img');
                avatar.setAttribute('aria-label', `${user.username} pilot avatar`);
            }
            
            const gameoverName = document.getElementById('pilot-name-gameover');
            if (gameoverName) {
                gameoverName.innerText = user.username.toUpperCase();
            }

            // Load Rank Data for HUD
            const stats = await db.getUserStats();
            const rank = getRankForStats(stats);
            
            const hudRankChip = document.getElementById('hud-rank-chip');
            if (hudRankChip) {
                hudRankChip.style.display = 'block';
                hudRankChip.innerText = rank.code;
                hudRankChip.style.borderColor = rank.color;
                hudRankChip.style.color = rank.color;
                hudRankChip.title = rank.title;
                hudRankChip.style.boxShadow = `0 0 5px ${rank.color}40`;
            }
        } catch (e) {
            console.error('Failed to load pilot profile:', e);
        }
    }

    // removed open/close codex/profile/leaderboard and load* methods (moved to specialized controllers)

    showGameOver(finalScore) {
        const el = document.getElementById('game-over');
        el.style.display = 'flex';
        void el.offsetWidth;
        el.classList.add('visible');
        document.getElementById('final-score').innerText = finalScore;
        
        // Update stats
        const state = store.getState();
        const duration = ((state.metrics.endTime || Date.now()) - state.metrics.startTime) / 1000;
        const minutes = Math.floor(duration / 60);
        const seconds = Math.floor(duration % 60);
        
        const durationEl = document.getElementById('session-duration');
        if (durationEl) durationEl.innerText = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        const killsEl = document.getElementById('enemies-killed');
        if (killsEl) killsEl.innerText = state.metrics.enemiesDestroyed || 0;
        
        const shotsEl = document.getElementById('shots-fired');
        if (shotsEl) shotsEl.innerText = state.metrics.shotsFired || 0;
        
        const creditsEl = document.getElementById('earned-credits');
        if (creditsEl) creditsEl.innerText = `+${Math.floor(finalScore / 10)}`;
    }
}