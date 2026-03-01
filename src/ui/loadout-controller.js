import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { store, actions } from '../store.js';
import { db } from '../database.js';
import { toggleModal, setupTabs, createFlipCard } from './ui/ui-utils.js';
import { createOptimizedImage } from '../image-utils.js';
import { TECH_CATEGORIES } from '../data/items.js';
import { matchesMarketFilter } from '../data/market-filters.js';
import { toastSafe } from '../helpers/quick-wins.js';
import { loadAndPrepare } from '../utils/ship-model-loader.js';
import { parseEffectPercent } from '../utils/effect-utils.js';

export class LoadoutController {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.shipMesh = null;
        this.loader = new GLTFLoader();
        this.currentSlot = null;
        this.tempEquipped = {};
        this.selectionMode = 'inventory'; // 'inventory' or 'market'
        this.currentCategoryFilter = 'all';
        this.overrideActive = false;
    }

    async open() {
        toggleModal('loadout-modal', true);
        this.tempEquipped = { ...store.getState().equipped };
        this.initPreview();
        this.renderSlots();
        this.renderSelection(null);
        this.updateBalance();
        this.setupTabs();
        this.setupOverrideToggle();
        
        // Auto-show schematic if engine is equipped
        const schematic = document.getElementById('component-schematic-view');
        const schematicImg = document.getElementById('schematic-image');
        const schematicLabel = document.getElementById('schematic-label');
        if (this.tempEquipped.engine && this.tempEquipped.engine.item_data.imagePath) {
            schematic.style.display = 'flex';
            schematicImg.style.backgroundImage = `url(${this.tempEquipped.engine.item_data.imagePath})`;
            schematicLabel.innerText = this.tempEquipped.engine.item_data.name.toUpperCase();
        }

        const resetBtn = document.getElementById('reset-loadout-btn');
        if (resetBtn) resetBtn.onclick = () => {
            this.tempEquipped = { ...store.getState().equipped };
            this.renderSlots();
            this.updateShipPreview();
            this.renderSelection(this.currentSlot);
        };
    }

    updateBalance() {
        const balEl = document.getElementById('loadout-balance');
        if (balEl) balEl.innerText = store.getState().credits.toLocaleString();
    }

    setupTabs() {
        const invTab = document.getElementById('loadout-tab-inventory');
        const mktTab = document.getElementById('loadout-tab-market');
        
        if (invTab && mktTab) {
            invTab.onclick = () => {
                this.selectionMode = 'inventory';
                invTab.classList.add('active');
                mktTab.classList.remove('active');
                this.renderSelection(this.currentSlot);
            };
            mktTab.onclick = () => {
                this.selectionMode = 'market';
                this.currentCategoryFilter = 'all'; // Reset to browse wings
                mktTab.classList.add('active');
                invTab.classList.remove('active');
                this.renderSelection(this.currentSlot);
            };
        }
    }

    setupOverrideToggle() {
        const btn = document.getElementById('modular-override-toggle');
        if (!btn) return;

        btn.onclick = () => {
            this.overrideActive = !this.overrideActive;
            btn.innerText = this.overrideActive ? 'ACTIVE' : 'OFFLINE';
            btn.classList.toggle('active', this.overrideActive);
            btn.style.background = this.overrideActive ? 'rgba(255,0,255,0.2)' : 'rgba(255,0,255,0.05)';
            
            // Visual feedback in readouts
            const pwr = document.getElementById('readout-power');
            const integrity = document.getElementById('readout-integrity');
            const cpu = document.getElementById('readout-cpu');

            if (this.overrideActive) {
                if (pwr) { pwr.innerText = 'VOLATILE'; pwr.style.color = '#f0f'; }
                if (integrity) { integrity.innerText = 'STRESSED'; integrity.style.color = '#fbbf24'; }
                if (cpu) cpu.innerText = '88.4%';
            } else {
                if (pwr) { pwr.innerText = 'STABLE'; pwr.style.color = '#4ade80'; }
                if (integrity) { integrity.innerText = 'NOMINAL'; integrity.style.color = '#4ade80'; }
                if (cpu) cpu.innerText = '14.2%';
            }

            this.updatePreviewStats();
            
            // Visual pulse in 3D scene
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

    close() {
        const modal = document.getElementById('loadout-modal');
        if (modal) modal.style.display = 'none';
        if (this.renderer) {
            this.renderer.dispose();
            const container = document.getElementById('ship-preview-container');
            if (container) container.innerHTML = '';
            this.renderer = null;
        }
    }

    initPreview() {
        const container = document.getElementById('ship-preview-container');
        if (!container || this.renderer) return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
        this.camera.position.set(10, 5, 10);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(this.renderer.domElement);

        const amb = new THREE.AmbientLight(0xffffff, 1.0);
        this.scene.add(amb);
        const dir = new THREE.DirectionalLight(0x00ffff, 2.0);
        dir.position.set(5, 10, 5);
        this.scene.add(dir);

        this.updateShipPreview();

        const animate = () => {
            if (!this.renderer) return;
            requestAnimationFrame(animate);
            if (this.shipMesh) this.shipMesh.rotation.y += 0.01;
            this.renderer.render(this.scene, this.camera);
        };
        animate();
    }

    async updateShipPreview() {
        if (this.shipMesh) this.scene.remove(this.shipMesh);
        this.shipMesh = new THREE.Group();
        this.scene.add(this.shipMesh);

        const hullItem = this.tempEquipped.hull;
        const hullType = hullItem?.item_data?.shipConfig?.type || 'interceptor';
        
        try {
            const tintMap = { bomber: 0xff5533, scout: 0x33ddff, interceptor: 0x00ffff };
            const tint = tintMap[hullType] || tintMap.interceptor;

            // Use shared loader to prepare the ship model and ensure consistent scaling/tinting
            const model = await loadAndPrepare('/s.gltf', { tint, scaleTarget: 5.0 })
                .catch(() => loadAndPrepare('/models/interceptor.glb', { tint, scaleTarget: 5.0 }));

            if (!model) throw new Error('No model returned from loadAndPrepare');

            model.rotation.y = Math.PI;
            this.shipMesh.add(model);

            document.getElementById('preview-ship-name').innerText = `${hullType.toUpperCase()} CLASS`;
            this.updatePreviewStats();
        } catch (e) {
            console.error("Preview failed", e);
        }
    }

    renderSlots() {
        const slots = document.querySelectorAll('.loadout-slot-box');
        slots.forEach(slot => {
            const slotId = slot.getAttribute('data-slot');
            const equippedItem = this.tempEquipped[slotId];
            const content = slot.querySelector('.slot-content');
            const imageEl = slot.querySelector('.slot-image');
            
            if (equippedItem) {
                content.innerText = equippedItem.item_data.name;
                content.style.color = '#0ff';
                slot.style.borderColor = '#0ff';
                if (imageEl && equippedItem.item_data.imagePath) {
                    imageEl.style.display = 'block';
                    imageEl.style.backgroundImage = `url(${equippedItem.item_data.imagePath})`;
                }
            } else {
                const defaults = { 
                    hull: 'INTERCEPTOR', 
                    ammo: 'STANDARD', 
                    engine: 'STANDARD',
                    shields: 'OFFLINE',
                    core: 'NONE',
                    tactical: 'EMPTY',
                    cockpit: 'BASIC'
                };
                content.innerText = defaults[slotId] || 'EMPTY';
                content.style.color = '#555';
                slot.style.borderColor = '#333';
                if (imageEl) imageEl.style.display = 'none';
            }

            slot.onclick = () => {
                slots.forEach(s => s.style.background = 'rgba(0,0,0,0.4)');
                slot.style.background = 'rgba(6,249,249,0.1)';
                this.currentSlot = slotId;
                this.renderSelection(slotId);
                
                // Update schematic view for equipped item in this slot
                const schematic = document.getElementById('component-schematic-view');
                const schematicImg = document.getElementById('schematic-image');
                const schematicLabel = document.getElementById('schematic-label');
                
                if (equippedItem && equippedItem.item_data.imagePath) {
                    schematic.style.display = 'flex';
                    schematicImg.style.backgroundImage = `url(${equippedItem.item_data.imagePath})`;
                    schematicLabel.innerText = equippedItem.item_data.name.toUpperCase();
                } else {
                    schematic.style.display = 'none';
                }
            };
        });
    }

    isItemValidForSlot(itemData, slotId) {
        if (!itemData) return false;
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

    updatePreviewStats() {
        const statsEl = document.getElementById('preview-ship-stats');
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
            // Designer/Loadout expects raw percentage numbers for stat adjustments
            spd += parse('Speed') + parse('Maneuverability');
            shd += parse('Shield') + parse('Armor Integrity');
            dmg += parse('Damage');
            pwr += 5; cpu += 8;
        });

        // Apply Modular Override bonuses/penalties
        if (this.overrideActive) {
            dmg *= 1.4;
            spd *= 1.2;
            pwr *= 2.5;
            cpu *= 1.5;
            shd *= 0.8;
        }

        const renderBar = (label, val, color) => `
            <div style="margin-bottom:8px;">
                <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
                    <span style="opacity:0.6;">${label}</span>
                    <span style="font-weight:bold;">${val}%</span>
                </div>
                <div style="height:4px; background:rgba(255,255,255,0.1); border-radius:2px; overflow:hidden;">
                    <div style="width:${Math.min(100, val)}%; height:100%; background:${color}; box-shadow:0 0 5px ${color};"></div>
                </div>
            </div>
        `;

        statsEl.innerHTML = `
            <div>
                ${renderBar('MOBILITY', spd, '#0ff')}
                ${renderBar('SHIELDING', shd, '#3b82f6')}
            </div>
            <div>
                ${renderBar('FIREPOWER', dmg, '#ef4444')}
                ${renderBar('ENERGY_DRN', pwr, '#fbbf24')}
            </div>
            <div>
                ${renderBar('COMPUTING', cpu, '#a855f7')}
                <div style="color:#0ff; font-size:9px; margin-top:10px; border-top:1px solid rgba(0,255,255,0.2); padding-top:4px;">
                    STABILITY: <span style="color:#4ade80;">OPTIMAL</span>
                </div>
            </div>
        `;
    }

    async renderSelection(slotId) {
        const list = document.getElementById('loadout-selection-list');
        const header = document.getElementById('selection-header');
        if (!list || !header) return;

        if (!slotId) {
            header.style.display = 'none';
            list.innerHTML = '<div style="color:rgba(6,249,249,0.5); text-align:center; margin-top:40px; font-size:12px; border:1px dashed rgba(6,249,249,0.2); padding:30px;">SELECT A SLOT TO MODIFY CONFIGURATION</div>';
            return;
        }

        header.style.display = 'block';
        const state = store.getState();
        let items = [];

        list.innerHTML = '';

        // Category Browsing for Market Mode
        if (this.selectionMode === 'market' && this.currentCategoryFilter === 'all') {
            const catHeader = document.createElement('div');
            catHeader.style.cssText = 'color:#0ff; font-size:9px; margin-bottom:15px; letter-spacing:2px; text-transform:uppercase; border-bottom:1px solid rgba(0,255,255,0.2); padding-bottom:5px;';
            catHeader.innerText = 'Select Tech Wing to Browse Classified Depot:';
            list.appendChild(catHeader);

            const catGrid = document.createElement('div');
            catGrid.style.cssText = 'display:grid; grid-template-columns:1fr 1fr; gap:10px;';
            
            TECH_CATEGORIES.forEach(cat => {
                const card = createFlipCard(cat, {
                    actionText: 'ACCESS WING',
                    actionClass: 'access-cat-btn',
                    onAction: () => {
                        this.currentCategoryFilter = cat.id;
                        this.renderSelection(slotId);
                    }
                });
                card.style.height = '200px';
                catGrid.appendChild(card);
            });
            list.appendChild(catGrid);
            return;
        }

        // Add "Back to Wings" button if filtering by category in Market
        if (this.selectionMode === 'market' && this.currentCategoryFilter !== 'all') {
            const backBtn = document.createElement('div');
            backBtn.style.cssText = 'padding:6px; background:rgba(0,255,255,0.1); border:1px solid #0ff; margin-bottom:12px; cursor:pointer; color:#0ff; font-size:9px; text-align:center; text-transform:uppercase; letter-spacing:1px;';
            backBtn.innerHTML = '← Back to Delta Wings';
            backBtn.onclick = () => {
                this.currentCategoryFilter = 'all';
                this.renderSelection(slotId);
            };
            list.appendChild(backBtn);
        }

        if (this.selectionMode === 'inventory') {
            const inventory = state.inventory || [];
            items = inventory.filter(item => this.isItemValidForSlot(item.item_data, slotId));
        } else {
            const listings = await db.getMarketListings();
            items = listings.filter(l => {
                const validSlot = this.isItemValidForSlot(l.item_data, slotId);
                const matchCat = matchesMarketFilter(l, this.currentCategoryFilter);
                return validSlot && matchCat;
            });
        }

        list.innerHTML = '';
        
        if (items.length === 0) {
            list.innerHTML = `<div style="color:#555; padding:20px; text-align:center; font-size:10px; line-height:1.6;">No ${slotId.toUpperCase()} components found in ${this.selectionMode === 'inventory' ? 'storage' : 'current market circulation'}.</div>`;
        }

        // Add "None" option if in inventory mode
        if (this.selectionMode === 'inventory') {
            const noneOption = document.createElement('div');
            noneOption.style.cssText = 'padding:10px; background:rgba(255,255,255,0.02); border:1px solid #333; margin-bottom:12px; cursor:pointer; color:#555; font-size:10px; text-align:center; text-transform:uppercase; letter-spacing:1px;';
            noneOption.innerText = '× Discard Current Module';
            noneOption.onclick = () => {
                this.tempEquipped[slotId] = null;
                this.renderSlots();
                this.updateShipPreview();
                this.renderSelection(slotId);
            };
            list.appendChild(noneOption);
        }

        items.forEach(itemOrListing => {
            const item = itemOrListing.item_data || itemOrListing;
            const price = itemOrListing.price; 
            
            const card = createFlipCard(item, {
                price: price,
                actionText: price ? 'ACQUIRE' : 'INSTALL',
                actionClass: 'select-item-btn',
                imageUtil: createOptimizedImage,
                onAction: async (targetItem) => {
                    if (price) {
                        try {
                            const success = await db.purchaseListing(itemOrListing.id);
                            if (success) {
                                const account = await db.getAccount();
                                const inv = await db.getInventory();
                                store.dispatch({ type: actions.SET_CREDITS, payload: account.balance });
                                store.dispatch({ type: actions.SET_INVENTORY, payload: inv });
                                this.updateBalance();
                                
                                // Switch back to inventory to show newly bought item
                                this.selectionMode = 'inventory';
                                const invTab = document.getElementById('loadout-tab-inventory');
                                const mktTab = document.getElementById('loadout-tab-market');
                                if (invTab) invTab.classList.add('active');
                                if (mktTab) mktTab.classList.remove('active');
                                
                                const newlyAcquired = inv.find(i => i.item_data.id === item.id);
                                if (newlyAcquired) {
                                    this.tempEquipped[slotId] = newlyAcquired;
                                    this.updateShipPreview();
                                    this.renderSlots();
                                }
                                this.renderSelection(slotId);
                                toastSafe(`Acquired ${item.name}`, 'success');
                            }
                        } catch (err) { toastSafe(`Acquisition failed: ${err.message}`, 'error'); }
                        return;
                    }
                    
                    // Standard Installation
                    this.tempEquipped[slotId] = itemOrListing;
                    this.renderSlots();
                    this.updateShipPreview();
                    
                    // Component Schematic Update
                    const schematic = document.getElementById('component-schematic-view');
                    const schematicImg = document.getElementById('schematic-image');
                    const schematicLabel = document.getElementById('schematic-label');
                    if (item.imagePath) {
                        schematic.style.display = 'flex';
                        schematicImg.style.backgroundImage = `url(${item.imagePath})`;
                        schematicLabel.innerText = item.name.toUpperCase();
                    }
                    
                    // Visual Flash in 3D Preview
                    if (this.shipMesh) {
                        this.shipMesh.traverse(c => {
                            if (c.isMesh && c.material) {
                                const originalIntensity = c.material.emissiveIntensity;
                                c.material.emissiveIntensity = 2.5;
                                setTimeout(() => { if(c.material) c.material.emissiveIntensity = originalIntensity; }, 300);
                            }
                        });
                    }
                }
            });
            
            // Scaled for the designer sidebar (smaller height than codex/market)
            card.style.height = '260px'; 
            card.style.marginBottom = '20px';
            list.appendChild(card);
        });

        const saveBtn = document.getElementById('save-loadout-btn');
        if (saveBtn) {
            saveBtn.onclick = async () => {
                store.dispatch({ type: actions.SET_EQUIPPED, payload: this.tempEquipped });
                // Persist to DB if needed - for now just local session
                await db.saveEquipped(this.tempEquipped);
                this.close();
                if (window.game && window.game.player) {
                    window.game.player.applyLoadout(Object.values(this.tempEquipped).filter(Boolean));
                }
            };
        }
    }
}