/**
 * Lightweight Toast Notification System
 * Non-blocking, accessible, stackable toasts for success/info/error notices.
 *
 * Usage:
 * import { toast } from './ui/toast.js';
 * toast.info('Message');
 * toast.success('Bought item!');
 * toast.error('Purchase failed');
 *
 * Optionally pass { durationMs, actionText, action } to show action button.
 */

const TOAST_CONTAINER_ID = 'toast-container';

function ensureContainer() {
    let c = document.getElementById(TOAST_CONTAINER_ID);
    if (c) return c;
    c = document.createElement('div');
    c.id = TOAST_CONTAINER_ID;
    c.style.cssText = `
        position: fixed;
        right: 16px;
        bottom: 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        z-index: 99999;
        pointer-events: none;
        max-width: calc(100vw - 32px);
    `;
    document.body.appendChild(c);
    return c;
}

function createToastEl(type, message, options = {}) {
    const { durationMs = 3500, actionText, action } = options;
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.style.cssText = `
        pointer-events: auto;
        min-width: 200px;
        max-width: 380px;
        background: rgba(6,14,14,0.92);
        color: #fff;
        padding: 10px 12px;
        border-radius: 8px;
        box-shadow: 0 6px 20px rgba(0,0,0,0.6);
        display: flex;
        gap: 10px;
        align-items: center;
        font-family: 'Orbitron', sans-serif;
        font-size: 13px;
        border-left: 4px solid ${type === 'success' ? '#4ade80' : type === 'error' ? '#ef4444' : '#06f9f9'};
        opacity: 0;
        transform: translateY(10px);
        transition: opacity 220ms ease, transform 220ms ease;
    `;

    const txt = document.createElement('div');
    txt.style.flex = '1';
    txt.innerText = message;
    el.appendChild(txt);

    if (actionText && typeof action === 'function') {
        const btn = document.createElement('button');
        btn.innerText = actionText;
        btn.style.cssText = `
            background: transparent;
            color: var(--primary, #06f9f9);
            border: 1px solid rgba(6,249,249,0.12);
            padding: 6px 8px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 700;
            font-family: 'Orbitron', sans-serif;
            font-size: 12px;
        `;
        btn.onclick = (e) => {
            e.stopPropagation();
            try { action(); } catch (err) { console.error('Toast action error', err); }
            // dismiss immediately after action
            dismiss();
        };
        el.appendChild(btn);
    }

    // Dismiss helpers
    let dismissTimeout = null;
    function dismiss() {
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        clearTimeout(dismissTimeout);
        setTimeout(() => {
            el.remove();
        }, 250);
    }

    // Auto dismiss
    dismissTimeout = setTimeout(dismiss, durationMs);

    // Hover to pause
    el.addEventListener('mouseenter', () => clearTimeout(dismissTimeout));
    el.addEventListener('mouseleave', () => {
        // restart timeout
        setTimeout(() => { if (el.parentNode) dismiss(); }, durationMs);
    });

    // Allow click to dismiss
    el.addEventListener('click', dismiss);

    // show with small delay for transition
    requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });

    return el;
}

export const toast = {
    info(msg, opts = {}) {
        const container = ensureContainer();
        const el = createToastEl('info', msg, opts);
        container.appendChild(el);
        return el;
    },
    success(msg, opts = {}) {
        const container = ensureContainer();
        const el = createToastEl('success', msg, opts);
        container.appendChild(el);
        return el;
    },
    error(msg, opts = {}) {
        const container = ensureContainer();
        const el = createToastEl('error', msg, opts);
        container.appendChild(el);
        return el;
    },
    clearAll() {
        const c = document.getElementById(TOAST_CONTAINER_ID);
        if (!c) return;
        c.innerHTML = '';
    }
};