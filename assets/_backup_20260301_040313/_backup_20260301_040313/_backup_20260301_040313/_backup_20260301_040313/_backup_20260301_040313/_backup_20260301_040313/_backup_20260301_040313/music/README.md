This folder groups music assets and provides a small manifest (tracks.json) for the UI/audio systems.

- tracks.json: index of available music tracks with metadata (id, title, file path, loop, volume).
- Use the manifest to enumerate or swap tracks in src/audio.js or UI modules.

Existing files referenced:
- /assets/music/bgm.mp3 (already present)
- /Polyverse_ The Warp Descent.mp3 (project root, referenced as warp theme)

To use programmatically:
fetch('/assets/music/tracks.json').then(r => r.json()).then(data => { /* use data.tracks */ });