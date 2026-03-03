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
import { bindClickHandlers } from './ui/element-binder.js';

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
        
        // Consolidate modal and market button listeners using ElementBinder
        bindClickHandlers({
            'open-market-btn': () => this.market.open(),
            'open-codex-btn': () => this.codexController.open(),
            'close-codex-btn': () => this.codexController.close(),
            'open-leaderboard-btn': () => this.leaderboardController.open(),
            'close-leaderboard-btn': () => this.leaderboardController.close(),
            'open-profile-btn': () => this.profileController.open(),
            'close-profile-btn': () => this.profileController.close(),
            'open-factions-btn': () => this.factionsController.open(),
            'close-factions-btn': () => this.factionsController.close(),
            'open-loadout-btn': () => this.loadoutController.open(),
            'close-loadout-btn': () => this.loadoutController.close(),
            'open-deployment-btn': () => toggleModal('deployment-modal', true),
            'close-deployment-btn': () => toggleModal('deployment-modal', false),
            'restart-btn': () => this.handleRestart()
        }, this);

        this.codexController.init();

        // Load pilot data
        this.loadPilotProfile();

        // Chat toggle and focus handling
        const chatToggleBtn = document.getElementById('chat-toggle-btn');
        if (chatToggleBtn) {
            chatToggleBtn.addEventListener('click', () => this.handleChatToggle());
        }

        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.addEventListener('focus', () => { 
                if (this.game.inputManager) this.game.inputManager.setChatFocus(true); 
            });
            chatInput.addEventListener('blur', () => { 
                if (this.game.inputManager) this.game.inputManager.setChatFocus(false); 
            });
        }
        
        // Start Audio on Interaction (desktop/mobile)
        const startAudio = async () => {
             try {
                 await initAudio();
             } catch (e) {
                 console.warn('startAudio/initAudio error:', e);
             }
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
            console.log('Touch device detected, enabling touch controls');
            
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
                console.log('Desktop detected, auto-enabling mouse controls');
                store.dispatch({ type: actions.TOGGLE_MOUSE });
            }
        }

        // Store Subscription
        this.unsubscribe = store.subscribe((state) => this.render(state));
        // render once with current state so HUD and toggles start in sync
        this.render(store.getState());
        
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
        if (loadoutEl && state.status === 'playing') {
            loadoutEl.style.display = 'block';

            const equipped = state.equipped || {};
            const lines = [];
            const order = ['hull', 'core', 'engine', 'shields', 'tactical', 'cockpit', 'ammo', 'sub1', 'sub2'];
            for (const slotId of order) {
                const entry = equipped[slotId];
                if (!entry || !entry.item_data) continue;
                lines.push(`• ${entry.item_data?.name || 'System'}`);
            }

            if (lines.length === 0) {
                loadoutEl.innerHTML = `<div style="margin-bottom:4px; font-weight:bold;">ACTIVE SYSTEMS</div><div style="opacity:0.6;">• None equipped</div>`;
            } else {
                loadoutEl.innerHTML = `<div style="margin-bottom:4px; font-weight:bold;">ACTIVE SYSTEMS</div>${lines.join('<br>')}`;
            }
        } else if (loadoutEl) {
            loadoutEl.style.display = 'none';
        }
        
        // Settings toggles reflect store state immediately
        // We only have a single element per setting, so update text once.
        const gyroBtn = document.getElementById('gyro-toggle');
        if (gyroBtn) {
            const text = state.gyroEnabled ? 'ON' : 'OFF';
            gyroBtn.innerText = text;
            gyroBtn.classList.toggle('active', state.gyroEnabled);
        }

        const touchBtn = document.getElementById('touch-toggle');
        if (touchBtn) {
            const text = state.touchControls ? 'ON' : 'OFF';
            touchBtn.innerText = text;
            touchBtn.classList.toggle('active', state.touchControls);
        }

        const mouseBtn = document.getElementById('mouse-toggle');
        if (mouseBtn) {
            const text = state.mouseControls ? 'ON' : 'OFF';
            mouseBtn.innerText = text;
            mouseBtn.classList.toggle('active', state.mouseControls);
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

    handleRestart() {
        const gameOverEl = document.getElementById('game-over');
        if (gameOverEl) {
            gameOverEl.style.display = 'none';
            gameOverEl.classList.remove('visible');
        }
        this.game.showHangar();
    }

    handleChatToggle() {
        const chat = document.getElementById('chat-container');
        if (chat) {
            const isHidden = chat.style.display === 'none';
            chat.style.display = isHidden ? 'flex' : 'none';
        }
    }
}