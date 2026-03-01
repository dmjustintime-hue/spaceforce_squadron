import * as THREE from 'three';
import { store, actions } from './store.js';
import { UGCFilter } from './compliance/ugc-filter.js';
import { renderPresenceEntry } from './ui/ui-utils.js';

export class MultiplayerManager {
    constructor() {
        this.room = new WebsimSocket();
        this.records = [];
        this.messages = [];
        this.currentUser = null;
        this.aiBusy = false;

        // PvP / co-op presence
        this.scene = null;
        this.remoteShips = {}; // clientId -> THREE.Group
    }

    /**
     * Attach the main Three.js scene so we can render other pilots.
     */
    setScene(scene) {
        this.scene = scene;
    }

    async init() {
        await this.room.initialize();
        this.currentUser = await window.websim.getCurrentUser();

        // Attach message handler for custom events (mission join, chat, etc.)
        try {
            this.room.onmessage = (event) => {
                const data = event.data || {};
                switch (data.type) {
                    case 'mission:join':
                        // Optionally show a transient system chat message
                        this.room.collection('chat').create({
                            content: `[SYSTEM] ${data.username} joined mission ${data.levelId}`,
                            type: 'system'
                        }).catch(() => {});
                        break;
                    default:
                        break;
                }
            };
        } catch (e) {
            console.warn('Failed to attach room onmessage handler', e);
        }
        
        // Subscribe to Scores
        this.room.collection('scores').subscribe((records) => {
            // Sort by score desc
            this.records = records.sort((a, b) => b.score - a.score).slice(0, 10);
            this.updateLeaderboardUI();
        });

        // Subscribe to Chat
        this.room.collection('chat').subscribe((msgs) => {
            // Sort by created_at asc (oldest first) so we can append
            this.messages = msgs.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
            // Keep only last 50
            if (this.messages.length > 50) {
                this.messages = this.messages.slice(-50);
            }
            this.updateChatUI();
        });

        // Presence: keep track of other pilots for PvP-style play
        this.room.subscribePresence((presence) => {
            this.syncRemotePilots(presence);
        });
        
        // Handle incoming damage requests
        this.room.subscribePresenceUpdateRequests((req, fromId) => {
            if (req.type === 'damage') {
                store.dispatch({ type: actions.TAKE_DAMAGE, payload: req.amount });
                // Optional visual feedback
                console.log(`Hit by ${fromId}`);
            }
        });

        this.initChatInput();
    }

    /**
     * Called each frame by the Game loop to broadcast our current ship state.
     * @param {THREE.Vector3} position 
     * @param {boolean} alive 
     */
    inflictDamage(targetId, amount) {
        if (!this.room) return;
        this.room.requestPresenceUpdate(targetId, {
            type: 'damage',
            amount: amount,
            attackerId: this.room.clientId
        });
    }

    updatePlayerPresence(position, alive = true) {
        if (!this.room) return;

        // Only broadcast during gameplay/menu, not when completely offline
        const state = store.getState();
        const status = state.status;

        this.room.updatePresence({
            x: position.x,
            y: position.y,
            alive: alive,
            status,
            levelId: window.game?.world?.levelId || 1
        });
    }

