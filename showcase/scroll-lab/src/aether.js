import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const canvas = document.querySelector('#object-scene');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
try {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, .1, 100);
  camera.position.set(0, 0, 7);
  const subject = new THREE.Group();
  scene.add(subject);
  subject.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 3), new THREE.MeshPhysicalMaterial({ color: 0xb5d7a0, metalness: .7, roughness: .16, clearcoat: 1 })));
  subject.add(new THREE.Mesh(new THREE.TorusKnotGeometry(.72, .13, 160, 18, 2, 3), new THREE.MeshStandardMaterial({ color: 0xe4f2d7, metalness: .8, roughness: .22, wireframe: true })));
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(2.1, .009, 8, 180), new THREE.MeshBasicMaterial({ color: 0xc6f36a, transparent: true, opacity: .6 }));
  orbit.rotation.set(1.1, .3, .4);
  subject.add(orbit);
  const light = new THREE.PointLight(0xc6f36a, 75, 20);
  light.position.set(3, 3, 4);
  scene.add(light, new THREE.AmbientLight(0x8fa899, 1.1));
  let progress = 0;
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    const state = { value: 0 };
    gsap.to(state, { value: 1, ease: 'none', scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: true }, onUpdate: () => { progress = state.value; } });
  }
  const resize = () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); };
  addEventListener('resize', resize);
  let frame = 0;
  const render = () => {
    if (document.hidden) return;
    subject.rotation.y = .2 + progress * 2.2;
    subject.rotation.x = .15 + progress * .9;
    subject.scale.setScalar(1 - progress * .12);
    camera.position.z = 7 - progress * 1.4;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  };
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); if (!document.hidden) render(); });
  render();
} catch (error) {
  console.warn('WebGL unavailable; text remains readable.', error);
}
