/**
 * Image Optimization Utilities
 * Provides helpers for loading optimized images with modern formats
 */

/**
 * Creates an optimized image element with modern format support
 * @param {Object} options - Image configuration
 * @returns {HTMLElement} - Picture or img element
 */
export function createOptimizedImage({ 
    src, 
    alt = '', 
    width, 
    height,
    sizes = '100vw',
    lazy = true,
    className = ''
}) {
    // If we have a base path, create picture element with format variants
    const basePath = src.replace(/\.(png|jpg|jpeg)$/i, '');
    const ext = src.match(/\.(png|jpg|jpeg)$/i)?.[1] || 'png';
    
    const picture = document.createElement('picture');
    
    // AVIF source (best compression)
    const avifSource = document.createElement('source');
    avifSource.type = 'image/avif';
    avifSource.srcset = `${basePath}.avif`;
    if (sizes) avifSource.sizes = sizes;
    picture.appendChild(avifSource);
    
    // WebP source (good compression, wide support)
    const webpSource = document.createElement('source');
    webpSource.type = 'image/webp';
    webpSource.srcset = `${basePath}.webp`;
    if (sizes) webpSource.sizes = sizes;
    picture.appendChild(webpSource);
    
    // Fallback img element
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    if (width) img.width = width;
    if (height) img.height = height;
    if (lazy) img.loading = 'lazy';
    if (className) img.className = className;
    
    // Add srcset for responsive sizing if width provided
    if (width) {
        const srcset = [
            `${src} 1x`,
            `${basePath}@2x.${ext} 2x`,
            `${basePath}@3x.${ext} 3x`
        ].join(', ');
        img.srcset = srcset;
    }
    
    picture.appendChild(img);
    return picture;
}

/**
 * Loads a texture with format preference
 * @param {string} path - Base path without extension
 * @returns {Promise<string>} - URL of best supported format
 */
export async function loadOptimizedTexture(path) {
    const formats = [
        { ext: 'avif', type: 'image/avif' },
        { ext: 'webp', type: 'image/webp' },
        { ext: 'png', type: 'image/png' }
    ];
    
    for (const format of formats) {
        const url = `${path}.${format.ext}`;
        try {
            const response = await fetch(url, { method: 'HEAD' });
            if (response.ok) {
                return url;
            }
        } catch (e) {
            continue;
        }
    }
    
    // Fallback to original path
    return `${path}.png`;
}

/**
 * Creates properly sized srcset for an image
 * @param {string} basePath - Base image path without extension
 * @param {string} ext - File extension
 * @param {number[]} widths - Array of widths to generate
 * @returns {string} - srcset string
 */
export function createSrcSet(basePath, ext, widths = [400, 800, 1200, 1600]) {
    return widths.map(w => `${basePath}-${w}w.${ext} ${w}w`).join(', ');
}

/**
 * Preloads critical images
 * @param {string[]} urls - Array of image URLs to preload
 */
export function preloadImages(urls) {
    urls.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = url;
        
        // Add type hint for modern formats
        if (url.endsWith('.avif')) link.type = 'image/avif';
        else if (url.endsWith('.webp')) link.type = 'image/webp';
        
        document.head.appendChild(link);
    });
}

/**
 * Compresses and optimizes image metadata
 * @param {string} url - Image URL
 * @param {string} description - SEO-friendly description
 * @returns {Object} - Optimized image metadata
 */
export function getImageMetadata(url, description) {
    return {
        url,
        alt: description,
        title: description,
        loading: 'lazy',
        decoding: 'async'
    };
}