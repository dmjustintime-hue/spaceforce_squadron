import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { store, actions } from '../../store.js';
import { db } from '../../database.js';
import { createFlipCard } from '../ui-utils.js';
import { BaseModalController } from '../base-modal-controller.js';
import { createOptimizedImage } from '../../image-utils.js';
import { TECH_CATEGORIES } from '../../data/items.js';
import { matchesMarketFilter } from '../../data/market-filters.js';
import { toastSafe } from '../../helpers/quick-wins.js';
import { loadShipModel } from '../../utils/ship-model-loader.js';
import { parseEffectPercent } from '../../utils/effect-utils.js';

/**
 * DesignerController - High-end starship configuration module.
 * Manages 3D previews, multi-page flipping navigation, and modular equipment.
 */
export class DesignerController extends BaseModalController {
    constructor() {
        super('loadout-modal');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.shipMesh = null;
        this.moduleVisuals = null;
        this.loader = new GLTFLoader();
        this.currentSlot = null;
        this.tempEquipped = {};
        this.currentPage = 'dashboard';
        this.overrideActive = false;
        this.currentCategoryFilter = 'all';
    }

    async load() {
        this.tempEquipped = { ...store.getState().equipped };
        this.mountPages();
        this.initPreview();
        this.setupNavigation();
        this.setupOverrideToggle();
        this.setupPageButtons();
        
        // Populate static page content if needed
        this.renderSlots();
        this.updatePreviewStats();
        this.updateBalance();

        // Initial page state
        this.switchPage('dashboard');
    }

    close() {
        // Call parent close to handle modal toggle
        super.close();
        // Custom cleanup for designer-specific resources
        if (this.renderer) {
            this.renderer.dispose();
            const container = document.getElementById('ship-preview-container');
            if (container) container.innerHTML = '';
            this.renderer = null;
        }
    }

    mountPages() {
        const host = document.getElementById('designer-pages-host');
        if (!host) return;

        const pageIds = ['dashboard', 'slots', 'inventory', 'market', 'config'];
        pageIds.forEach(pid => {
            const pageEl = document.getElementById(`designer-page-${pid}`);
            if (!pageEl) return;
            if (pageEl.parentElement !== host) host.appendChild(pageEl);
        });
    }

    setupPageButtons() {
        const backInv = document.getElementById('back-to-slots-from-inv');
        if (backInv) backInv.onclick = () => this.switchPage('slots');

        const backMarket = document.getElementById('back-to-slots-from-market');
        if (backMarket) backMarket.onclick = () => this.switchPage('slots');

        const revertBtn = document.getElementById('revert-designer-btn');
        if (revertBtn) revertBtn.onclick = async () => {
            this.tempEquipped = { ...store.getState().equipped };
            this.currentSlot = null;
            const hint = document.getElementById('active-slot-hint');
            if (hint) hint.innerText = 'SLOT: DASHBOARD';
            this.renderSlots();
            await this.updateShipPreview();
            this.updatePreviewStats();
            this.switchPage('dashboard');
        };
    }

    initPreview() {
        const container = document.getElementById('ship-preview-container');
        if (!container || this.renderer) return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 1000);
        this.camera.position.set(12, 6, 12);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(this.renderer.domElement);

        const amb = new THREE.AmbientLight(0xffffff, 0.8);
        this.scene.add(amb);
        const dir = new THREE.DirectionalLight(0x00ffff, 2.5);
        dir.position.set(5, 15, 5);
        this.scene.add(dir);

        this.updateShipPreview();

        const animate = () => {
            if (!this.renderer) return;
            requestAnimationFrame(animate);
            if (this.shipMesh) this.shipMesh.rotation.y += 0.005;
            this.renderer.render(this.scene, this.camera);
        };
        animate();
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.designer-nav-item[data-target]');
        navItems.forEach(btn => {
            btn.onclick = () => {
                const target = btn.getAttribute('data-target');
                this.switchPage(target);
            };
        });

