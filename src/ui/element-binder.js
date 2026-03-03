/**
 * Element Binding Utility
 * Consolidates repetitive DOM element lookup and event binding patterns.
 * Eliminates boilerplate code for element selection and listener attachment.
 */

/**
 * Bind events to multiple elements by ID with optional handler context
 * @param {Object} config - Configuration object mapping element IDs to event configs
 * @param {Object} context - Context object (for 'this' binding in handlers)
 * 
 * Usage:
 *   bindElements({
 *     'btn-id': { click: () => this.handleClick() },
 *     'input-id': { change: (e) => this.handleChange(e) },
 *     'check-id': { click: 'toggleFeature' } // string = method name
 *   }, this);
 */
export function bindElements(config, context = null) {
    const results = {};
    
    Object.entries(config).forEach(([id, eventConfig]) => {
        const el = document.getElementById(id);
        if (!el) {
            console.warn(`bindElements: Element with id "${id}" not found`);
            return;
        }
        
        results[id] = el;
        
        Object.entries(eventConfig).forEach(([eventType, handler]) => {
            try {
                let finalHandler;
                
                // Support string method names (e.g., 'toggleFeature')
                if (typeof handler === 'string' && context) {
                    if (typeof context[handler] === 'function') {
                        finalHandler = context[handler].bind(context);
                    } else {
                        console.warn(`bindElements: Method "${handler}" not found on context`);
                        return;
                    }
                } else if (typeof handler === 'function') {
                    // Bind context if provided
                    finalHandler = context ? handler.bind(context) : handler;
                } else {
                    console.warn(`bindElements: Invalid handler for ${id}.${eventType}`);
                    return;
                }
                
                el.addEventListener(eventType, finalHandler);
            } catch (e) {
                console.error(`bindElements: Error binding ${eventType} to ${id}:`, e);
            }
        });
    });
    
    return results;
}

/**
 * Bind click handlers to multiple elements
 * @param {Object} config - Object mapping IDs to click handlers
 * @param {Object} context - Context for 'this' binding
 */
export function bindClickHandlers(config, context = null) {
    const converted = {};
    Object.entries(config).forEach(([id, handler]) => {
        converted[id] = { click: handler };
    });
    return bindElements(converted, context);
}

/**
 * Bind event listeners with delegation (single listener on parent)
 * @param {string} parentId - Parent element ID
 * @param {string} selector - CSS selector for descendants
 * @param {string} eventType - Event type (click, change, etc)
 * @param {Function} handler - Event handler
 */
export function bindDelegated(parentId, selector, eventType, handler) {
    const parent = (typeof parentId === 'string')
        ? document.getElementById(parentId)
        : parentId;
    if (!parent || typeof parent.addEventListener !== 'function') {
        console.warn(`bindDelegated: Parent element "${parentId}" not found`);
        return null;
    }
    
    parent.addEventListener(eventType, (e) => {
        const target = e.target.closest(selector);
        if (target) {
            handler.call(target, e);
        }
    });
    
    return parent;
}

/**
 * Query and cache element references
 * @param {Object} selectors - Object mapping names to element IDs or selectors
 * @param {Object} options - Configuration options
 * @returns {Object} - Cached references
 * 
 * Usage:
 *   const els = queryElements({
 *     button: 'my-btn',
 *     input: 'my-input',
 *     list: '.item-list'
 *   });
 *   els.button.addEventListener('click', ...);
 */
export function queryElements(selectors, {
    cache = true,
    warnMissing = true
} = {}) {
    const cache_store = {};
    
    const handler = {
        get(target, prop) {
            if (prop in cache_store) {
                return cache_store[prop];
            }
            
            const selector = target[prop];
            if (!selector) return undefined;
            
            // Support both ID and selector syntax
            let el;
            if (selector.startsWith('#')) {
                el = document.getElementById(selector.substring(1));
            } else if (selector.startsWith('.')) {
                el = document.querySelector(selector);
            } else {
                el = document.getElementById(selector);
            }
            
            if (!el && warnMissing) {
                console.warn(`queryElements: Element not found for selector "${selector}"`);
            }
            
            if (cache) {
                cache_store[prop] = el;
            }
            
            return el;
        }
    };
    
    return new Proxy(selectors, handler);
}

/**
 * Safe element method call
 * @param {string} id - Element ID
 * @param {string} method - Method name
 * @param {Array} args - Arguments for method
 * @returns {any} - Method result or null
 */
export function callElementMethod(id, method, ...args) {
    const el = document.getElementById(id);
    if (!el || typeof el[method] !== 'function') {
        console.warn(`callElementMethod: Element "${id}" or method "${method}" not found`);
        return null;
    }
    
    try {
        return el[method](...args);
    } catch (e) {
        console.error(`callElementMethod: Error calling ${id}.${method}():`, e);
        return null;
    }
}

/**
 * Batch bind similar elements by pattern
 * @param {string} pattern - ID pattern (use * as wildcard)
 * @param {string} eventType - Event type to bind
 * @param {Function} handler - Handler function
 * 
 * Usage:
 *   batchBindByPattern('btn-*', 'click', function(e) {
 *     const action = this.id.replace('btn-', '');
 *     // handle action
 *   });
 */
export function batchBindByPattern(pattern, eventType, handler) {
    const regex = new RegExp(`^${pattern.replace('*', '.*')}$`);
    let count = 0;
    
    // Query all elements with IDs matching pattern
    document.querySelectorAll('[id]').forEach(el => {
        if (regex.test(el.id)) {
            el.addEventListener(eventType, handler);
            count++;
        }
    });
    
    return count;
}

/**
 * Toggle class on multiple elements
 * @param {Array|string} ids - Element ID(s)
 * @param {string} className - Class name to toggle
 * @param {boolean} force - Force add (true) or remove (false)
 */
export function toggleClassOnElements(ids, className, force = null) {
    const idArray = Array.isArray(ids) ? ids : [ids];
    
    idArray.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.toggle(className, force);
        }
    });
}

/**
 * Check if element has class
 * @param {string} id - Element ID
 * @param {string} className - Class name
 * @returns {boolean}
 */
export function hasClass(id, className) {
    const el = document.getElementById(id);
    return el ? el.classList.contains(className) : false;
}
