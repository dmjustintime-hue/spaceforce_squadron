/**
 * Rank Renderer Utility
 * Consolidates rank/medal/ribbon rendering logic used across ProfileController and CodexController.
 * Eliminates duplicate rendering code with consistent styling.
 */

/**
 * Render a medal/ribbon element for rank display
 * @param {number} index - Medal index (0-based)
 * @param {Object} options - Configuration options
 * @returns {HTMLElement} - Rendered ribbon element
 */
export function renderRibbon(index, { 
    useHueGradient = true, 
    colors = null,
    size = { width: '100%', height: '12px' }
} = {}) {
    const ribbon = document.createElement('div');
    
    if (useHueGradient) {
        // HSL gradient approach (used in ProfileController)
        const hue = (index * 70) % 360;
        ribbon.style.cssText = `
            width: ${size.width};
            height: ${size.height};
            background: linear-gradient(90deg, hsl(${hue},70%,50%) 0%, hsl(${hue},70%,80%) 50%, hsl(${hue},70%,50%) 100%);
            border: 1px solid #000;
            box-shadow: inset 0 0 2px rgba(255,255,255,0.3);
            border-radius: 1px;
        `;
    } else if (colors && colors.length > 0) {
        // Fixed color palette approach (used in CodexController)
        const color = colors[index % colors.length];
        ribbon.style.cssText = `
            width: ${size.width};
            height: ${size.height};
            background: ${color};
            border: 1px solid rgba(0,0,0,0.3);
            box-shadow: inset 0 0 1px rgba(255,255,255,0.2);
            border-radius: 1px;
        `;
    }
    
    return ribbon;
}

/**
 * Render a medal rack (grid of ribbons)
 * @param {number} count - Number of medals to render
 * @param {Object} options - Configuration options
 * @returns {HTMLElement} - Container with medal grid
 */
export function renderMedalRack(count, {
    gridCols = 4,
    gap = '4px',
    maxWidth = '160px',
    useHueGradient = true,
    colors = null
} = {}) {
    const rack = document.createElement('div');
    rack.style.cssText = `
        display: grid;
        grid-template-columns: repeat(${gridCols}, 1fr);
        gap: ${gap};
        max-width: ${maxWidth};
    `;
    
    for (let i = 0; i < count; i++) {
        const ribbon = renderRibbon(i, { useHueGradient, colors });
        rack.appendChild(ribbon);
    }
    
    return rack;
}

/**
 * Render campaign pins/badges
 * @param {number} count - Number of pins
 * @param {Object} options - Configuration
 * @returns {HTMLElement} - Container with pins
 */
export function renderCampaignPins(count, {
    gap = '6px',
    size = '10px'
} = {}) {
    const pinGroup = document.createElement('div');
    pinGroup.style.cssText = `
        display: flex;
        gap: ${gap};
        flex-wrap: wrap;
    `;
    
    for (let i = 0; i < count; i++) {
        const pin = document.createElement('div');
        pin.style.cssText = `
            width: ${size};
            height: ${size};
            border-radius: 50%;
            background: radial-gradient(circle at 30% 30%, #fff 0%, #ffd700 50%, #b8860b 100%);
            box-shadow: 0 1px 2px rgba(0,0,0,0.5);
        `;
        pinGroup.appendChild(pin);
    }
    
    return pinGroup;
}

/**
 * Render a complete rank display (title + patch + medals + pins)
 * @param {Object} rank - Rank data object
 * @param {Object} options - Display options
 * @returns {Object} - Object with render functions for each component
 */
export const RankRenderer = {
    /**
     * Update rank title element
     */
    updateTitle(element, rank) {
        if (!element) return;
        element.innerText = rank.title;
        element.style.color = rank.color;
    },
    
    /**
     * Update rank patch/icon element
     */
    updatePatch(element, rank) {
        if (!element) return;
        element.innerText = rank.patch;
        element.style.color = rank.color;
        element.style.textShadow = `0 0 15px ${rank.color}`;
    },
    
    /**
     * Update medals container
     */
    updateMedals(element, rank) {
        if (!element) return;
        element.innerHTML = '';
        
        if (rank.medals === 0) {
            element.innerHTML = '<span style="color:#444; font-size:10px;">NO MEDALS AWARDED</span>';
            return;
        }
        
        const rack = renderMedalRack(rank.medals, { useHueGradient: true });
        element.appendChild(rack);
    },
    
    /**
     * Update pins container
     */
    updatePins(element, rank) {
        if (!element) return;
        element.innerHTML = '';
        
        if (rank.pins === 0) {
            element.innerHTML = '<span style="color:#444; font-size:10px;">NO CAMPAIGN PINS</span>';
            return;
        }
        
        const pinGroup = renderCampaignPins(rank.pins);
        element.appendChild(pinGroup);
    }
};
