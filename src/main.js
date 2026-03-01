import { Game } from './game.js';
import { Perf } from './perf/perf.js';

(async () => {
    try {
        // Lightweight perf initialization (workers, GPU probes)
        try {
            await Perf.init();
            window.__Perf = Perf; // expose for debugging and modules
        } catch (pErr) {
            console.warn('Perf init failed', pErr);
        }

        // Bootstrap the application
        console.log("Bootstrapping Game...");
        const game = new Game();
        window.gameInstance = game; // Expose for debugging

        // Finalize async initialization (multiplayer, DB, UI, hangar)
        if (typeof game.finalizeInit === 'function') {
            await game.finalizeInit();
        } else {
            // Fallback: ensure the animation loop still runs
            requestAnimationFrame(game.animate);
        }
    } catch (e) {
        console.error("Critical Game Boot Error:", e);
        const log = document.getElementById('error-log');
        if (log) {
            log.style.display = 'block';
            log.innerText += `\nCRITICAL BOOT ERROR:\n${e.stack || e.message}`;
        }
    }
})();