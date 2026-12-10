# AMAN TECH — Scroll Lab

An original, open-source collection of three scroll-led web experiments. Built to demonstrate real-time WebGL, scroll-synchronized motion, and editorial interaction patterns without copying another studio's source.

## Projects

- **AETHER / Object Study** — a procedural Three.js sculpture with scroll-driven camera choreography, pointer response, and progressive scene transitions.
- **CHROMA / Shader Study** — a custom GLSL surface whose color field and distortion respond to scroll progress.
- **FIELD NOTES / Kinetic Type** — a typographic editorial with a pinned horizontal chapter rail and accessible motion fallbacks.

These are original demonstration projects, not commissioned client work or claims of commercial deployment.

## Run

Serve this directory over HTTP (ES modules require a local/static server), then open `index.html`. No build step or API key is required.

The projects load pinned browser libraries from public CDNs:
- Three.js 0.170.0 (MIT)
- GSAP 3.12.5 and ScrollTrigger (GSAP standard distribution)
- Lenis 1.1.20 (MIT)

For offline or production use, vendor dependencies according to their own license terms and pin audited versions. CDN availability is not guaranteed.

## Accessibility and performance

- Semantic HTML and keyboard-accessible links.
- `prefers-reduced-motion` disables smooth scrolling and reduces motion choreography.
- WebGL is decorative and has a readable DOM fallback.
- Device pixel ratio is capped; rendering pauses when the page is hidden.
- The canvas never captures pointer input needed by page controls.

## License

Original project code in this folder is released under the MIT License. Third-party libraries remain under their respective licenses. See `LICENSE`.

## Inspiration and attribution

The implementation is original. The architecture follows public, documented integration patterns from [Lenis](https://github.com/darkroomengineering/lenis) and [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). No third-party website source, proprietary assets, or brand identity has been copied.

## Design research notes

The portfolio motion language was informed by the accessible free MotionSites prompt **3D Jack Portfolio** (oversized type, moving project ribbon, staggered reveals, and project storytelling). The reel in this repository is independently authored with original CSS-generated visuals and links to the three original experiments. Premium MotionSites entries were reviewed only as catalogue metadata where access was restricted; no locked prompt text, source code, or paid media was extracted or reproduced.
