import { db } from '../database.js';
import { FACTIONS, getPoliticalStandingEffect } from '../data/factions.js';
import { BaseModalController } from './base-modal-controller.js';

export class FactionsController extends BaseModalController {
    constructor() {
        super('factions-modal');
    }

    async open() {
        // Custom open logic: set subfaction before loading
        const sub = await db.getSubFaction();
        if (sub) {
            import('../store.js').then(({ store, actions }) => {
                store.dispatch({ type: actions.SET_SUBFACTION, payload: sub });
            });
        }
        // Call parent open which handles modal toggle and load()
        await super.open();
    }

    async load() {
        await this.loadFactions();
    }

    async loadFactions() {
        const container = document.getElementById('faction-list');
        if (!container) return;

        const standings = await db.getFactionStandings();
        const state = (await import('../store.js')).store.getState();
        const currentSub = state.subFaction;

        container.innerHTML = '';

        Object.values(FACTIONS).forEach(faction => {
            const standing = standings[faction.id] || 0;
            const effect = getPoliticalStandingEffect(standing);
            
            const card = document.createElement('div');
            card.style.cssText = `
                background: rgba(22,47,47,0.3);
                border: 1px solid rgba(255,255,255,0.05);
                border-left: 4px solid ${faction.color};
                border-radius: 4px;
                padding: 20px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                transition: all 0.2s;
            `;

            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:start;">
                    <div style="display:flex; gap:12px; align-items:center;">
                        <span style="font-size:24px;">${faction.icon}</span>
                        <div>
                            <div style="color:#fff; font-weight:bold; text-transform:uppercase;">${faction.name}</div>
                            <div style="font-size:10px; color:${faction.color}; opacity:0.8;">Status: ${effect.label}</div>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size:18px; font-weight:bold; color:${standing >= 0 ? '#4ade80' : '#ef4444'};">${standing}</div>
                        <div style="font-size:9px; color:#555; text-transform:uppercase;">Reputation</div>
                    </div>
                </div>
                
                <div style="background:rgba(0,0,0,0.2); height:6px; border-radius:3px; overflow:hidden;">
                    <div style="width:${((standing + 100) / 200) * 100}%; height:100%; background:${faction.color};"></div>
                </div>

                <div style="font-size:11px; color:#aaa; line-height:1.4;">${faction.description}</div>
                
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:10px;">
                    <div style="color:#4ade80;"><strong>Benefits:</strong><br>${faction.benefits}</div>
                    <div style="color:#ef4444;"><strong>Risks:</strong><br>${faction.risks}</div>
                </div>

                <div style="border-top:1px solid rgba(255,255,255,0.05); padding-top:10px;">
                    <div style="font-size:10px; color:#888; text-transform:uppercase; margin-bottom:5px;">Sub-Factions & Specialties:</div>
                    <div style="display:flex; flex-direction:column; gap:5px;">
                        ${faction.subFactions.map(sub => {
                            const isJoined = currentSub && currentSub.subId === sub.id;
                            const canJoin = standing >= 10;
                            return `
                                <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:6px 10px; border-radius:2px; border:1px solid ${isJoined ? faction.color : 'rgba(255,255,255,0.1)'};">
                                    <div>
                                        <div style="color:#fff; font-size:11px; font-weight:bold;">${sub.name}</div>
                                        <div style="color:${faction.color}; font-size:9px; opacity:0.8;">${sub.perk}</div>
                                    </div>
                                    <button class="join-sub-btn" 
                                            data-faction="${faction.id}" 
                                            data-sub="${sub.id}"
                                            data-perk="${sub.perk}"
                                            style="font-family:'Orbitron'; font-size:9px; padding:4px 8px; cursor:${canJoin && !isJoined ? 'pointer' : 'not-allowed'}; background:${isJoined ? faction.color : 'transparent'}; color:${isJoined ? '#000' : '#888'}; border:1px solid ${isJoined ? 'transparent' : '#444'};"
                                            ${!canJoin || isJoined ? 'disabled' : ''}>
                                        ${isJoined ? 'ACTIVE' : canJoin ? 'ENLIST' : 'LOCKED'}
                                    </button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
            container.appendChild(card);
        });

        // Wire up Enlist buttons
        const btns = container.querySelectorAll('.join-sub-btn');
        btns.forEach(btn => {
            btn.onclick = async (e) => {
                const fId = e.currentTarget.getAttribute('data-faction');
                const sId = e.currentTarget.getAttribute('data-sub');
                const perk = e.currentTarget.getAttribute('data-perk');
                const subData = { factionId: fId, subId: sId, perk: perk };
                
                await db.saveSubFaction(subData);
                const { store, actions } = await import('../store.js');
                store.dispatch({ type: actions.SET_SUBFACTION, payload: subData });
                
                // Refresh
                this.loadFactions();
                if (window.game && window.game.player) {
                    const equipped = Object.values(store.getState().equipped).filter(Boolean);
                    window.game.player.applyLoadout(equipped, subData);
                }
            };
        });

        // Update random political news
        const newsEl = document.getElementById('political-news');
        if (newsEl) {
            const headlines = [
                "SpaceForce increases patrols in Crimson-adjacent sectors. Tensions high.",
                "Helix Syndicate stock surges following 'unexplained' DSI data breach.",
                "Asgardian Vanguard signs mutual defense pact with Atlantic Federation.",
                "Rumors of Ancient technology discovery causing a diplomatic scramble.",
                "Crimson Void raiders spotted near Saturn Belt; civilian vessels warned."
            ];
            newsEl.innerText = `"${headlines[Math.floor(Math.random() * headlines.length)]}"`;
        }
    }
}