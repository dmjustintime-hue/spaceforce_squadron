/**
 * DOM Updater Utility
 * Consolidates repeated DOM element lookup and update patterns.
 * Eliminates boilerplate for element access, style updates, and attribute manipulation.
 */

/**
 * Update a single element's content and styles
 * @param {string} id - Element ID
 * @param {any} content - Text, HTML, or value to set
 * @param {Object} options - Update options
 * @returns {HTMLElement|null} - The updated element or null
 */
export function updateElement(id, content, {
    text = false,
    html = false,
    styles = null,
    classList = null,
    attributes = null,
    format = null
} = {}) {
    const el = document.getElementById(id);
    if (!el) {
        console.warn(`Element with id "${id}" not found`);
        return null;
    }
    
    // Format content if formatter provided
    let finalContent = content;
    if (format && typeof format === 'function') {
        finalContent = format(content);
    }
    
    // Set content
    if (html) {
        el.innerHTML = finalContent;
    } else if (text || typeof finalContent === 'string') {
        el.innerText = finalContent;
    } else if (typeof finalContent === 'number') {
        el.innerText = finalContent.toLocaleString();
    }
    
    // Apply styles
    if (styles) {
        Object.assign(el.style, styles);
    }
    
    // Add/remove classes
    if (classList) {
        if (Array.isArray(classList.add)) {
            el.classList.add(...classList.add);
        }
        if (Array.isArray(classList.remove)) {
            el.classList.remove(...classList.remove);
        }
        if (typeof classList.toggle === 'string') {
            el.classList.toggle(classList.toggle);
        }
    }
    
    // Set attributes
    if (attributes) {
        Object.entries(attributes).forEach(([key, value]) => {
            if (value === null) {
                el.removeAttribute(key);
            } else {
                el.setAttribute(key, value);
            }
        });
    }
    
    return el;
}

/**
 * Update multiple elements efficiently
 * @param {Array} updates - Array of { id, content, options } objects
 * @returns {Array} - Updated elements
 */
export function updateElements(updates) {
    return updates.map(({ id, content, ...options }) => 
        updateElement(id, content, options)
    ).filter(el => el !== null);
}

/**
 * Batch update multiple numeric elements with formatting
 * @param {Object} elements - Object mapping IDs to numeric values
 * @param {Object} options - Display options
 */
export function updateStats(elements, {
    format = 'number',
    styles = null
} = {}) {
    const formatter = (val) => {
        switch (format) {
            case 'number':
                return typeof val === 'number' ? val.toLocaleString() : val;
            case 'percentage':
                return `${val}%`;
            case 'currency':
                return `${val.toLocaleString()} UNI`;
            default:
                return val;
        }
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        updateElement(id, value, { text: true, format: formatter, styles });
    });
}

/**
 * Update element color with optional glow effect
 * @param {string} id - Element ID
 * @param {string} color - CSS color value
 * @param {Object} options - Options
 */
export function updateColor(id, color, {
    property = 'color',
    glowSize = '10px'
} = {}) {
    const el = document.getElementById(id);
    if (!el) return;
    
    el.style[property] = color;
    
    // Add glow if it's a text element
    if (property === 'color') {
        el.style.textShadow = `0 0 ${glowSize} ${color}`;
    }
}

/**
 * Toggle visibility of element(s)
 * @param {string|Array} ids - Element ID(s)
 * @param {boolean} show - Whether to show or hide
 * @param {string} display - CSS display value
 */
export function toggleVisibility(ids, show = true, display = 'block') {
    const idArray = Array.isArray(ids) ? ids : [ids];
    
    idArray.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = show ? display : 'none';
        }
    });
}

/**
 * Safe element update that handles errors gracefully
 * @param {string} id - Element ID
 * @param {Function} updater - Function that takes element and updates it
 */
export function safeUpdate(id, updater) {
    try {
        const el = document.getElementById(id);
        if (!el) {
            console.warn(`Element with id "${id}" not found`);
            return false;
        }
        updater(el);
        return true;
    } catch (e) {
        console.error(`Error updating element "${id}":`, e);
        return false;
    }
}

/**
 * Create and append element with options
 * @param {HTMLElement} parent - Parent container
 * @param {string} tag - HTML tag name
 * @param {Object} options - Element options
 * @returns {HTMLElement}
 */
export function createElement(parent, tag, {
    id = null,
    className = null,
    styles = null,
    html = null,
    text = null,
    attributes = null
} = {}) {
    const el = document.createElement(tag);
    
    if (id) el.id = id;
    if (className) {
        if (Array.isArray(className)) {
            el.classList.add(...className);
        } else {
            el.className = className;
        }
    }
    if (styles) Object.assign(el.style, styles);
    if (html) el.innerHTML = html;
    if (text) el.innerText = text;
    if (attributes) {
        Object.entries(attributes).forEach(([key, value]) => {
            el.setAttribute(key, value);
        });
    }
    
    parent.appendChild(el);
    return el;
}

/**
 * Clear element contents safely
 * @param {string|HTMLElement} target - Element ID or element
 * @param {boolean} removeAttributes - Whether to remove all attributes
 */
export function clearElement(target, removeAttributes = false) {
    const el = typeof target === 'string' ? 
        document.getElementById(target) : 
        target;
    
    if (!el) return false;
    
    el.innerHTML = '';
    
    if (removeAttributes) {
        while (el.attributes.length > 0) {
            el.removeAttribute(el.attributes[0].name);
        }
    }
    
    return true;
}
