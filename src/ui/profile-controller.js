import { db } from '../database.js';
import { getRankForStats } from '../ranks.js';
import { toggleModal } from './ui-utils.js';

export class ProfileController {
    async open() {
        toggleModal('profile-modal', true);
        await this.loadProfileStats();
    }

    close() {
        const modal = document.getElementById('profile-modal');
        if (modal) modal.style.display = 'none';
    }

    async loadProfileStats() {
        try {
            const stats = await db.getUserStats();
            const rank = getRankForStats(stats);

            // Update Rank UI in Modal
            const rankTitle = document.getElementById('rank-title');
            if (rankTitle) {
                rankTitle.innerText = rank.title;
                rankTitle.style.color = rank.color;
            }

            const rankPatch = document.getElementById('rank-patch');
            if (rankPatch) {
                rankPatch.innerText = rank.patch;
                rankPatch.style.color = rank.color;
                rankPatch.style.textShadow = `0 0 15px ${rank.color}`;
            }

            const rankMedals = document.getElementById('rank-medals');
            if (rankMedals) {
                rankMedals.innerHTML = '';
                if (rank.medals === 0) {
                    rankMedals.innerHTML = '<span style="color:#444; font-size:10px;">NO MEDALS AWARDED</span>';
                } else {
                    // Create simulated ribbon rack
                    const rack = document.createElement('div');
                    rack.style.cssText = 'display:grid; grid-template-columns: repeat(4, 1fr); gap:4px; max-width:160px;';
                    for(let i=0; i<rank.medals; i++) {
                        const ribbon = document.createElement('div');
                        const hue = (i * 70) % 360;
                        ribbon.style.cssText = `
                            height:12px; 
                            background: linear-gradient(90deg, hsl(${hue},70%,50%) 0%, hsl(${hue},70%,80%) 50%, hsl(${hue},70%,50%) 100%);
                            border:1px solid #000;
                            box-shadow: inset 0 0 2px rgba(255,255,255,0.3);
                        `;
                        rack.appendChild(ribbon);
                    }
                    rankMedals.appendChild(rack);
                }
            }

            const rankPins = document.getElementById('rank-pins');
            if (rankPins) {
                rankPins.innerHTML = '';
                if (rank.pins === 0) {
                    rankPins.innerHTML = '<span style="color:#444; font-size:10px;">NO CAMPAIGN PINS</span>';
                } else {
                    const pinGroup = document.createElement('div');
                    pinGroup.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
                    for(let i=0; i<rank.pins; i++) {
                        const pin = document.createElement('div');
                        pin.style.cssText = `
                            width:10px; height:10px; border-radius:50%;
                            background: radial-gradient(circle at 30% 30%, #fff 0%, #ffd700 50%, #b8860b 100%);
                            box-shadow: 0 1px 2px rgba(0,0,0,0.5);
                        `;
                        pinGroup.appendChild(pin);
                    }
                    rankPins.appendChild(pinGroup);
                }
            }
            
            const totalGamesEl = document.getElementById('stat-total-games');
            if (totalGamesEl) totalGamesEl.innerText = stats.totalGames || 0;
            
            const highScoreEl = document.getElementById('stat-high-score');
            if (highScoreEl) highScoreEl.innerText = (stats.highScore || 0).toLocaleString();
            
            const totalKillsEl = document.getElementById('stat-total-kills');
            if (totalKillsEl) totalKillsEl.innerText = stats.totalKills || 0;
            
            const totalScoreEl = document.getElementById('stat-total-score');
            if (totalScoreEl) totalScoreEl.innerText = (stats.totalScore || 0).toLocaleString();

            const account = await db.getAccount();
            const creditsModal = document.getElementById('pilot-credits-modal');
            if (creditsModal) creditsModal.innerText = account.balance.toLocaleString();
            
            const inventory = await db.getInventory();
            const invList = document.getElementById('pilot-inventory-list');
            if (invList) {
                invList.innerHTML = '';
                if (inventory.length === 0) {
                    invList.innerHTML = '<div style="color:#555; font-style:italic;">No upgrades installed. Visit the Market.</div>';
                } else {
                    inventory.forEach(item => {
                        const div = document.createElement('div');
                        div.style.cssText = `
                            background: rgba(0,0,0,0.3);
                            border: 1px solid rgba(6,249,249,0.2);
                            border-radius: 4px;
                            padding: 8px;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        `;
                        div.innerHTML = `
                            <div style="font-size:20px;">${item.item_data?.icon || '📦'}</div>
                            <div style="overflow:hidden;">
                                <div style="color:#fff; font-size:12px; font-weight:bold; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.item_data?.name || 'System'}</div>
                                <div style="color:#888; font-size:10px;">${item.item_data?.category || 'Upgrade'}</div>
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