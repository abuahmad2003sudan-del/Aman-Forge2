const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 if(!reduced&&window.Lenis){const lenis=new Lenis({duration:1.05});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
 const rail=document.querySelector('.rail');
 if(rail&&!reduced&&innerWidth>700){gsap.to(rail,{x:()=>-(rail.scrollWidth-innerWidth*.8),ease:'none',scrollTrigger:{trigger:'.rail-section',start:'top top',end:()=>'+='+rail.scrollWidth,pin:true,scrub:1,invalidateOnRefresh:true}})}
 gsap.utils.toArray('.statement h2,.type-end h2').forEach(el=>gsap.from(el,{y:60,opacity:0,duration:1,scrollTrigger:{trigger:el,start:'top 82%',once:true}}));
}
