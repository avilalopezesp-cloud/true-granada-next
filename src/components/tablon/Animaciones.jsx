'use client';

import { useEffect } from 'react';

// Animaciones de la portada (auditoría 16 dic, «que no sea plana»). GSAP + ScrollTrigger, ya en el proyecto.
// - El fondo de la página cambia de color al entrar en cada sección ([data-bg]).
// - Titulares [data-split] entran palabra a palabra.
// - «Cómo es una tarde»: en ordenador se fija y las 4 paradas pasan en horizontal; la Cabra avanza por la ruta.
// - Crew: las notas caen al tablón. Muro: las polaroids vuelan a su sitio. Aventuras: fotos que se destapan con parallax.
// - [data-tilt]: la tarjeta se inclina siguiendo el ratón.
// Con «reducir movimiento» no se hace nada y todo se ve quieto.
export default function Animaciones() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let limpiar = () => {};
    let vivo = true;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (!vivo) return;
      gsap.registerPlugin(ScrollTrigger);
      const raiz = document.querySelector('.pagina-negra');
      raiz?.classList.add('anim-on');

      // Titulares palabra a palabra (una sola vez por titular).
      document.querySelectorAll('[data-split]').forEach((h) => {
        if (h.dataset.hecho) return;
        h.dataset.hecho = '1';
        h.setAttribute('aria-label', h.textContent);
        h.innerHTML = h.textContent.split(' ').map((w) => `<span class="sw" aria-hidden="true"><span>${w}</span></span>`).join(' ');
      });

      const ctx = gsap.context(() => {
        // Titulares.
        gsap.utils.toArray('[data-split]').forEach((h) => {
          gsap.from(h.querySelectorAll('.sw > span'), { yPercent: 110, rotate: 4, duration: 0.9, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: h, start: 'top 85%' } });
        });

        const mm = gsap.matchMedia();

        // «Cómo es una tarde»: horizontal fijado en ordenador.
        mm.add('(min-width: 900px)', () => {
          const sec = document.querySelector('.ps-tarde');
          const track = sec?.querySelector('.ps-track');
          if (!track) return;
          const dist = () => Math.max(0, track.scrollWidth - innerWidth + 64);
          const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist() + innerHeight * 0.4}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
          tl.to(track, { x: () => -dist(), ease: 'none' }, 0)
            .fromTo('.ps-rail-fill', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
            .fromTo('.ps-rail-cabra', { left: '0%' }, { left: '100%', ease: 'none' }, 0);
          gsap.utils.toArray('.ps-tarde .ps-paso').forEach((li, i) => {
            gsap.fromTo(li.querySelector('.ps-foto img'), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, scrub: true } });
            gsap.from(li.querySelector('.ps-paso-txt'), { y: 40, opacity: 0, duration: 0.6, delay: i * 0.05, scrollTrigger: { trigger: li, containerAnimation: tl, start: 'left 85%' } });
          });
        });
        // En móvil: cada foto se destapa y la ruta se dibuja hacia abajo.
        mm.add('(max-width: 899px)', () => {
          gsap.utils.toArray('.ps-tarde .ps-paso').forEach((li) => {
            gsap.fromTo(li.querySelector('.ps-foto'), { clipPath: 'inset(18% 10% 18% 10% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'none', scrollTrigger: { trigger: li, start: 'top 90%', end: 'top 40%', scrub: true } });
            gsap.from(li.querySelector('.ps-paso-txt'), { y: 30, opacity: 0, duration: 0.6, scrollTrigger: { trigger: li, start: 'top 70%' } });
          });
          gsap.fromTo('.ps-rail-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.ps-track', start: 'top 70%', end: 'bottom 70%', scrub: true } });
          gsap.fromTo('.ps-rail-cabra', { top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: { trigger: '.ps-track', start: 'top 70%', end: 'bottom 70%', scrub: true } });
        });

        // Fondo que cambia de color por sección (después del fijado, para que cuente su espacio).
        const secciones = gsap.utils.toArray('[data-bg]');
        secciones.forEach((sec) => {
          ScrollTrigger.create({
            trigger: sec, start: 'top 55%', end: 'bottom 55%',
            onToggle: (st) => { if (st.isActive) gsap.to(raiz, { backgroundColor: sec.dataset.bg, duration: 0.7, ease: 'power2.out', overwrite: 'auto' }); },
          });
        });
        ScrollTrigger.create({ trigger: '.pt-week', start: 'top 55%', end: 'bottom 55%', onToggle: (st) => st.isActive && gsap.to(raiz, { backgroundColor: '#0e0c0a', duration: 0.7, overwrite: 'auto' }) });

        // Crew: las notas caen y se clavan al tablón.
        gsap.from('.ps-nota', { y: -140, rotate: (i) => [-14, 10, -8][i % 3], opacity: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.15, scrollTrigger: { trigger: '.ps-notas', start: 'top 80%' } });
        gsap.from('.ps-sellos i', { scale: 0, rotate: -40, duration: 0.5, ease: 'back.out(3)', stagger: 0.12, scrollTrigger: { trigger: '.ps-sellos', start: 'top 85%' } });

        // Muro: las polaroids vuelan desde fuera hasta su sitio.
        gsap.utils.toArray('.ps-polaroid').forEach((f, i) => {
          gsap.fromTo(f,
            { x: [-260, -90, 90, 260][i % 4], y: 220 + (i % 2) * 80, rotate: [-28, 18, -16, 24][i % 4], scale: 0.7, opacity: 0 },
            { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: '.ps-collage', start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
        });

        // Diseña: la tarjeta crece y la Cabra salta.
        gsap.fromTo('.ps-quiz', { scale: 0.86, borderRadius: 48 }, { scale: 1, borderRadius: 18, ease: 'none', scrollTrigger: { trigger: '.ps-quiz', start: 'top 95%', end: 'top 40%', scrub: true } });
        gsap.from('.ps-quiz-cabra img', { y: 120, rotate: -25, opacity: 0, duration: 1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.ps-quiz', start: 'top 60%' } });
        gsap.from('.ps-bocadillo', { scale: 0, transformOrigin: '20% 100%', duration: 0.5, ease: 'back.out(2.5)', delay: 0.5, scrollTrigger: { trigger: '.ps-quiz', start: 'top 60%' } });

        // Aventuras: foto que se destapa desde abajo + parallax dentro.
        gsap.utils.toArray('.ps-av-card').forEach((c, i) => {
          const foto = c.querySelector('.ps-foto');
          gsap.fromTo(foto, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut', delay: (i % 3) * 0.12, scrollTrigger: { trigger: c, start: 'top 85%' } });
          gsap.fromTo(foto.querySelector('img'), { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
          gsap.from(c.querySelectorAll('h3, p, .ps-btn'), { y: 24, opacity: 0, duration: 0.7, stagger: 0.08, delay: 0.3 + (i % 3) * 0.12, scrollTrigger: { trigger: c, start: 'top 85%' } });
        });

        // Cinta T.R.U.E.: se mueve al bajar.
        gsap.fromTo('.ps-cinta-in', { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger: { trigger: '.ps-cinta', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });

        // Parallax suave de fotos sueltas.
        gsap.utils.toArray('[data-parallax] img').forEach((img) => {
          gsap.fromTo(img, { yPercent: -10, scale: 1.2 }, { yPercent: 10, scale: 1.2, ease: 'none', scrollTrigger: { trigger: img.closest('[data-parallax]'), start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      // Tarjetas que se inclinan con el ratón (solo con ratón).
      const quitar = [];
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('[data-tilt]').forEach((el) => {
          const mover = (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(el, { rotateY: x * 10, rotateX: -y * 10, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
          };
          const salir = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' });
          el.addEventListener('pointermove', mover);
          el.addEventListener('pointerleave', salir);
          quitar.push(() => { el.removeEventListener('pointermove', mover); el.removeEventListener('pointerleave', salir); });
        });
      }

      // Las imágenes cargan tarde: recalcular posiciones cuando acaben.
      const refrescar = () => ScrollTrigger.refresh();
      addEventListener('load', refrescar);
      const t = setTimeout(refrescar, 1200);

      limpiar = () => { ctx.revert(); quitar.forEach((f) => f()); removeEventListener('load', refrescar); clearTimeout(t); raiz?.classList.remove('anim-on'); };
    })();
    return () => { vivo = false; limpiar(); };
  }, []);
  return null;
}
