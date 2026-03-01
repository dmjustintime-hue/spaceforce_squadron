import { db } from './database.js';
import { FACTIONS, getPoliticalStandingEffect } from './data/factions.js';
import { store } from './store.js';

/**
 * PoliticalEngine
 * - Periodically evaluates in-game factors (scores, recent transactions, faction standings, active missions)
 * - Produces short "Political Climate" reports and persists them to the DB (collection: political_reports)
 * - Exposes manual evaluate+generateReport helpers for on-demand updates
 */
export class PoliticalEngine {
    constructor({ intervalMs = 30_000 } = {}) {
        this.intervalMs = intervalMs;
        this.timer = null;
        this.running = false;
        this.lastSnapshot = null;
    }

    async init() {
        // ensure DB is initialized
        try {
            await db.init();
        } catch (e) {
            console.warn('DB init for PoliticalEngine failed:', e);
        }
    }

    startAutoUpdate() {
        if (this.running) return;
        this.running = true;
        this.timer = setInterval(() => this.evaluateAndPersist().catch(console.error), this.intervalMs);
        // run immediate first pass
        this.evaluateAndPersist().catch(console.error);
    }

    stopAutoUpdate() {
        if (this.timer) clearInterval(this.timer);
        this.running = false;
    }

    /**
     * Build a lightweight telemetry snapshot used for report generation
     */
    async snapshot() {
        const state = store.getState ? store.getState() : {};
        const account = await db.getAccount().catch(() => ({ balance: 0 }));
        const standings = await db.getFactionStandings().catch(() => ({}));
        const metrics = state.metrics || {};
        const score = state.score || 0;
        const inventoryCount = (state.inventory || []).length;
        const currentLevel = window.game?.world?.levelId || state.selectedLevel || 1;

        return {
            timestamp: Date.now(),
            score,
            inventoryCount,
            accountBalance: account.balance || 0,
            metrics,
            standings,
            currentLevel
        };
    }

    /**
     * Evaluate political climate and derive a textual report plus numeric indices per faction.
     * Returns { summary, entries: { factionId: {standing, effect, threatScore} } }
     */
    async evaluate(snapshot = null) {
        const snap = snapshot || await this.snapshot();

        const entries = {};
        const standings = snap.standings || {};
        const globalThreat = (snap.score || 0) / 5000 + (snap.metrics?.damageTaken || 0) / 100; // simple factor

        Object.values(FACTIONS).forEach(f => {
            const id = f.id;
            const standing = standings[id] || 0;
            const effect = getPoliticalStandingEffect(standing);

            // Compose a threat score influenced by standing, global threat and spawn modifier
            const base = Math.max(0, (50 - standing) / 50); // hostile when standing negative -> higher base
            const threatScore = Number(((base * (1 + effect.threat)) + Math.abs(effect.gamification.spawnModifier || 0) + globalThreat * (1 - (standing/200))).toFixed(3));

            // Gamification factors aggregated and scaled by standing and snapshot metrics
            const bountyModifier = Number(((effect.gamification?.bountyMultiplier || 1.0) * (1 + Math.max(0, -standing) / 200)).toFixed(3));
            const marketPriceModifier = Number(((effect.gamification?.marketMultiplier || 1.0) * (1 + (standing / 400))).toFixed(3));
            const spawnRateModifier = Number(((effect.gamification?.spawnModifier || 0.0) + (globalThreat * 0.01)).toFixed(3));

            // Small stability index: higher when standing is positive and account balance healthy
            const stabilityIndex = Number((Math.max(0, standing) / 100) * (1 - Math.min(1, (snap.accountBalance || 0) < 100 ? 0.2 : 0)).toFixed(3));

            entries[id] = {
                faction: f.name,
                standing,
                effectLabel: effect.label,
                threatScore,
                gamification: {
                    ...effect.gamification,
                    bountyModifier,
                    marketPriceModifier,
                    spawnRateModifier
                },
                stabilityIndex
            };
        });

        // Compose human summary from highest threat scores
        const sorted = Object.entries(entries).sort((a, b) => b[1].threatScore - a[1].threatScore);
        const top = sorted.slice(0, 3).map(([id, e]) => `${e.faction} (${e.effectLabel})`);
        const summary = `Political Climate Snapshot: Top tensions: ${top.join(', ')}. Global pressure: ${globalThreat.toFixed(2)}.`;

        return { summary, entries, snapshot: snap, generated_at: Date.now() };
    }

    /**
     * Persist report to DB (creates a new report record and also updates a 'latest' pointer for quick access)
     */
    async persistReport(report) {
        try {
            // Create a report record
            await db.socket.collection('political_reports').create({
                created_at: report.generated_at,
                summary: report.summary,
                data: report.entries,
                snapshot: report.snapshot
            });
        } catch (e) {
            // If collection doesn't exist or fails, fallback to socket.collection generic create
            try {
                await db.socket.collection('political_reports').create({
                    created_at: report.generated_at,
                    summary: report.summary,
                    data: report.entries,
                    snapshot: report.snapshot
                });
            } catch (err) {
                console.warn('Failed to persist political report:', err);
            }
        }

        // Also maintain a latest pointer per user (or global) for fast UI access
        try {
            const user = await window.websim.getCurrentUser();
            const recs = await db.socket.collection('political_latest').filter({ username: user.username }).getList();
            const payload = {
                username: user.username,
                updated_at: report.generated_at,
                summary: report.summary,
                data: report.entries
            };
            if (recs && recs.length > 0) {
                await db.socket.collection('political_latest').update(recs[0].id, payload);
            } else {
                await db.socket.collection('political_latest').create(payload);
            }
        } catch (e) {
            console.warn('Failed to update political_latest pointer:', e);
        }
    }

    /**
     * Full evaluate + persist flow
     */
    async evaluateAndPersist() {
        await this.init();
        const snap = await this.snapshot();
        // Avoid writing duplicates too frequently by comparing snapshots
        const key = `${snap.score}-${snap.accountBalance}-${JSON.stringify(snap.standings || {})}`;
        if (this.lastSnapshot === key) {
            // still update in-memory but skip DB churn if identical
            return;
        }
        this.lastSnapshot = key;

        const report = await this.evaluate(snap);
        await this.persistReport(report);
        // Optionally dispatch to store for UI/notifications
        try {
            if (store && store.dispatch) {
                store.dispatch({ type: 'POLITICAL_REPORT_UPDATE', payload: report });
            }
        } catch (e) {
            // ignore
        }
    }

    /**
     * Generate a single report on demand and return it (does not persist unless persist=true)
     */
    async generateReport({ persist = true } = {}) {
        const rep = await this.evaluate();
        if (persist) await this.persistReport(rep);
        return rep;
    }
}

// Export a singleton instance for ease of use
export const politicalEngine = new PoliticalEngine({ intervalMs: 30_000 });