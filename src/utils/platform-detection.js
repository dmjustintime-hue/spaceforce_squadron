/**
 * Platform Detection & Feature Support Utility
 * Consolidates defensive checks and platform capability detection.
 * Eliminates scattered try/catch blocks and redundant feature checks.
 */

/**
 * Platform detection and logging
 */
const PlatformDetection = {
    // Browser detection
    isChrome: () => /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor),
    isFirefox: () => /Firefox/.test(navigator.userAgent),
    isSafari: () => /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent),
    isEdge: () => /Edg/.test(navigator.userAgent),
    
    // Device detection
    isMobile: () => /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
    isTablet: () => /iPad|Android(?!.*Mobile)/.test(navigator.userAgent),
    isDesktop: () => !this.isMobile() && !this.isTablet(),
    
    // OS detection
    isWindows: () => /Win/.test(navigator.platform),
    isMac: () => /Mac/.test(navigator.platform),
    isLinux: () => /Linux/.test(navigator.platform),
    isIOS: () => /iPhone|iPad|iPod/.test(navigator.userAgent),
    isAndroid: () => /Android/.test(navigator.userAgent)
};

/**
 * Feature detection and safe access
 */
export const Features = {
    // Web Worker support
    hasWebWorkers: () => typeof Worker !== 'undefined',
    
    // Service Worker support
    hasServiceWorker: () => 'serviceWorker' in navigator,
    
    // Fetch API support
    hasFetch: () => typeof fetch !== 'undefined',
    
    // LocalStorage support
    hasLocalStorage: () => {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    // WebGL support
    hasWebGL: () => {
        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('webgl') || canvas.getContext('webgl2');
            return !!ctx;
        } catch (e) {
            return false;
        }
    },
    
    // Fullscreen API support
    hasFullscreenAPI: () => {
        return document.fullscreenEnabled || 
               document.webkitFullscreenEnabled || 
               document.mozFullScreenEnabled;
    },
    
    // Gamepad API support
    hasGamepadAPI: () => !!navigator.getGamepads,
    
    // Geolocation API support
    hasGeolocation: () => 'geolocation' in navigator,
    
    // DeviceOrientation API support
    hasDeviceOrientation: () => 'ondeviceorientation' in window,
    
    // DeviceMotion API support
    hasDeviceMotion: () => 'ondevicemotion' in window,
    
    // Touch support
    hasTouch: () => {
        return (('ontouchstart' in window) ||
                (navigator.maxTouchPoints > 0) ||
                (navigator.msMaxTouchPoints > 0));
    },
    
    // Notification API support
    hasNotificationAPI: () => 'Notification' in window,
    
    // Camera/Microphone access
    hasMediaDevices: () => !!navigator.mediaDevices,
    
    // WebGL2 support
    hasWebGL2: () => {
        try {
            const canvas = document.createElement('canvas');
            return !!canvas.getContext('webgl2');
        } catch (e) {
            return false;
        }
    }
};

/**
 * Safe feature access with error handling
 */
export const SafeFeatures = {
    /**
     * Get localStorage safely
     * @param {string} key - Storage key
     * @param {any} defaultValue - Default if not available
     */
    getLocalStorage: (key, defaultValue = null) => {
        try {
            if (Features.hasLocalStorage()) {
                const value = localStorage.getItem(key);
                return value !== null ? JSON.parse(value) : defaultValue;
            }
        } catch (e) {
            console.warn('SafeFeatures: localStorage access failed', e);
        }
        return defaultValue;
    },
    
    /**
     * Set localStorage safely
     * @param {string} key - Storage key
     * @param {any} value - Value to store
     */
    setLocalStorage: (key, value) => {
        try {
            if (Features.hasLocalStorage()) {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            }
        } catch (e) {
            console.warn('SafeFeatures: localStorage write failed', e);
        }
        return false;
    },
    
    /**
     * Request fullscreen safely
     * @param {HTMLElement} element - Element to request fullscreen
     */
    requestFullscreen: (element) => {
        try {
            if (!element) return false;
            const req = element.requestFullscreen || 
                       element.webkitRequestFullscreen || 
                       element.mozRequestFullScreen;
            if (req) {
                req.call(element);
                return true;
            }
        } catch (e) {
            console.warn('SafeFeatures: Fullscreen request failed', e);
        }
        return false;
    },
    
    /**
     * Request notification permission safely
     */
    requestNotificationPermission: async () => {
        if (!Features.hasNotificationAPI()) {
            return 'denied';
        }
        
        try {
            const permission = Notification.permission;
            if (permission === 'granted') return 'granted';
            if (permission !== 'denied') {
                return await Notification.requestPermission();
            }
            return 'denied';
        } catch (e) {
            console.warn('SafeFeatures: Notification permission failed', e);
            return 'denied';
        }
    },
    
    /**
     * Get gamepad safely
     * @param {number} index - Gamepad index
     */
    getGamepad: (index = 0) => {
        try {
            if (Features.hasGamepadAPI()) {
                const gamepads = navigator.getGamepads();
                return gamepads[index] || null;
            }
        } catch (e) {
            console.warn('SafeFeatures: Gamepad access failed', e);
        }
        return null;
    },
    
    /**
     * Get geolocation safely
     */
    getGeolocation: (onSuccess, onError, options = {}) => {
        if (!Features.hasGeolocation()) {
            onError && onError(new Error('Geolocation not supported'));
            return;
        }
        
        try {
            navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
        } catch (e) {
            onError && onError(e);
        }
    }
};

/**
 * Get platform information
 */
export function getPlatformInfo() {
    return {
        browser: {
            chrome: PlatformDetection.isChrome(),
            firefox: PlatformDetection.isFirefox(),
            safari: PlatformDetection.isSafari(),
            edge: PlatformDetection.isEdge()
        },
        device: {
            mobile: PlatformDetection.isMobile(),
            tablet: PlatformDetection.isTablet(),
            desktop: PlatformDetection.isDesktop()
        },
        os: {
            windows: PlatformDetection.isWindows(),
            mac: PlatformDetection.isMac(),
            linux: PlatformDetection.isLinux(),
            ios: PlatformDetection.isIOS(),
            android: PlatformDetection.isAndroid()
        },
        features: {
            webGL: Features.hasWebGL(),
            webGL2: Features.hasWebGL2(),
            webWorkers: Features.hasWebWorkers(),
            serviceWorker: Features.hasServiceWorker(),
            fetch: Features.hasFetch(),
            localStorage: Features.hasLocalStorage(),
            touch: Features.hasTouch(),
            gamepad: Features.hasGamepadAPI(),
            geolocation: Features.hasGeolocation(),
            deviceOrientation: Features.hasDeviceOrientation(),
            deviceMotion: Features.hasDeviceMotion(),
            notification: Features.hasNotificationAPI(),
            mediaDevices: Features.hasMediaDevices()
        }
    };
}

/**
 * Export platform detection object for direct access
 */
export default PlatformDetection;
