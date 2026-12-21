# Pepsi — The Pour Experience

An unofficial Aman Tech concept study, not commissioned by or affiliated with PepsiCo.

## Experience

A long-form scroll-controlled Three.js product sequence: bottle reveal, cap release, bottle tilt, curved cola stream, glass fill, sequential ice cubes, carbonation and final hero hold. One continuous progress value drives all 3D transformations, so scrolling upward reverses the sequence precisely rather than restarting an autoplay video.

## Run

Serve this folder from a static HTTPS host. No build step, server function, API key or paid generator is required. Three.js and fonts load from public CDNs.

## Assets and implementation

- `assets/studio.webp`: original generated studio background.
- Bottle, cap, cola core and label, stream, tumbler, liquid, ice cubes, carbonation and splash are assembled at runtime in Three.js.
- Responsive desktop/mobile camera and copy, touch-safe native scrolling, Arabic/English copy toggle, reduced-motion CSS, WebGL fallback.