        const commitBtn = document.getElementById('commit-loadout-btn');
        if (commitBtn) commitBtn.onclick = async () => {
            store.dispatch({ type: actions.SET_EQUIPPED, payload: this.tempEquipped });
            await db.saveEquipped(this.tempEquipped);
            this.close();
            if (window.game && window.game.player) {
                window.game.player.applyLoadout(Object.values(this.tempEquipped).filter(Boolean));
            }
        };

        const closeBtn = document.getElementById('close-loadout-btn');
        if (closeBtn) closeBtn.onclick = () => this.close();
    }

    switchPage(pageId) {
        const host = document.getElementById('designer-pages-host');
        if (!host) return;

        const pages = ['dashboard', 'slots', 'inventory', 'market', 'config'];
        const navItems = document.querySelectorAll('.designer-nav-item[data-target]');
        
        // Update Nav Active State
        navItems.forEach(btn => {
            if (btn.getAttribute('data-target') === pageId) btn.classList.add('active');
            else btn.classList.remove('active');
        });

        // Dashboard is "empty" overlay, other pages are sliding/flipping in
        pages.forEach(pid => {
            const pageEl = document.getElementById(`designer-page-${pid}`);
            if (!pageEl) return;

            pageEl.classList.remove('active', 'page-left', 'page-right');

            if (pid === pageId) {
                pageEl.classList.add('active');
            } else if (pages.indexOf(pid) < pages.indexOf(pageId)) {
                pageEl.classList.add('page-left');
            } else {
                pageEl.classList.add('page-right');
            }
        });

        this.currentPage = pageId;

        // Page specific loads
        if (pageId === 'inventory') this.renderInventory();
        if (pageId === 'market') this.renderMarket();
        if (pageId === 'config') this.renderDetailedConfig();
    }

    renderSlots() {
        const host = document.getElementById('designer-pages-host');
        // Ensure slots are present
        const slotsPage = document.getElementById('designer-page-slots');
        if (!slotsPage) return;

        const slots = slotsPage.querySelectorAll('.loadout-slot-box');
        slots.forEach(slot => {
            const slotId = slot.getAttribute('data-slot');
            const equippedItem = this.tempEquipped[slotId];
            const content = slot.querySelector('.slot-content');
            const imageEl = slot.querySelector('.slot-image');

            // Remove existing equipped badge
            const oldBadge = slot.querySelector('[data-equipped-badge="true"]');
            if (oldBadge) oldBadge.remove();
            
            if (equippedItem) {
                content.innerText = equippedItem.item_data.name.toUpperCase();
                content.style.color = '#0ff';
                slot.style.borderColor = '#0ff';
                if (imageEl && equippedItem.item_data.imagePath) {
                    imageEl.style.display = 'block';
                    imageEl.style.backgroundImage = `url(${equippedItem.item_data.imagePath})`;
                }

                const badge = document.createElement('div');
                badge.setAttribute('data-equipped-badge', 'true');
                badge.innerText = 'EQUIPPED';
                badge.style.cssText = 'position:absolute; left:10px; top:10px; font-size:8px; letter-spacing:1px; padding:2px 6px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); text-transform:uppercase; font-family:Orbitron;';
                slot.appendChild(badge);
            } else {
                content.innerText = 'EMPTY';
                content.style.color = '#555';
                slot.style.borderColor = '#333';
                if (imageEl) imageEl.style.display = 'none';
            }

            slot.onclick = () => {
                this.currentSlot = slotId;
                const hint = document.getElementById('active-slot-hint');
                if (hint) hint.innerText = `INTEGRATION: ${slotId.toUpperCase()}`;
                this.switchPage('inventory');
            };
        });
    }

    async renderInventory() {
        const list = document.getElementById('designer-inventory-list');
        if (!list) return;

        list.innerHTML = '';
        const inventory = store.getState().inventory || [];
        const filtered = inventory.filter(i => this.isItemValidForSlot(i.item_data, this.currentSlot));

        if (filtered.length === 0) {
            list.innerHTML = `<div style="color:#555; text-align:center; padding:40px; border:1px dashed #333; font-size:10px;">NO COMPATIBLE ${this.currentSlot?.toUpperCase()} MODULES IN STORAGE.</div>`;
        }

        // Helper to render upgrade badge
        const makeUpgradeBadge = (level = 0) => {
            return `<div style="position:absolute; top:8px; right:8px; background:rgba(0,0,0,0.6); padding:4px 6px; border-radius:4px; font-size:10px; color:#ffdd57; box-shadow:0 0 6px rgba(255,221,87,0.12);">LV ${level}</div>`;
        };

        for (const item of filtered) {
            const level = item.upgrade_level || 0;
            // Wrap flip card in container to overlay upgrade badge & actions
            const wrapper = document.createElement('div');
            wrapper.style.position = 'relative';
            wrapper.style.marginBottom = '15px';

            const isEquipped = !!Object.values(this.tempEquipped || {}).find(e => e?.id && item?.id && e.id === item.id);

            const card = createFlipCard(item.item_data, {
                actionText: 'INSTALL',
                imageUtil: createOptimizedImage,
                onAction: () => {
                    this.tempEquipped[this.currentSlot] = item;
                    this.renderSlots();
                    this.updateShipPreview();
                    this.updatePreviewStats();
                    this.switchPage('slots');
                    
                    // Flash schematic
                    const schematic = document.getElementById('component-schematic-view');
                    const schematicImg = document.getElementById('schematic-image');
                    const schematicLabel = document.getElementById('schematic-label');
                    if (item.item_data.imagePath) {
                        schematic.style.display = 'flex';
                        schematicImg.style.backgroundImage = `url(${item.item_data.imagePath})`;
                        schematicLabel.innerText = item.item_data.name.toUpperCase();
                    }
                }
            });
            card.style.height = '240px';
            card.style.pointerEvents = 'auto';
            wrapper.appendChild(card);

            if (isEquipped) {
                const eq = document.createElement('div');
                eq.innerText = 'EQUIPPED';
                eq.style.cssText = 'position:absolute; left:10px; top:10px; font-size:9px; padding:3px 8px; border-radius:3px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;';
                eq.style.pointerEvents = 'none';
                wrapper.appendChild(eq);
            }

            // Upgrade badge
            const badge = document.createElement('div');
            badge.innerHTML = makeUpgradeBadge(level);
            badge.style.pointerEvents = 'none';
            wrapper.appendChild(badge);

            // Upgrade controls container
            const controls = document.createElement('div');
            controls.style.display = 'flex';
            controls.style.gap = '8px';
            controls.style.marginTop = '8px';
            controls.style.justifyContent = 'flex-end';

            const upgradeBtn = document.createElement('button');
            upgradeBtn.className = 'toggle-btn';
            upgradeBtn.style.padding = '6px 10px';
            upgradeBtn.style.fontSize = '10px';
            upgradeBtn.innerText = 'UPGRADE';
            upgradeBtn.onclick = async (e) => {
                e.stopPropagation();
                try {
                    // increment local optimistic level
                    const newLevel = (item.upgrade_level || 0) + 1;
                    // Persist upgrade to DB inventory record if present
                    if (item.id) {
                        // Patch record with upgrade_level
                        await db.socket.collection('inventory').update(item.id, { ...item, upgrade_level: newLevel });
                        // Refresh DB-backed inventory
                        await this.refreshData();
                        // Rerender inventory to reflect changes
                        await this.renderInventory();
                        this.updatePreviewStats();
                        alert(`Upgraded ${item.item_data.name} to LV ${newLevel}`);
                    } else {
                        // Fallback: modify temp object only
                        item.upgrade_level = newLevel;
                        badge.innerHTML = makeUpgradeBadge(newLevel);
                        this.updatePreviewStats();
                    }
                } catch (err) {
                    console.error('Upgrade failed', err);
                    alert('Upgrade failed: ' + (err.message || 'unknown'));
                }
            };

            const inspectBtn = document.createElement('button');
            inspectBtn.className = 'toggle-btn';
            inspectBtn.style.padding = '6px 10px';
            inspectBtn.style.fontSize = '10px';
            inspectBtn.innerText = 'INSPECT';
            inspectBtn.onclick = (e) => {
                e.stopPropagation();
                // Show details modal / quick spec overlay
                const info = `${item.item_data.name}\nCategory: ${item.item_data.category}\nEffect: ${item.item_data.effect}\nUpgrade Level: ${item.upgrade_level || 0}`;
                toastSafe(info, 'info', { durationMs: 5000 });
            };

            controls.appendChild(inspectBtn);
            controls.appendChild(upgradeBtn);

            const controlWrap = document.createElement('div');
            controlWrap.style.display = 'flex';
            controlWrap.style.justifyContent = 'flex-end';
            controlWrap.style.marginTop = '8px';
            controlWrap.appendChild(controls);

            wrapper.appendChild(controlWrap);

            list.appendChild(wrapper);
        }
    }

    async renderMarket() {
        const list = document.getElementById('designer-market-list');
        if (!list) return;

        list.innerHTML = '<div style="color:#0ff; padding:20px; font-size:10px;">SCANNING DEPOT FREQUENCIES...</div>';
        
        const listings = await db.getMarketListings();
        list.innerHTML = '';

        // Helper to place upgrade badge for items purchased
        const makeUpgradeBadge = (level = 0) => {
            return `<div style="position:absolute; top:8px; right:8px; background:rgba(0,0,0,0.6); padding:4px 6px; border-radius:4px; font-size:10px; color:#ffdd57; box-shadow:0 0 6px rgba(255,221,87,0.12);">LV ${level}</div>`;
        };

        if (this.currentCategoryFilter === 'all') {
            TECH_CATEGORIES.forEach(cat => {
                const card = createFlipCard(cat, {
                    actionText: 'ACCESS WING',
                    onAction: () => {
                        this.currentCategoryFilter = cat.id;
                        this.renderMarket();
                    }
                });
                card.style.height = '200px';
                card.style.marginBottom = '15px';
                list.appendChild(card);
            });
        } else {
            const backBtn = document.createElement('button');
            backBtn.className = 'toggle-btn';
            backBtn.style.width = '100%';
            backBtn.style.marginBottom = '15px';
            backBtn.innerText = '← BACK TO WINGS';
            backBtn.onclick = () => {
                this.currentCategoryFilter = 'all';
                this.renderMarket();
            };
            list.appendChild(backBtn);

            const filtered = listings.filter(l => matchesMarketFilter(l, this.currentCategoryFilter));
            filtered.forEach(l => {
                // Container wrapper for badge & controls
                const wrapper = document.createElement('div');
                wrapper.style.position = 'relative';
                wrapper.style.marginBottom = '15px';

                const card = createFlipCard(l.item_data, {
                    price: l.price,
                    actionText: `ACQUIRE (${l.price})`,
                    onAction: async () => {
                        try {
                            const success = await db.purchaseListing(l.id);
                            if (success) {
                                await this.refreshData();

                                // QoL: buy + install when a slot is selected and the item fits it
                                if (this.currentSlot && this.isItemValidForSlot(l.item_data, this.currentSlot)) {
                                    const inv = store.getState().inventory || [];
                                    const acquired = inv.find(i => i.item_data?.id === l.item_data?.id) || { item_data: l.item_data };
                                    this.tempEquipped[this.currentSlot] = acquired;
                                    this.renderSlots();
                                    this.updateShipPreview();
                                    this.updatePreviewStats();
                                    toastSafe(`Acquired + installed ${l.item_data?.name || 'item'}`, 'success');
                                }

                                this.renderMarket();
                            }
                        } catch (e) { alert(e.message); }
                    }
                });
                card.style.height = '240px';
                wrapper.appendChild(card);

                // If a user buys it, it will appear in inventory with upgrade_level; allow quick preview/inspect and show default LV 0
                const badge = document.createElement('div');
                const fakeLevel = l.upgrade_level || 0;
                badge.innerHTML = makeUpgradeBadge(fakeLevel);
                badge.style.pointerEvents = 'none';
                wrapper.appendChild(badge);

                const isEquipped = !!Object.values(this.tempEquipped || {}).find(e => e?.item_data?.id && l?.item_data?.id && e.item_data.id === l.item_data.id);
                if (isEquipped) {
                    const eq = document.createElement('div');
                    eq.innerText = 'EQUIPPED';
                    eq.style.cssText = 'position:absolute; left:10px; top:10px; font-size:9px; padding:3px 8px; border-radius:3px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;';
                    eq.style.pointerEvents = 'none';
                    wrapper.appendChild(eq);
                }

                // Quick Inspect / Preview buttons under card
                const ctrl = document.createElement('div');
                ctrl.style.display = 'flex';
                ctrl.style.justifyContent = 'flex-end';
                ctrl.style.gap = '8px';
                ctrl.style.marginTop = '8px';

                const inspect = document.createElement('button');
                inspect.className = 'toggle-btn';
                inspect.style.padding = '6px 10px';
                inspect.style.fontSize = '10px';
                inspect.innerText = 'INSPECT';
                inspect.onclick = (e) => {
                    e.stopPropagation();
                    alert(`${l.item_data.name}\n\nEffect: ${l.item_data.effect}\nPrice: ${l.price} UNI`);
                };

                const preview = document.createElement('button');
                preview.className = 'toggle-btn';
                preview.style.padding = '6px 10px';
                preview.style.fontSize = '10px';
                preview.innerText = 'PREVIEW';
                preview.onclick = (e) => {
                    e.stopPropagation();
                    // Temporary preview: set tempEquipped in the selected compatible slot if any
                    toastSafe(`Previewing ${l.item_data.name} in the designer preview.`, 'info');
                    // Attempt to set as previewed hull if compatible with hull slot
                    if (this.isItemValidForSlot(l.item_data, 'hull')) {
                        this.tempEquipped.hull = { item_data: l.item_data };
                        this.updateShipPreview();
                        this.updatePreviewStats();
                    }
                };

                ctrl.appendChild(inspect);
                ctrl.appendChild(preview);

                wrapper.appendChild(ctrl);
                list.appendChild(wrapper);
            });
        }
    }

    renderDetailedConfig() {
        const list = document.getElementById('detailed-analysis-list');
        if (!list) return;
        list.innerHTML = '<p style="color:#888; font-size:10px;">Performing hull integrity sweep...</p>';
        setTimeout(() => { this.updatePreviewStats(); }, 500);
    }

    async refreshData() {
        const account = await db.getAccount();
        const inv = await db.getInventory();
        store.dispatch({ type: actions.SET_CREDITS, payload: account.balance });
        store.dispatch({ type: actions.SET_INVENTORY, payload: inv });
        this.updateBalance();
    }

    updateBalance() {
        const bal = document.getElementById('designer-market-balance');
        if (bal) bal.innerText = store.getState().credits.toLocaleString();
    }

    isItemValidForSlot(itemData, slotId) {
        if (!itemData || !slotId) return false;
        const slot = itemData.slot || '';
        if (slotId === 'hull') return slot === 'Hull';
        if (slotId === 'core') return slot === 'Core System';
        if (slotId === 'ammo') return slot === 'Ammo Type';
        if (slotId === 'engine') return slot === 'Engine System';
        if (slotId === 'shields') return slot === 'Shield Generator';
        if (slotId === 'tactical') return slot === 'Tactical Suite';
        if (slotId === 'cockpit') return slot === 'Avionics';
        if (slotId === 'sub1' || slotId === 'sub2') return slot === 'Subsystem';
        return false;
    }

    async updateShipPreview() {
        if (this.shipMesh) this.scene.remove(this.shipMesh);
        this.shipMesh = new THREE.Group();
        this.scene.add(this.shipMesh);

        const hullItem = this.tempEquipped.hull;
        const hullCfg = hullItem?.item_data?.shipConfig;
        const hullType = hullCfg?.type || 'interceptor';
        
        try {
            // Use intelligent model loading system
            const tintMap = { bomber: 0xff5533, scout: 0x33ddff, interceptor: 0x00ffff };
            const tint = tintMap[hullType] || tintMap.interceptor;

            const { model, modelName } = await loadShipModel(hullType, 'designer', { tint });
            
            console.log(`Designer loaded model: ${modelName} for hull: ${hullType}`);
            
            this.shipMesh.add(model);
            this.addModuleVisuals(tint, hullCfg);
            document.getElementById('preview-ship-name').innerText = `${hullType.toUpperCase()} CLASS (${modelName.toUpperCase()})`;
        } catch (e) {
            console.error("Designer preview failed", e);
            
            // Show fallback procedural ship on error
            try {
                this.createFallbackShip(tint, hullType);
                document.getElementById('preview-ship-name').innerText = `${hullType.toUpperCase()} CLASS (FALLBACK)`;
            } catch (fallbackErr) {
                console.error("Even fallback ship failed:", fallbackErr);
                document.getElementById('preview-ship-name').innerText = 'PREVIEW ERROR';
            }
        }
    }

    addModuleVisuals(tint = 0x00ffff, hullCfg = null) {
        if (this.moduleVisuals) {
            this.shipMesh.remove(this.moduleVisuals);
            this.moduleVisuals = null;
        }

        const g = new THREE.Group();

        const mat = new THREE.MeshBasicMaterial({
            color: tint,
            wireframe: true,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending
        });

        const slotToDefaults = {
            core: { geo: new THREE.OctahedronGeometry(1.0, 0), pos: [0, 0.6, -0.4], rot: [0, 0, 0], scale: [1.0, 1.0, 1.0] },
            engine: { geo: new THREE.CylinderGeometry(0.35, 0.5, 1.6, 12), pos: [0, -0.2, 1.2], rot: [Math.PI / 2, 0, 0], scale: [1.0, 1.0, 1.0] },
            shields: { geo: new THREE.SphereGeometry(1.4, 10, 10), pos: [0, 0.2, 0.0], rot: [0, 0, 0], scale: [1.0, 0.65, 1.1] },
            tactical: { geo: new THREE.BoxGeometry(1.6, 0.4, 0.9), pos: [0, 0.6, 0.7], rot: [0, 0, 0], scale: [1.0, 1.0, 1.0] },
            cockpit: { geo: new THREE.ConeGeometry(0.6, 1.2, 10), pos: [0, 0.75, -1.2], rot: [0, 0, Math.PI], scale: [1.0, 1.0, 1.0] },
            ammo: { geo: new THREE.BoxGeometry(0.8, 0.8, 0.8), pos: [-0.9, -0.2, 0.0], rot: [0, 0, 0], scale: [1.0, 1.0, 1.0] },
            sub1: { geo: new THREE.BoxGeometry(0.6, 0.6, 0.6), pos: [1.0, -0.2, 0.2], rot: [0, 0, 0], scale: [1.0, 1.0, 1.0] },
            sub2: { geo: new THREE.BoxGeometry(0.6, 0.6, 0.6), pos: [1.0, -0.2, -0.4], rot: [0, 0, 0], scale: [1.0, 1.0, 1.0] }
        };

        const attachmentPoints = hullCfg?.attachmentPoints || null;

        Object.entries(slotToDefaults).forEach(([slotId, cfg]) => {
            const equipped = this.tempEquipped?.[slotId];
            if (!equipped) return;

            const mesh = new THREE.Mesh(cfg.geo, mat);

            const ap = attachmentPoints && attachmentPoints[slotId] ? attachmentPoints[slotId] : cfg;
            if (ap.pos) mesh.position.set(ap.pos[0], ap.pos[1], ap.pos[2]);
            if (ap.rot) mesh.rotation.set(ap.rot[0], ap.rot[1], ap.rot[2]);
            if (ap.scale) mesh.scale.set(ap.scale[0], ap.scale[1], ap.scale[2]);
            g.add(mesh);
        });

        this.moduleVisuals = g;
        this.shipMesh.add(g);
    }

    updatePreviewStats() {
        const statsEl = document.getElementById('preview-ship-stats');
        const detailedList = document.getElementById('detailed-analysis-list');
        if (!statsEl) return;

        let spd = 100, shd = 100, dmg = 100, pwr = 40, cpu = 25;
        const hull = this.tempEquipped.hull?.item_data?.shipConfig?.type || 'interceptor';
        if (hull === 'bomber') { spd -= 20; shd += 50; dmg += 20; pwr += 30; cpu += 10; }
        if (hull === 'scout') { spd += 30; shd -= 20; pwr -= 10; cpu += 20; }

        Object.values(this.tempEquipped).forEach(item => {
            if (!item || item.item_data?.slot === 'Hull') return;
            const effect = item.item_data.effect || '';
            const parse = (key) => {
                // parseEffectPercent returns integer percent (e.g. 15)
                return parseEffectPercent(effect || '', key, 15);
            };
            spd += parse('Speed') + parse('Maneuverability');
            shd += parse('Shield') + parse('Armor Integrity');
            dmg += parse('Damage');
            pwr += 5; cpu += 8;
        });

        if (this.overrideActive) {
            dmg *= 1.4; spd *= 1.2; pwr *= 2.5; cpu *= 1.5; shd *= 0.8;
        }

        const renderBar = (label, val, color) => `
            <div style="margin-bottom:8px;">
                <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
                    <span style="opacity:0.6;">${label}</span>
                    <span style="font-weight:bold;">${Math.floor(val)}%</span>
                </div>
                <div style="height:4px; background:rgba(255,255,255,0.1); border-radius:2px; overflow:hidden;">
                    <div style="width:${Math.min(100, val)}%; height:100%; background:${color}; box-shadow:0 0 5px ${color};"></div>
                </div>
            </div>
        `;

        const statHtml = `
            <div>${renderBar('MOBILITY', spd, '#0ff')}${renderBar('SHIELDING', shd, '#3b82f6')}</div>
            <div>${renderBar('FIREPOWER', dmg, '#ef4444')}${renderBar('ENERGY_DRN', pwr, '#fbbf24')}</div>
            <div>${renderBar('COMPUTING', cpu, '#a855f7')}<div style="color:#0ff; font-size:9px; margin-top:10px; border-top:1px solid rgba(0,255,255,0.2); padding-top:4px;">STATUS: <span style="color:#4ade80;">OPTIMAL</span></div></div>
        `;
        statsEl.innerHTML = statHtml;
        if (detailedList) detailedList.innerHTML = statHtml;
    }

    setupOverrideToggle() {
        const btn = document.getElementById('modular-override-toggle');
        if (!btn) return;
        btn.onclick = () => {
            this.overrideActive = !this.overrideActive;
            btn.innerText = this.overrideActive ? 'ACTIVE' : 'OFFLINE';
            btn.classList.toggle('active', this.overrideActive);
            btn.style.background = this.overrideActive ? 'rgba(255,0,255,0.2)' : 'rgba(255,0,255,0.05)';
            this.updatePreviewStats();
            if (this.shipMesh) {
                const tint = this.overrideActive ? 0xff00ff : 0x00ffff;
                this.shipMesh.traverse(c => {
                    if (c.isMesh && c.material) {
                        c.material.emissive.set(tint);
                        c.material.emissiveIntensity = this.overrideActive ? 1.5 : 0.5;
                    }
                });
            }
        };
    }

    createFallbackShip(tint = 0x00ffff, hullType = 'interceptor') {
        // Clear existing ship mesh
        if (this.shipMesh) {
            while (this.shipMesh.children.length > 0) {
                this.shipMesh.remove(this.shipMesh.children[0]);
            }
        }

        // Create simple procedural ship based on type
        const geometry = hullType === 'bomber' ? 
            new THREE.BoxGeometry(3, 1, 4) :
            hullType === 'scout' ? 
            new THREE.ConeGeometry(1, 3, 8) :
            new THREE.CylinderGeometry(0.5, 1.5, 3, 8);

        const material = new THREE.MeshPhysicalMaterial({
            color: 0x444466,
            emissive: new THREE.Color(tint),
            emissiveIntensity: 0.3,
            metalness: 0.8,
            roughness: 0.2
        });

        const ship = new THREE.Mesh(geometry, material);
        ship.rotation.y = Math.PI;
        this.shipMesh.add(ship);

        // Add simple module visuals
        this.addModuleVisuals(tint);
    }
}