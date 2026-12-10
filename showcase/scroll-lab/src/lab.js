import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#hero-scene');
const revealItems = document.querySelectorAll('.reveal');

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (!reduced && window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  gsap.to(revealItems, { opacity: 1, y: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15 });
  gsap.utils.toArray('.project-card').forEach((card) => {
    gsap.from(card.querySelector('.project-art'), {
      scale: .94, opacity: 0, duration: 1,
      scrollTrigger: { trigger: card, start: 'top 82%', once: true }
    });
  });
} else {
  revealItems.forEach((item) => { item.style.opacity = 1; item.style.transform = 'none'; });
}

if (canvas && !reduced && !/Mobi|Android/i.test(navigator.userAgent)) {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, canvas.clientWidth / canvas.clientHeight, .1, 100);
    camera.position.set(0, 0, 8);
    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.TorusKnotGeometry(1.15, .28, 180, 24, 2, 5);
    const material = new THREE.MeshPhysicalMaterial({ color: 0xc6f36a, metalness: .72, roughness: .18, clearcoat: 1, clearcoatRoughness: .08, wireframe: false });
    const knot = new THREE.Mesh(geometry, material);
    group.add(knot);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, .008, 8, 180), new THREE.MeshBasicMaterial({ color: 0xc6f36a, transparent: true, opacity: .4 }));
    ring.rotation.x = 1.1;
    group.add(ring);
    const light = new THREE.PointLight(0xe8ffd0, 65, 20);
    light.position.set(3, 3, 4);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x91a38b, 1.2));
    const pointer = { x: 0, y: 0 };
    window.addEventListener('pointermove', (event) => {
      pointer.x = (event.clientX / innerWidth - .5) * .6;
      pointer.y = (event.clientY / innerHeight - .5) * .4;
    }, { passive: true });
    let progress = 0;
    if (window.gsap && window.ScrollTrigger) {
      gsap.to({ value: 0 }, { value: 1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }, onUpdate() { progress = this.targets()[0].value; } });
    }
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(canvas);
    let frame = 0;
    const render = () => {
      if (document.hidden) { frame = requestAnimationFrame(render); return; }
      group.rotation.y += .002;
      group.rotation.x += (pointer.y + progress * .55 - group.rotation.x) * .025;
      group.rotation.z += (pointer.x - group.rotation.z) * .02;
      camera.position.z = 8 - progress * 1.1;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    render();
    document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(frame); else render(); });
  } catch (error) {
    console.warn('WebGL scene unavailable; the editorial fallback remains active.', error);
  }
}
