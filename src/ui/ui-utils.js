/**
 * Shared UI Utilities for Spaceforce Squadron
 * Handles common patterns like tabs, modal management, and card rendering.
 */

/**
 * Standardizes tab switching logic across the application
 * @param {string} tabClass - Class name of tab buttons
 * @param {string} activeClass - Class to apply to active tab
 * @param {Function} callback - Called when a tab is selected or config object
 * @param {Object} config - Advanced configuration (optional)
 * 
 * Usage:
 *   setupTabs('my-tab', 'active', (tabId) => { ... });
 *   setupTabs('my-tab', 'active', { contentSelector: '.content-', autoHide: true });
 */
export function setupTabs(tabClass, activeClass = 'active', callbackOrConfig, config) {
    const tabs = document.querySelectorAll(`.${tabClass}`);
    if (tabs.length === 0) return;
    
    // Handle different argument patterns
    let callback = null;
    let options = {
        autoHide: false,
        contentSelector: null,
        dataAttr: ['data-tab', 'data-filter', 'data-sector', 'data-mode'],
        onError: null
    };
    
    if (typeof callbackOrConfig === 'function') {
        callback = callbackOrConfig;
    } else if (typeof callbackOrConfig === 'object') {
        Object.assign(options, callbackOrConfig);
    }
    
    if (typeof config === 'object') {
        Object.assign(options, config);
    }
    
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            try {
                const target = e.currentTarget;
                
                // Update tab styles
                tabs.forEach(t => t.classList.remove(activeClass));
                target.classList.add(activeClass);
                
                // Extract tab identifier
                let tabId = null;
                for (const attr of options.dataAttr) {
                    tabId = target.getAttribute(attr);
                    if (tabId) break;
                }
                
                // Auto-hide/show content if configured
                if (options.autoHide && options.contentSelector && tabId) {
                    const contents = document.querySelectorAll(`${options.contentSelector}`);
                    contents.forEach(content => {
                        content.style.display = 
                            content.id === `${options.contentSelector.replace(/^\./, '')}${tabId}` || 
                            content.getAttribute('data-content') === tabId 
                            ? 'block' : 'none';
                    });
                }
                
                // Call callback if provided
                if (callback && tabId) {
                    callback(tabId);
                }
            } catch (e) {
                console.error('setupTabs error:', e);
                if (options.onError) options.onError(e);
            }
        });
    });
    
    // Set initial active state if not already set
    const activeTab = document.querySelector(`.${tabClass}.${activeClass}`);
    if (!activeTab && tabs.length > 0) {
        tabs[0].classList.add(activeClass);
    }
}

/**
 * Manages modal visibility with standard transitions
 * @param {string} id - Modal element ID
 * @param {boolean} show - Toggle state
 */
export function toggleModal(id, show) {
    const modal = document.getElementById(id);
    if (!modal) return;
    
    if (show) {
        modal.style.display = (id.includes('modal') || id.includes('screen')) ? 'flex' : 'block';
        // Force reflow for transitions if needed
        void modal.offsetWidth;
        modal.classList.add('open');
    } else {
        modal.classList.remove('open');
        // Wait for CSS transition if defined, or just hide
        modal.style.display = 'none';
    }
}

/**
 * Renders a standardized flip-card for items, systems, or entities.
 * Matches the layout and style of the Xenology dossiers.
 * @param {Object} item - Data object
 * @param {Object} options - Configuration (price, actionText, etc)
 * @returns {HTMLElement}
 */
export function renderPresenceEntry(meta, { size = 22, nameFallback = 'pilot' } = {}) {
    const el = document.createElement('div');
    el.style.cssText = 'display:flex; align-items:center; gap:8px; color:#fff; font-size:11px;';
    const avatarUrl = meta?.avatarUrl || (`https://images.websim.com/avatar/${meta?.username || nameFallback}`);
    const avatar = document.createElement('div');
    avatar.style.cssText = `width:${size}px;height:${size}px;border-radius:4px;background-image:url('${avatarUrl}'); background-size:cover; background-position:center; border:1px solid rgba(255,255,255,0.06);`;
    const name = document.createElement('div');
    name.style.cssText = 'min-width:80px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;';
    name.innerText = meta?.username || meta?.id || (meta?.clientId ? meta.clientId.substring(0,6) : nameFallback);
    el.appendChild(avatar);
    el.appendChild(name);
    return el;
}

