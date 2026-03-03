import { db } from '../database.js';
import { getRankForStats } from '../ranks.js';
import { BaseModalController } from './base-modal-controller.js';
import { RankRenderer } from './rank-renderer.js';
import { updateElement, updateStats } from './dom-updater.js';

export class ProfileController extends BaseModalController {
    constructor() {
        super('profile-modal');
    }

    async load() {
        await this.loadProfileStats();
    }

    async loadProfileStats() {
        try {
            const stats = await db.getUserStats();
            const rank = getRankForStats(stats);

            // Update rank display using RankRenderer utility
            RankRenderer.updateTitle(document.getElementById('rank-title'), rank);
            RankRenderer.updatePatch(document.getElementById('rank-patch'), rank);
            RankRenderer.updateMedals(document.getElementById('rank-medals'), rank);
            RankRenderer.updatePins(document.getElementById('rank-pins'), rank);

            // Update stats using DOMUpdater utility
            updateStats({
                'stat-total-games': stats.totalGames || 0,
                'stat-high-score': stats.highScore || 0,
                'stat-total-kills': stats.totalKills || 0,
                'stat-total-score': stats.totalScore || 0
            }, { format: 'number' });

            const account = await db.getAccount();
            updateElement('pilot-credits-modal', account.balance, { format: (val) => val.toLocaleString() });

            const equipped = await db.getEquipped();
            const equippedIds = new Set(
                Object.values(equipped || {})
                    .filter(Boolean)
                    .map(e => e?.id)
                    .filter(Boolean)
            );
            
            const inventory = await db.getInventory();
            const invList = document.getElementById('pilot-inventory-list');
            if (invList) {
                invList.innerHTML = '';
                if (inventory.length === 0) {
                    invList.innerHTML = '<div style="color:#555; font-style:italic;">No upgrades installed. Visit the Market.</div>';
                } else {
                    inventory.forEach(item => {
                        const div = document.createElement('div');
                        div.classList.add('card-base', 'card-hover');
                        div.style.position = 'relative';
                        div.innerHTML = `
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="font-size:20px;">${item.item_data?.icon || '📦'}</div>
                                <div style="overflow:hidden;">
                                    <div class="text-primary" style="font-size:12px; font-weight:bold; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.item_data?.name || 'System'}</div>
                                    <div class="text-muted" style="font-size:10px;">${item.item_data?.category || 'Upgrade'}</div>
                                </div>
                            </div>
                        `;

                        if (item?.id && equippedIds.has(item.id)) {
                            const badge = document.createElement('div');
                            badge.innerText = 'EQUIPPED';
                            badge.style.cssText = 'position:absolute; right:10px; top:10px; font-size:9px; padding:2px 6px; border-radius:3px; border:1px solid rgba(6,249,249,0.35); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;';
                            badge.style.pointerEvents = 'none';
                            div.appendChild(badge);
                        }
                        invList.appendChild(div);
                    });
                }
            }

        } catch (e) {
            console.error('Failed to load profile stats:', e);
        }
    }
}