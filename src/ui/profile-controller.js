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
                        div.innerHTML = `
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="font-size:20px;">${item.item_data?.icon || '📦'}</div>
                                <div style="overflow:hidden;">
                                    <div class="text-primary" style="font-size:12px; font-weight:bold; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.item_data?.name || 'System'}</div>
                                    <div class="text-muted" style="font-size:10px;">${item.item_data?.category || 'Upgrade'}</div>
                                </div>
                            </div>
                        `;
                        invList.appendChild(div);
                    });
                }
            }

        } catch (e) {
            console.error('Failed to load profile stats:', e);
        }
    }
}