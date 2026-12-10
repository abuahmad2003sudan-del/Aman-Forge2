import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const canvas = document.querySelector('#shader-scene');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
try {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uProgress: { value: 0 }, uResolution: { value: new THREE.Vector2(innerWidth, innerHeight) } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }`,
    fragmentShader: `precision highp float; varying vec2 vUv; uniform float uTime; uniform float uProgress; uniform vec2 uResolution;
      void main(){ vec2 p=(vUv-.5)*vec2(uResolution.x/uResolution.y,1.0); float t=uTime*.22+uProgress*2.4;
      float wave=sin(p.x*3.0+t)+cos(p.y*4.0-t*.7)+sin(length(p)*8.0-t*1.4);
      float glow=smoothstep(-1.4,2.2,wave); vec3 a=vec3(.12,.08,.28); vec3 b=vec3(.95,.38,.48); vec3 c=vec3(.42,.88,.69);
      vec3 color=mix(a,b,glow); color=mix(color,c,smoothstep(.25,1.7,wave+uProgress*.7));
      float vignette=smoothstep(1.2,.1,length(p)); color*=vignette; gl_FragColor=vec4(color,1.0); }`
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
  let progress = 0;
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.15 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    const state = { value: 0 };
    gsap.to(state, { value: 1, ease: 'none', scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: true }, onUpdate: () => { progress = state.value; } });
  }
  const resize = () => { renderer.setSize(innerWidth, innerHeight); material.uniforms.uResolution.value.set(innerWidth, innerHeight); };
  addEventListener('resize', resize);
  const clock = new THREE.Clock();
  let frame = 0;
  const render = () => {
    if (document.hidden) return;
    material.uniforms.uTime.value = reduced ? 0 : clock.getElapsedTime();
    material.uniforms.uProgress.value = progress;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  };
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); if (!document.hidden) render(); });
  render();
} catch (error) {
  console.warn('Shader unavailable; editorial copy remains readable.', error);
}