export function createFlipCard(item, { 
    price = null, 
    actionText = 'VIEW', 
    actionClass = 'purchase-btn',
    onAction = null,
    classification = null,
    imageUtil = null
} = {}) {
    const card = document.createElement('div');
    card.className = 'flip-card';
    
    const inner = document.createElement('div');
    inner.className = 'flip-card-inner';
    
    const classVal = classification || item.classification || 'UNCLASSIFIED';
    const classColor = classVal === 'TOP SECRET' ? '#ff0055' : classVal === 'SECRET' ? '#ff5500' : '#06f9f9';
    
    // Front Face
    const front = document.createElement('div');
    front.className = 'flip-card-front';
    
    const imgPath = item.imagePath || 'assets/images/aliens/asset_alien_vanguard.png';
    
    front.innerHTML = `
        <div class="card-image" style="background-image: url('${imgPath}')">
            <div class="classification-tag" style="background: ${classColor}">${classVal}</div>
            <div style="position:absolute; bottom:8px; right:8px; font-size:8px; color:rgba(255,255,255,0.3); font-family:monospace;">${item.code || 'SYS-X'}</div>
        </div>
        <div class="card-title-area">
            <div style="font-size:20px; margin-bottom:2px;">${item.icon || '📦'}</div>
            <div style="color:#fff; font-size:13px; font-weight:bold; text-transform:uppercase; letter-spacing:1px; text-align:center;">${item.name}</div>
            <div style="color:${classColor}; font-size:8px; opacity:0.8; margin-top:2px; font-family:'Orbitron'; tracking-widest">${item.category || 'COMPONENT'}</div>
            ${price ? `<div style="color:#f59e0b; font-size:14px; font-weight:bold; margin-top:6px; font-family:monospace;">${price} UNI</div>` : ''}
        </div>
    `;

    // Back Face
    const back = document.createElement('div');
    back.className = 'flip-card-back';
    back.style.borderColor = classColor;
    
    const specs = item.specs || {};
    const specEntries = Object.entries(specs).slice(0, 3).map(([k, v]) => `
        <div class="card-stat-row">
            <span class="card-stat-label">${k}</span>
            <span class="card-stat-val">${v}</span>
        </div>
    `).join('');

    back.innerHTML = `
        <h3 style="color:${classColor}; font-size:12px; font-weight:bold; border-bottom:1px solid ${classColor}44; padding-bottom:6px; margin-bottom:12px; font-family:'Orbitron'; text-transform:uppercase;">Technical Profile</h3>
        <div style="flex:1; overflow-y:auto; padding-right:4px;" class="scrollbar-hide">
            <div style="font-size:10px; color:#fff; font-weight:bold; margin-bottom:4px; text-transform:uppercase; color:${classColor}">System Effect:</div>
            <div style="font-size:11px; color:#ccc; line-height:1.4; margin-bottom:15px; font-family:'Noto Sans';">${item.effect || 'No specific metadata available.'}</div>
            
            <div style="border-top:1px solid rgba(255,255,255,0.05); padding-top:10px;">
                ${specEntries}
            </div>
        </div>
        <button class="${actionClass}" style="width:100%; background:${classColor}; color:#000; border:none; padding:10px; font-weight:bold; font-family:'Orbitron'; cursor:pointer; margin-top:12px; border-radius:2px; font-size:10px; transition:all 0.2s; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">${actionText}</button>
    `;

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    card.addEventListener('click', (e) => {
        const isButton = e.target.classList.contains(actionClass) || e.target.closest(`.${actionClass}`);
        if (isButton) {
            e.stopPropagation();
            if (onAction) onAction(item);
            return;
        }
        card.classList.toggle('flipped');
    });

    return card;
}

/**
 * Expose select utilities globally to support legacy inline handlers and templates
 * which reference these helpers directly (e.g., onclick="toggleModal(...)").
 * This avoids ReferenceErrors when code relies on globals instead of imports.
 */
if (typeof window !== 'undefined') {
    window.toggleModal = toggleModal;
    window.setupTabs = setupTabs;
    window.createFlipCard = createFlipCard;
    window.renderPresenceEntry = renderPresenceEntry;
}

/**
 * Error Handling & Display Utilities
 * Standardizes error messages and loading states across the application
 */

