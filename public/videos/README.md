# AVERO Silent Background Video Assets

Place optional muted MP4 beauty salon videos inside this directory:

- `public/videos/hero-beauty.mp4` — Desktop full-screen silent hero loop.
- `public/videos/hero-beauty-mobile.mp4` — Optional vertical mobile-optimized hero loop (automatically falls back to `hero-beauty.mp4` or portrait poster cinema).
- `public/videos/transformation-beauty.mp4` — Desktop full-width silent beauty transformation loop.
- `public/videos/transformation-beauty-mobile.mp4` — Optional vertical mobile transformation loop.

All `<video>` elements in `src/components/CinematicBackgroundVideo.jsx` strictly enforce `autoPlay`, `muted`, `loop`, `playsInline`, zero audio volume, and no controls, with automatic static poster fallback on reduced-motion or mobile Save-Data connections.