    /**
     * Create or update remote pilot meshes based on presence map.
     */
    syncRemotePilots(presence) {
        if (!this.scene) return;

        const myId = this.room.clientId;
        const myLevelId = window.game?.world?.levelId || 1;
        const seenIds = new Set();

        Object.entries(presence).forEach(([clientId, data]) => {
            if (clientId === myId) return; // skip self

            // Only show pilots in the same sector
            if (data.levelId !== myLevelId) return;

            seenIds.add(clientId);

            // Ensure mesh exists
            if (!this.remoteShips[clientId]) {
                const color = 0xff8800; // distinct from player cyan
                const ship = this.createRemoteShipMesh(color);
                this.scene.add(ship);
                this.remoteShips[clientId] = ship;
            }

            const ship = this.remoteShips[clientId];
            if (!ship) return;

            // Update position & basic visibility
            const x = typeof data.x === 'number' ? data.x : 0;
            const y = typeof data.y === 'number' ? data.y : 0;

            ship.position.set(x, y, 0);
            ship.visible = data.status === 'playing' || data.status === 'menu';
        });

        // Remove ships for peers that are no longer in presence
        Object.keys(this.remoteShips).forEach((id) => {
            if (!seenIds.has(id)) {
                const ship = this.remoteShips[id];
                if (ship && this.scene) {
                    this.scene.remove(ship);
                }
                delete this.remoteShips[id];
            }
        });

        // Update HUD presence UI from peers map when presence changes
        this.updatePresenceUI();
    }

    updatePresenceUI() {
        try {
            const container = document.getElementById('player-presence');
            if (!container || !this.room) return;
            container.innerHTML = '';

            // room.peers is kept up-to-date by the runtime; fallback to presence keys
            const peersSource = this.room.peers || {};
            const entries = Object.entries(peersSource);

            if (entries.length === 0) {
                // Fallback to presence map (less metadata)
                const presenceKeys = Object.keys(this.room.presence || {}).filter(id => id !== this.room.clientId);
                presenceKeys.forEach(id => {
                    const stubMeta = { id };
                    const node = renderPresenceEntry(stubMeta, { size: 22, nameFallback: id.substring(0,6) });
                    container.appendChild(node);
                });
                return;
            }

            entries.forEach(([clientId, meta]) => {
                if (clientId === this.room.clientId) return;
                // Use shared renderer to ensure consistent avatar/name layout across UI
                const node = renderPresenceEntry({ ...meta, id: clientId }, { size: 22, nameFallback: clientId.substring(0,6) });
                container.appendChild(node);
            });
        } catch (e) {
            console.warn('Presence UI update failed', e);
        }
    }

