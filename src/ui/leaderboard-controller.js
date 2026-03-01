import { db } from '../database.js';
import { BaseModalController } from './base-modal-controller.js';
import { renderList, createRankedEntry } from './grid-renderer.js';

export class LeaderboardController extends BaseModalController {
    constructor() {
        super('leaderboard-modal');
    }

    async load() {
        await this.loadGlobalLeaderboard();
    }

    async loadGlobalLeaderboard() {
        const container = document.getElementById('global-leaderboard');
        if (!container) return;
        
        container.innerHTML = '<div style="color:#0ff; text-align:center; padding:40px;">Loading...</div>';
        
        try {
            const scores = await db.getAllScores();
            const topScores = scores.slice(0, 20);
            
            // Use GridRenderer to render leaderboard entries
            renderList(container, topScores, (score, index) => {
                const rank = index + 1;
                return createRankedEntry({
                    rank,
                    label: score.username,
                    value: score.score.toLocaleString()
                });
            }, { emptyMessage: 'No missions recorded yet. Fly a sortie to appear on the Top Pilots board.' });
            
        } catch (e) {
            console.error('Failed to load leaderboard:', e);
            container.innerHTML = '<div style="color:#ff0055; text-align:center; padding:40px;">Failed to load leaderboard</div>';
        }
    }
}