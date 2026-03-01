# Performance Improvement Addendum — Automated Scan

Date: 2026-02-16
Source: Automated Codebase Scan

This addendum collects concise, actionable performance opportunities discovered by scanning the repository, prioritized for low-risk quick wins and higher-impact refactors.

Top Findings (quick actionables)
- Replace frequent per-spawn geometry.clone() and material.clone() calls with pooled geometries/materials or instanced meshes (bullets, particles, coins, powerups, small enemies).
- Reduce heavy GLTF loads on open/close flows by caching loaded models (s.gltf, interceptor.glb) and reusing cloned scenes processed once by loadAndPrepare (avoid full load each preview/open).
- Move occasional expensive async/await + fetch invocations (tracks.json, market seeding, templates) off the render-critical path — prefetch during idle and show placeholders to avoid blocking UI.
- Replace innerHTML for user content (logs, comments) with DOM text nodes + DOMPurify when rendering raw_content to avoid layout thrash and XSS; avoid large synchronous innerHTML updates inside loops.
- Object pooling: increase pool sizes and warm pools at startup for bullets, enemy bullets, explosion particles and avoid creating/destroying Mesh objects during active frames.
- Move non-critical spawn decision math and expensive string/JSON operations (snapshot key creation, market filters) into short-running worker tasks or throttle/debounce their invocation to avoid frame stalls.
- Limit scene.add/remove churn: reuse off-screen meshes instead of removing/creating for recycled entities (coins, powerups, standard enemies).
- Audio: normalize track path resolution once (resolveAudioUrls already exists) and delay heavy decode of long music tracks until after user interaction + idle time to prevent main-thread stalls at startup.
- Network/DB writes: batch multiple related writes (purchase flow, session save) and use optimistic UI with background reconciliation to prevent synchronous waits during gameplay.
- Presence smoothing: add a short grace-window (3–8s) before destroying remote ship meshes to hide transient network jitter and reduce thrash.

Medium-term Refactors (higher impact)
- Convert explosion/coin particle system to InstancedMesh or GPU shader-driven particle system to massively reduce draw calls.
- Convert frequent small geometries (bullet capsule, small particle planes) into InstancedMesh pools with dynamic attributes for transform/color.
- Centralize material factories and reuse shared materials with parameterized uniforms (emissiveIntensity) rather than cloning heavy physical materials per mesh.
- Add a deterministic PRNG for spawn scheduling during a session (seeded), allowing testable, repeatable spawn timing and easier debugging/benchmarking.

Suggested Immediate Tasks (first sprint)
1. Implement pooled reuse for bullets and enemyBullets (increase initial Pool sizes, warm on init).
2. Cache loaded GLTF models from loadAndPrepare and reuse prepared clones to avoid repeated loader.loadAsync calls.
3. Replace innerHTML loops for logs/comments with sanitized DOM creation and incremental appends.
4. Defer music decode for non-critical tracks until after UI init and user gesture (use startMusic after UI is visible).
5. Add a 5s presence grace before removing remoteShips in MultiplayerManager.syncRemotePilots().

Notes
- Many of these items are low-risk, offering clear FPS and GC improvements.
- Prioritize pooling & instancing first for largest runtime wins on lower-end mobile devices.
- The repository already contains utilities (Pool, WorkerPool, Perf) that can be leveraged to implement these recommendations quickly.

End of addendum.