# Pepsi — The Pour Experience

An unofficial Aman Tech concept study, not commissioned by or affiliated with PepsiCo.

## Experience

A long-form scroll-controlled Three.js product sequence: bottle reveal, cap release, bottle tilt, curved cola stream, glass fill, sequential ice cubes, carbonation and final hero hold. One continuous scroll-progress value drives all transformations, so scrolling upward reverses the sequence precisely rather than restarting an autoplay video.

## Run

Serve `index.html` from any static HTTPS host. No build step, server function, API key, product-image API or paid generator is required. Three.js and fonts load from public CDNs.

## Implementation

- Three.js bottle shell, cola core and label, detached cap, curved liquid stream, crystal tumbler, liquid surface, four ice cubes, bubbles and splash droplets.
- Responsive desktop/mobile camera and copy, touch-safe native scrolling, Arabic/English copy toggle, reduced-motion CSS and WebGL fallback.
- The background is generated from CSS lighting gradients; the 3D product scene is constructed at runtime.
