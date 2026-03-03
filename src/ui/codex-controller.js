import { RANKS } from '../ranks.js';
import { militarySystems } from '../data/items.js';
import { createOptimizedImage } from '../image-utils.js';
import { setupTabs, createFlipCard } from './ui-utils.js';
import { BaseModalController } from './base-modal-controller.js';
import { renderMedalRack } from './rank-renderer.js';

/**
 * Codex UI helpers extracted from UIManager to keep src/ui.js smaller.
 */
export class CodexController extends BaseModalController {
    constructor() {
        super('codex-modal');
    }

    init() {
        this.load();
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
            card.classList.add('card-base', 'rank-card');
            card.style.cssText = `
                border-left: 4px solid ${rank.color};
                display: flex;
                flex-direction: column;
                gap: 12px;
                transition: transform 0.2s, background 0.2s;
                position: relative;
                overflow: hidden;
            `;

            // Create medal rack using RankRenderer
            const medalRack = renderMedalRack(rank.medals, { 
                gridCols: 5, 
                gap: '2px',
                maxWidth: '100%',
                useHueGradient: false,
                colors: ['#f00', '#00f', '#ff0', '#0f0', '#f0f']
            });

            // Build card content with header, description, and medals
            const headerDiv = document.createElement('div');
            headerDiv.style.cssText = 'display:flex; justify-content:space-between; align-items:start;';
            
            const titleDiv = document.createElement('div');
            const tierDiv = document.createElement('div');
            tierDiv.style.cssText = `font-size:10px; color:${rank.color}; font-weight:bold; text-transform:uppercase; letter-spacing:1px;`;
            tierDiv.innerText = `${rank.tier} // ${rank.code}`;
            
            const rankTitle = document.createElement('div');
            rankTitle.style.cssText = 'font-size:18px; color:#fff; font-weight:bold; margin-top:2px;';
            rankTitle.innerText = rank.title;
            
            titleDiv.appendChild(tierDiv);
            titleDiv.appendChild(rankTitle);
            
            const patchDiv = document.createElement('div');
            patchDiv.style.cssText = `font-size:32px; color:${rank.color}; text-shadow:0 0 10px ${rank.color}66;`;
            patchDiv.innerText = rank.patch;
            
            headerDiv.appendChild(titleDiv);
            headerDiv.appendChild(patchDiv);
            
            // Description
            const descDiv = document.createElement('div');
            descDiv.style.cssText = 'color:#888; font-size:12px; line-height:1.4; min-height:3em;';
            descDiv.innerText = rank.description || '';
            
            // Footer with requirements and medals
            const footerDiv = document.createElement('div');
            footerDiv.style.cssText = 'display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:8px; border-top:1px solid rgba(255,255,255,0.05);';
            
            const reqDiv = document.createElement('div');
            reqDiv.style.cssText = 'font-size:10px; color:#0ff; font-family:monospace;';
            reqDiv.innerText = `REQ: ${rank.minScore.toLocaleString()}`;
            
            footerDiv.appendChild(reqDiv);
            footerDiv.appendChild(medalRack);
            
            card.appendChild(headerDiv);
            card.appendChild(descDiv);
            card.appendChild(footerDiv);
            
            grid.appendChild(card);
        });
    }
}