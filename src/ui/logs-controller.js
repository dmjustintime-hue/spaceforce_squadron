import { toggleModal } from './ui-utils.js';

/**
 * Pilot Logs Controller
 * Integrates with Websim Comments API for persistent community reports.
 */
export class LogsController {
    constructor() {
        this.project = null;
    }

    async init() {
        const openBtn = document.getElementById('open-logs-btn');
        const closeBtn = document.getElementById('close-logs-btn');
        const postBtn = document.getElementById('post-log-btn');
        const refreshBtn = document.getElementById('refresh-logs-btn');

        if (openBtn) openBtn.onclick = () => this.open();
        if (closeBtn) closeBtn.onclick = () => this.close();
        if (postBtn) postBtn.onclick = () => this.postNewLog();
        if (refreshBtn) refreshBtn.onclick = () => this.loadLogs();

        // Listen for new comments in real-time
        window.websim.addEventListener('comment:created', (data) => {
            if (document.getElementById('logs-modal').style.display === 'block') {
                this.loadLogs();
            }
        });
    }

    async open() {
        toggleModal('logs-modal', true);
        await this.loadLogs();
    }

    close() {
        toggleModal('logs-modal', false);
    }

    async postNewLog() {
        try {
            // Check for credits (optional tip)
            const credits = prompt("COALITION SUPPORT (Optional): Enter UNI amount to tip the development fleet (min 10) or leave blank for standard log.", "");
            const tip = credits ? parseInt(credits) : 0;

            await window.websim.postComment({
                content: "", // Initial empty, the modal lets them type
                credits: tip >= 10 ? tip : 0
            });
        } catch (e) {
            console.error("Log Post failed", e);
        }
    }

    async loadLogs() {
        const container = document.getElementById('logs-feed-list');
        if (!container) return;

        try {
            if (!this.project) {
                this.project = await window.websim.getCurrentProject();
            }

            const response = await fetch(`/api/v1/projects/${this.project.id}/comments?first=20`);
            const data = await response.json();
            const comments = data.comments.data;

            container.innerHTML = '';

            if (comments.length === 0) {
                container.innerHTML = '<div class="text-center py-20 text-gray-600 uppercase text-xs tracking-widest">No log entries found. Be the first to report.</div>';
                return;
            }

            comments.forEach(c => {
                const comment = c.comment;
                const date = new Date(comment.created_at).toLocaleDateString();
                const isTip = comment.card_data?.type === 'tip_comment';
                const tipAmount = comment.card_data?.credits_spent || 0;

                const entry = document.createElement('div');
                entry.className = 'glass-panel p-4 border-l-2 mb-4 hover:bg-white/5 transition-all';
                entry.style.borderColor = isTip ? '#facc15' : '#06f9f933';
                
                entry.innerHTML = `
                    <div class="flex justify-between items-start mb-2">
                        <div class="flex items-center gap-2">
                            <div class="size-6 rounded-sm bg-cover bg-center border border-white/10" style="background-image: url('${comment.author.avatar_url}')"></div>
                            <div>
                                <span class="text-[10px] font-bold text-white uppercase tracking-wider">${comment.author.username}</span>
                                <span class="text-[8px] text-gray-500 block">${date}</span>
                            </div>
                        </div>
                        ${isTip ? `<span class="bg-yellow-500/20 text-yellow-500 text-[8px] font-bold px-1.5 py-0.5 rounded border border-yellow-500/30">SUPPORT: ${tipAmount} UNI</span>` : ''}
                    </div>
                    <div class="text-xs text-gray-300 leading-relaxed font-body">
                        ${comment.raw_content}
                    </div>
                `;
                container.appendChild(entry);
            });

        } catch (e) {
            console.error("Load Logs Error", e);
            container.innerHTML = '<div class="text-red-500 py-10 text-center text-xs">COMMUNICATION LINK FAILURE</div>';
        }
    }
}