    /**
     * Simple remote ship visual – lighter-weight variant of the player craft.
     */
    createRemoteShipMesh(color) {
        const group = new THREE.Group();

        // Ship Body
        const bodyGeo = new THREE.ConeGeometry(0.9, 3.5, 8);
        const bodyMat = new THREE.MeshStandardMaterial({ 
            color: color, 
            roughness: 0.4,
            metalness: 0.7,
            emissive: color,
            emissiveIntensity: 0.3
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.rotation.x = -Math.PI / 2;
        
        const wire = new THREE.Mesh(bodyGeo.clone(), new THREE.MeshBasicMaterial({ color: color, wireframe: true, transparent: true, opacity: 0.6 }));
        body.add(wire);
        
        group.add(body);

        // Wings
        const wingGeo = new THREE.BoxGeometry(2.2, 0.1, 0.6);
        const wingMat = new THREE.MeshStandardMaterial({ 
            color: 0xffbb77,
            metalness: 0.6,
            roughness: 0.4
        });
        const wing = new THREE.Mesh(wingGeo, wingMat);
        wing.position.set(0, 0, 0.5);
        group.add(wing);

        // Engine glow
        const engineGeo = new THREE.CylinderGeometry(0.25, 0.1, 0.8, 6);
        const engineMat = new THREE.MeshBasicMaterial({ color: 0xff5500 });
        const engine = new THREE.Mesh(engineGeo, engineMat);
        engine.rotation.x = -Math.PI / 2;
        engine.position.set(0, 0, 1.4);
        group.add(engine);

        // Slightly behind main player spawn depth
        group.position.set(0, 0, 0);

        return group;
    }

    async submitScore(score) {
        if (!this.currentUser) return;
        try {
            await this.room.collection('scores').create({
                score: Math.floor(score)
            });
        } catch (e) {
            console.error("Score submit failed", e);
        }
    }

    updateLeaderboardUI() {
        const list = document.getElementById('lb-list');
        if (!list) return;
        
        list.innerHTML = '';
        this.records.forEach(rec => {
            const div = document.createElement('div');
            div.className = 'lb-entry';
            if (this.currentUser && rec.username === this.currentUser.username) {
                div.classList.add('me');
            }
            div.innerHTML = `<span>${rec.username}</span><span>${rec.score}</span>`;
            list.appendChild(div);
        });
        
        const lb = document.getElementById('leaderboard');
        if (lb) {
            const isOpen = lb.dataset.open === 'true';
            lb.style.display = isOpen ? 'block' : 'none';
        }
    }

    updateChatUI() {
        const container = document.getElementById('chat-messages');
        if (!container) return;

        container.innerHTML = '';
        this.messages.forEach(msg => {
            this.appendMessageElement(container, msg.username, msg.content, msg.type);
        });
        
        container.scrollTop = container.scrollHeight;
    }

    appendMessageElement(container, name, text, type) {
        const div = document.createElement('div');
        div.className = `chat-msg ${type || ''}`;
        
        const nameSpan = document.createElement('span');
        nameSpan.className = 'chat-name';
        nameSpan.innerText = name + ':';
        
        const textSpan = document.createElement('span');
        textSpan.className = 'chat-text';
        textSpan.innerText = text;
        
        div.appendChild(nameSpan);
        div.appendChild(textSpan);
        container.appendChild(div);
    }

    initChatInput() {
        const input = document.getElementById('chat-input');
        if (!input) return;

        // Prevent game controls from capturing keys when typing
        input.addEventListener('keydown', (e) => e.stopPropagation());
        input.addEventListener('keyup', (e) => {
            e.stopPropagation();
            if (e.key === 'Enter' && input.value.trim() !== '') {
                this.handleUserMessage(input.value.trim());
                input.value = '';
            }
        });
    }

    /**
     * Content filtering delegated to centralized compliance module.
     */
    filterText(text) {
        return UGCFilter.filter(text);
    }

    async handleUserMessage(text) {
        const safeText = this.filterText(text);
        
        // Send user message
        await this.room.collection('chat').create({
            content: safeText,
            type: 'user'
        });

        // AI Command Check
        if (text.toLowerCase().startsWith('/ai') || text.toLowerCase().includes('@helper')) {
            this.triggerAIResponse(text);
        }
    }

    async triggerAIResponse(userText) {
        if (this.aiBusy) return;
        this.aiBusy = true;

        // Visual indicator locally
        const container = document.getElementById('chat-messages');
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'chat-msg system';
        loadingDiv.innerHTML = '<span class="chat-text">Analying...</span>';
        container.appendChild(loadingDiv);
        container.scrollTop = container.scrollHeight;

        try {
            // Build history from recent chat
            const history = this.messages.slice(-5).map(m => ({
                role: m.username === 'AI_Helper' ? 'assistant' : 'user',
                content: `${m.username}: ${m.content}`
            }));

            // Add current context
            const systemPrompt = `You are a tactical flight computer for the Poly Infinite Shooter game. 
            The player is asking for help or chatting. Be brief, sci-fi, and helpful. 
            Current Score: ${document.getElementById('score').innerText}.
            If they ask about game features: You can tilt your device, use touch joysticks, or WASD/Arrows.`;

            const completion = await window.websim.chat.completions.create({
                messages: [
                    { role: "system", content: systemPrompt },
                    ...history,
                    { role: "user", content: userText }
                ]
            });

            const aiText = completion.content;
            
            // Remove loading
            container.removeChild(loadingDiv);

            await this.room.collection('chat').create({
                content: `[AI] ${aiText}`,
                type: 'system'
            });

        } catch (e) {
            console.error("AI Error", e);
            if(loadingDiv.parentNode) container.removeChild(loadingDiv);
        } finally {
            this.aiBusy = false;
        }
    }
}