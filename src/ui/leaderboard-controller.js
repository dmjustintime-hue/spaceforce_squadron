import { db } from '../database.js';
import { toggleModal } from './ui-utils.js';

export class LeaderboardController {
    async open() {
        toggleModal('leaderboard-modal', true);
        await this.loadGlobalLeaderboard();
    }

    close() {
        const modal = document.getElementById('leaderboard-modal');
        if (modal) modal.style.display = 'none';
    }

    async loadGlobalLeaderboard() {
        const container = document.getElementById('global-leaderboard');
        if (!container) return;
        
        container.innerHTML = '<div style="color:#0ff; text-align:center; padding:40px;">Loading...</div>';
        
        try {
            const scores = await db.getAllScores();
            const topScores = scores.slice(0, 20);
            
            container.innerHTML = '';

            if (!topScores.length) {
                container.innerHTML = '<div style="color:#888; text-align:center; padding:40px;">No missions recorded yet. Fly a sortie to appear on the Top Pilots board.</div>';
                return;
            }

            topScores.forEach((score, index) => {
                const rank = index + 1;
                const rankColor = rank === 1 ? '#ffd700' : rank === 2 ? '#c0c0c0' : rank === 3 ? '#cd7f32' : '#888';
                
                const entry = document.createElement('div');
                entry.style.cssText = `
                    display:flex; 
                    justify-content:space-between; 
                    align-items:center; 
                    padding:16px 24px; 
                    background:rgba(22,47,47,${rank <= 3 ? '0.6' : '0.3'}); 
                    border:1px solid rgba(255,255,255,0.1); 
                    border-left:3px solid ${rankColor}; 
                    border-radius:4px;
                `;
                
                entry.innerHTML = `
                    <div style="display:flex; align-items:center; gap:20px;">
                        <div style="font-size:24px; font-weight:bold; color:${rankColor}; min-width:40px;">#${rank}</div>
                        <div style="color:#fff; font-size:18px; font-weight:500;">${score.username}</div>
                    </div>
                    <div style="color:#0ff; font-size:24px; font-weight:bold;">${score.score.toLocaleString()}</div>
                `;
                
                container.appendChild(entry);
            });
        } catch (e) {
            console.error('Failed to load leaderboard:', e);
            container.innerHTML = '<div style="color:#ff0055; text-align:center; padding:40px;">Failed to load leaderboard</div>';
        }
    }
}