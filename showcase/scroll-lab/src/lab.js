import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas=document.querySelector('#hero-scene');
const cursor=document.querySelector('.cursor');
const canRender=canvas&&window.matchMedia('(min-width: 761px)').matches&&!reduced;
if(cursor&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 window.addEventListener('pointermove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';},{passive:true});
 document.querySelectorAll('.work-card,.pill,.contact-link').forEach(el=>{el.addEventListener('pointerenter',()=>cursor.classList.add('on'));el.addEventListener('pointerleave',()=>cursor.classList.remove('on'));});
}
if(canRender){
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(0,0,8);
 const geometry=new THREE.IcosahedronGeometry(1.65,5);
 const material=new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0},uPointer:{value:new THREE.Vector2()},uColorA:{value:new THREE.Color('#c58e69')},uColorB:{value:new THREE.Color('#253b36')}},
  vertexShader:`varying vec3 vPos; varying vec3 vNormal; uniform float uTime; uniform vec2 uPointer;
  void main(){vPos=position;vNormal=normal;vec3 p=position;float wave=sin(p.y*2.1+uTime*.55)*.075+cos(p.x*2.4-uTime*.3)*.055;p+=normal*wave;p.x+=uPointer.x*.12*normal.y;p.y+=uPointer.y*.12*normal.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec3 vPos;varying vec3 vNormal;uniform float uTime;uniform vec3 uColorA;uniform vec3 uColorB;
  void main(){vec3 n=normalize(vNormal);float fres=pow(1.-max(dot(n,vec3(0.,0.,1.)),0.),2.2);float bands=.5+.5*sin(vPos.y*3.4+uTime*.35+vPos.x*2.);vec3 col=mix(uColorB,uColorA,bands*.45+fres*.8);float light=max(dot(n,normalize(vec3(-.5,.8,1.))),0.);col*=.38+light*.9;col+=fres*vec3(.35,.18,.1);gl_FragColor=vec4(col,.88);}`
 });
 const mesh=new THREE.Mesh(geometry,material);mesh.position.set(2.2,.1,0);scene.add(mesh);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.15,.006,4,180),new THREE.MeshBasicMaterial({color:'#c58e69',transparent:true,opacity:.55}));ring.position.copy(mesh.position);ring.rotation.set(1.08,.2,-.3);scene.add(ring);
 const pointer=new THREE.Vector2();window.addEventListener('pointermove',e=>{pointer.x=(e.clientX/innerWidth-.5)*2;pointer.y=-(e.clientY/innerHeight-.5)*2;},{passive:true});
 const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/Math.max(1,h);camera.updateProjectionMatrix();};resize();window.addEventListener('resize',resize);
 let raf=0,visible=true;const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible)cancelAnimationFrame(raf);else frame();});observer.observe(canvas);
 const frame=()=>{if(!visible)return;material.uniforms.uTime.value=performance.now()*.001;material.uniforms.uPointer.value.lerp(pointer,.035);mesh.rotation.y+=.0018;mesh.rotation.x=Math.sin(performance.now()*.00025)*.001;ring.rotation.z+=.0006;renderer.render(scene,camera);raf=requestAnimationFrame(frame);};frame();
}
if(!reduced&&window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 if(window.Lenis){const lenis=new Lenis({duration:1.15,smoothWheel:true,syncTouch:false});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
 gsap.utils.toArray('.hero h1 span').forEach((el,i)=>gsap.from(el,{y:90,opacity:0,duration:1.15,delay:.12*i,ease:'power4.out'}));
 gsap.utils.toArray('.manifesto-copy,.work-intro h2,.capabilities h2,.approach h2,.contact h2').forEach(el=>gsap.from(el,{y:70,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 82%'}}));
 gsap.utils.toArray('.work-card,.cap-list article,.steps article').forEach((el,i)=>gsap.from(el,{y:45,opacity:0,duration:.8,delay:(i%3)*.08,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 gsap.to('.cinema-art',{scale:1.35,rotation:18,ease:'none',scrollTrigger:{trigger:'.cinema',start:'top bottom',end:'bottom top',scrub:1}});
}
