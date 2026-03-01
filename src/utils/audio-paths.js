/**
 * resolveAudioUrls(filePath)
 * Produce an ordered list of normalized/encoded candidate URLs to try when loading an audio asset.
 * Accepts manifest values that may be relative paths, filenames, or already absolute.
 *
 * Examples:
 *  - "assets/audio/music/bgm.mp3" -> ["assets/audio/music/bgm.mp3","/assets/audio/music/bgm.mp3","/assets/audio/music/bgm.mp3" (encoded)]
 *  - "assets/audio/music/Polyverse_ The Warp Descent.mp3" -> ["assets/audio/music/Polyverse_ The Warp Descent.mp3", ...]
 */
export function resolveAudioUrls(filePath) {
    if (!filePath) return [];

    const candidates = new Set();

    // Raw as-provided
    candidates.add(filePath);

    // If it's just a filename (no slash), try under /assets/audio/music/
    try {
        const hasSlash = filePath.includes('/');
        const basename = filePath.split('/').pop();
        if (!hasSlash && basename) {
            candidates.add(`/assets/audio/music/${basename}`);
            candidates.add(`assets/audio/music/${basename}`);
        } else {
            // If path includes directories, also try a leading slash and the basename under assets/audio/music
            candidates.add(filePath.startsWith('/') ? filePath : `/${filePath}`);
            if (basename) {
                candidates.add(`/assets/audio/music/${basename}`);
                candidates.add(`assets/audio/music/${basename}`);
            }
        }
    } catch (e) {
        candidates.add(filePath);
    }

    // Normalize and encode each candidate; keep original unencoded as last fallback
    const urls = [];
    candidates.forEach(p => {
        try {
            // encodeURI preserves path separators while encoding spaces and other unsafe chars
            const encoded = encodeURI(p);
            if (!urls.includes(encoded)) urls.push(encoded);
        } catch (err) {
            if (!urls.includes(p)) urls.push(p);
        }
    });

    // Ensure at least one original form exists
    if (!urls.length) urls.push(filePath);

    return urls;
}