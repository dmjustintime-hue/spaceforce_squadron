/**
 * Parse effect percentage helpers
 * parseEffectPercent(effectString, keyword, defaultPercent = 20)
 * - Returns a numeric percentage (e.g. 25 for "25%"), or defaultPercent when keyword present but no number found,
 *   or 0 when keyword not present.
 */
export function parseEffectPercent(effectString = '', keyword = '', defaultPercent = 20) {
    if (!effectString || !keyword) return 0;
    if (!effectString.includes(keyword)) return 0;
    const match = effectString.match(/([+-]?\d+)%/);
    if (match) return parseInt(match[1], 10);
    return defaultPercent;
}