/**
 * Create a loading UI element
 * @param {string} message - Loading message text
 * @param {Object} options - Display options
 * @returns {HTMLElement}
 */
export function createLoadingUI(message = 'Loading...', {
    color = '#0ff',
    fontSize = '14px',
    padding = '40px',
    textAlign = 'center'
} = {}) {
    const div = document.createElement('div');
    div.style.cssText = `
        color: ${color};
        text-align: ${textAlign};
        padding: ${padding};
        font-size: ${fontSize};
        font-family: 'Orbitron', monospace;
        letter-spacing: 1px;
    `;
    div.innerText = message;
    return div;
}

/**
 * Create an error UI element
 * @param {string} message - Error message text
 * @param {Object} options - Display options
 * @returns {HTMLElement}
 */
export function createErrorUI(message = 'An error occurred', {
    color = '#ff0055',
    fontSize = '14px',
    padding = '40px',
    showIcon = true
} = {}) {
    const div = document.createElement('div');
    div.style.cssText = `
        color: ${color};
        text-align: center;
        padding: ${padding};
        font-size: ${fontSize};
        font-family: 'Orbitron', monospace;
        letter-spacing: 1px;
    `;
    
    if (showIcon) {
        const icon = document.createElement('div');
        icon.style.cssText = `
            font-size: 32px;
            margin-bottom: 16px;
            text-shadow: 0 0 10px ${color};
        `;
        icon.innerText = '⚠';
        div.appendChild(icon);
    }
    
    const msg = document.createElement('div');
    msg.innerText = message;
    div.appendChild(msg);
    
    return div;
}

/**
 * Display loading state in container
 * @param {HTMLElement|string} container - Element or element ID
 * @param {string} message - Loading message
 */
export function showLoading(container, message = 'Loading...') {
    const el = typeof container === 'string' ? 
        document.getElementById(container) : 
        container;
    
    if (!el) return;
    
    el.innerHTML = '';
    el.appendChild(createLoadingUI(message));
}

/**
 * Display error state in container
 * @param {HTMLElement|string} container - Element or element ID
 * @param {string} message - Error message
 */
export function showError(container, message = 'Failed to load data') {
    const el = typeof container === 'string' ? 
        document.getElementById(container) : 
        container;
    
    if (!el) return;
    
    el.innerHTML = '';
    el.appendChild(createErrorUI(message));
}

/**
 * Safely execute async operation with loading/error states
 * @param {HTMLElement|string} container - Container element or ID
 * @param {Function} fn - Async function to execute
 * @param {Object} options - Configuration
 * @returns {Promise<any>}
 */
export async function safeLoadInContainer(container, fn, {
    loadingMessage = 'Loading...',
    errorMessage = 'Failed to load data',
    onSuccess = null,
    onError = null,
    timeout = 0
} = {}) {
    const el = typeof container === 'string' ? 
        document.getElementById(container) : 
        container;
    
    if (!el) {
        console.error('Container not found');
        return null;
    }
    
    try {
        showLoading(el, loadingMessage);
        
        // Add timeout if specified
        let result;
        if (timeout > 0) {
            result = await Promise.race([
                fn(),
                new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('Operation timed out')), timeout)
                )
            ]);
        } else {
            result = await fn();
        }
        
        if (onSuccess) onSuccess(result);
        return result;
        
    } catch (e) {
        console.error('safeLoadInContainer error:', e);
        const msg = e.message || errorMessage;
        showError(el, msg);
        if (onError) onError(e);
        return null;
    }
}

/**
 * Log error with timestamp and optional reporting
 * @param {string} context - Context label
 * @param {Error|string} error - Error object or message
 * @param {Object} options - Logging options
 */
export function logError(context, error, {
    logLevel = 'error',
    sendToServer = false,
    serverEndpoint = '/api/logs'
} = {}) {
    const timestamp = new Date().toISOString();
    const message = error instanceof Error ? error.message : String(error);
    const stack = error instanceof Error ? error.stack : null;
    
    const logEntry = {
        timestamp,
        context,
        message,
        stack,
        userAgent: navigator.userAgent,
        url: window.location.href
    };
    
    // Log to console
    console[logLevel](`[${timestamp}] ${context}:`, error);
    
    // Send to server if enabled
    if (sendToServer && window.fetch) {
        fetch(serverEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(logEntry)
        }).catch(e => console.warn('Failed to send error log:', e));
    }
    
    return logEntry;
}