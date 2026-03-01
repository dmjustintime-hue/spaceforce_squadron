import { RANKS } from '../ranks.js';
import { militarySystems } from '../data/items.js';
import { createOptimizedImage } from '../image-utils.js';
import { setupTabs, createFlipCard } from './ui-utils.js';
import { BaseModalController } from './base-modal-controller.js';

/**
 * Codex UI helpers extracted from UIManager to keep src/ui.js smaller.
 */
export class CodexController extends BaseModalController {
    constructor() {
        super('codex-modal');
    }
    async load() {
        // Load codex data and render grids
        await this.loadCodexSections();
    }

    async loadCodexSections() {
        // Load modular sections
        const sectionsToLoad = [
            { id: 'codex-ranks', path: 'src/ui/codex-ranks.html', after: () => this.renderRankGrid() },
            { id: 'codex-systems', path: 'src/ui/codex-systems.html', after: () => this.renderSystemsGrid('all') },
            { id: 'codex-factions', path: 'src/ui/codex-factions.html' },
            { id: 'codex-xenology', path: 'src/ui/codex-xenology.html' }
        ];

        for (const sec of sectionsToLoad) {
            const el = document.getElementById(sec.id);
            if (el) {
                try {
                    const html = await fetch(sec.path).then(r => r.text());
                    el.innerHTML = html;
                    if (sec.after) sec.after();
                } catch (e) {
                    console.error(`Failed to load codex file: ${sec.path}`, e);
                }
            }
        }

        setupTabs('codex-tab', 'active', (tabId) => {
            const sections = document.querySelectorAll('.codex-section');
            sections.forEach(sec => sec.style.display = 'none');
            const active = document.getElementById(`codex-${tabId}`);
            if (active) active.style.display = 'block';
        });

        // Re-wire filters after loading HTML
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('codex-system-filter')) {
                const btn = e.target;
                const systemFilters = document.querySelectorAll('.codex-system-filter');
                systemFilters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                this.renderSystemsGrid(filter);
            }
        });
    }

    renderSystemsGrid(filter = 'all') {
        const grid = document.getElementById('codex-system-grid');
        if (!grid) return;

        grid.innerHTML = '';

        const filtered = militarySystems.filter(sys => {
            if (filter === 'all') return true;
            if (filter === 'main') return !sys.category.includes('Subsystem') && !sys.category.includes('Hull');
            if (filter === 'subsystem') return sys.category.includes('Subsystem');
            if (filter === 'hull') return sys.category.includes('Hull');
            return true;
        });

        filtered.forEach(sys => {
            const card = createFlipCard(sys, {
                actionText: 'ANALYZE',
                imageUtil: createOptimizedImage
            });
            grid.appendChild(card);
        });
    }

    renderRankGrid() {
        const grid = document.getElementById('rank-grid');
        if (!grid) return;

        grid.innerHTML = '';
        RANKS.forEach(rank => {
            const card = document.createElement('div');
            card.style.cssText = `
                background: rgba(22,47,47,0.4);
                border: 1px solid rgba(255,255,255,0.05);
                border-left: 4px solid ${rank.color};
                border-radius: 4px;
                padding: 16px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                transition: transform 0.2s, background 0.2s;
                position: relative;
                overflow: hidden;
            `;

            // Ribbons preview
            let ribbonHTML = '';
            for(let i=0; i < rank.medals; i++) {
                const colors = ['#f00', '#00f', '#ff0', '#0f0', '#f0f'];
                const c = colors[i % colors.length];
                ribbonHTML += `<div style="width:12px; height:6px; background:${c}; border:1px solid rgba(0,0,0,0.5);"></div>`;
            }

            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:start;">
                    <div>
                        <div style="font-size:10px; color:${rank.color}; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">${rank.tier} // ${rank.code}</div>
                        <div style="font-size:18px; color:#fff; font-weight:bold; margin-top:2px;">${rank.title}</div>
                    </div>
                    <div style="font-size:32px; color:${rank.color}; text-shadow:0 0 10px ${rank.color}66;">${rank.patch}</div>
                </div>
                <div style="color:#888; font-size:12px; line-height:1.4; min-height:3em;">${rank.description || ''}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; pt:8px; border-top:1px solid rgba(255,255,255,0.05);">
                    <div style="font-size:10px; color:#0ff; font-family:monospace;">REQ: ${rank.minScore.toLocaleString()}</div>
                    <div style="display:flex; gap:2px;">${ribbonHTML}</div>
                </div>
            `;

            grid.appendChild(card);
        });
    }
}