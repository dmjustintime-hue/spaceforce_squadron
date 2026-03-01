/**
 * Grid Renderer Utility
 * Provides standardized grid/list rendering patterns for cards, entries, and items.
 * Consolidates common grid building logic used across multiple controllers.
 */

/**
 * Render a grid of items using a provided renderer function
 * @param {HTMLElement} container - Target container element
 * @param {Array} items - Array of items to render
 * @param {Function} renderer - Function that takes an item and returns an HTMLElement
 * @param {Object} options - Grid configuration options
 */
export function renderGrid(container, items, renderer, {
    clear = true,
    gridClass = 'grid-container',
    emptyMessage = 'No items to display'
} = {}) {
    if (!container) return;
    
    if (clear) container.innerHTML = '';
    
    if (items.length === 0) {
        container.innerHTML = `<div style="color:#888; text-align:center; padding:40px; font-style:italic;">${emptyMessage}</div>`;
        return;
    }
    
    if (gridClass) container.classList.add(gridClass);
    
    items.forEach(item => {
        try {
            const element = renderer(item);
            if (element) container.appendChild(element);
        } catch (e) {
            console.error('GridRenderer: Error rendering item', item, e);
        }
    });
}

/**
 * Render a list of entries with consistent styling
 * @param {HTMLElement} container - Target container
 * @param {Array} entries - Array of entry objects
 * @param {Function} entryRenderer - Renders each entry
 * @param {Object} options - Configuration
 */
export function renderList(container, entries, entryRenderer, {
    clear = true,
    emptyMessage = 'No entries to display',
    spacing = '8px'
} = {}) {
    renderGrid(container, entries, entryRenderer, {
        clear,
        gridClass: 'list-container',
        emptyMessage
    });
    
    // Apply spacing
    if (container && spacing) {
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.gap = spacing;
    }
}

/**
 * Create a standardized ranked entry (like leaderboard)
 * @param {Object} data - Entry data (must have rank, label, value)
 * @param {Object} options - Styling options
 * @returns {HTMLElement}
 */
export function createRankedEntry(data, {
    rankColor = '#888',
    highlightTopN = 3
} = {}) {
    const { rank, label, value, secondaryLabel = null } = data;
    
    // Determine rank color
    let color = rankColor;
    if (rank === 1) color = '#ffd700'; // Gold
    if (rank === 2) color = '#c0c0c0'; // Silver
    if (rank === 3) color = '#cd7f32'; // Bronze
    
    const entry = document.createElement('div');
    entry.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 24px;
        background: rgba(22,47,47,${rank <= highlightTopN ? '0.6' : '0.3'});
        border: 1px solid rgba(255,255,255,0.1);
        border-left: 3px solid ${color};
        border-radius: 4px;
        transition: background 0.2s;
    `;
    
    const leftDiv = document.createElement('div');
    leftDiv.style.cssText = 'display: flex; align-items: center; gap: 20px;';
    
    const rankDiv = document.createElement('div');
    rankDiv.style.cssText = `font-size: 24px; font-weight: bold; color: ${color}; min-width: 40px;`;
    rankDiv.innerText = `#${rank}`;
    
    const labelDiv = document.createElement('div');
    labelDiv.style.cssText = 'color: #fff; font-size: 18px; font-weight: 500;';
    labelDiv.innerText = label;
    
    leftDiv.appendChild(rankDiv);
    leftDiv.appendChild(labelDiv);
    
    const valueDiv = document.createElement('div');
    valueDiv.style.cssText = 'color: #0ff; font-size: 24px; font-weight: bold;';
    valueDiv.innerText = value;
    
    entry.appendChild(leftDiv);
    entry.appendChild(valueDiv);
    
    // Add hover effect
    entry.addEventListener('mouseenter', () => {
        entry.style.background = `rgba(22,47,47,${rank <= highlightTopN ? '0.8' : '0.5'})`;
    });
    entry.addEventListener('mouseleave', () => {
        entry.style.background = `rgba(22,47,47,${rank <= highlightTopN ? '0.6' : '0.3'})`;
    });
    
    return entry;
}

/**
 * Create a standardized card entry with icon and text
 * @param {Object} data - Card data
 * @param {Object} options - Display options
 * @returns {HTMLElement}
 */
export function createItemEntry(data, {
    showIcon = true,
    primaryLabel = 'name',
    secondaryLabel = 'category',
    borderColor = 'rgba(255,255,255,0.1)',
    iconSize = '20px'
} = {}) {
    const { icon, name, category } = data;
    const entry = document.createElement('div');
    entry.style.cssText = `
        background: rgba(0,0,0,0.3);
        border: 1px solid ${borderColor};
        border-radius: 4px;
        padding: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: all 0.2s;
    `;
    
    if (showIcon && icon) {
        const iconDiv = document.createElement('div');
        iconDiv.style.cssText = `font-size: ${iconSize};`;
        iconDiv.innerText = icon;
        entry.appendChild(iconDiv);
    }
    
    const textDiv = document.createElement('div');
    textDiv.style.cssText = 'overflow: hidden; flex: 1;';
    
    const nameDiv = document.createElement('div');
    nameDiv.style.cssText = 'color: #fff; font-size: 12px; font-weight: bold; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
    nameDiv.innerText = name || data[primaryLabel] || 'Unknown';
    
    const catDiv = document.createElement('div');
    catDiv.style.cssText = 'color: #888; font-size: 10px;';
    catDiv.innerText = category || data[secondaryLabel] || '';
    
    textDiv.appendChild(nameDiv);
    textDiv.appendChild(catDiv);
    entry.appendChild(textDiv);
    
    // Hover effect
    entry.addEventListener('mouseenter', () => {
        entry.style.background = 'rgba(0,0,0,0.5)';
        entry.style.borderColor = 'rgba(255,255,255,0.2)';
    });
    entry.addEventListener('mouseleave', () => {
        entry.style.background = 'rgba(0,0,0,0.3)';
        entry.style.borderColor = borderColor;
    });
    
    return entry;
}

/**
 * Batch render multiple grids efficiently
 * @param {Array} gridConfigs - Array of { container, items, renderer, options }
 */
export function renderMultipleGrids(gridConfigs) {
    gridConfigs.forEach(({ container, items, renderer, options }) => {
        renderGrid(container, items, renderer, options);
    });
}
