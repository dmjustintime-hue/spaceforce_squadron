# Video Assets

This folder contains video files for splash screens, cutscenes, tutorials, or promotional content.

## Files

- `Digen_video_1766702592239.mp4` - Dynamic generated video asset
- `Digen_video_1766700643634.mp4` - Dynamic generated video asset
- `-is.mp4` - Video file

## Usage

To reference a video in HTML:
```html
<video controls width="320" height="240">
  <source src="assets/videos/Digen_video_1766702592239.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>
```

For Three.js or canvas-based playback, load via texture or canvas API as needed.

## Notes

- Keep video file sizes optimized for web (consider comp compression/codec).
- Use WebM or H.264 MP4 for broad browser support.
