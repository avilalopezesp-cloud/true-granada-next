'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

// La Cabra recorre una ruta punteada mientras bajas por la página: la ruta se
// va pintando de naranja detrás de ella y la cabra mira hacia donde va.
// Con «reducir movimiento» se queda quieta a mitad del camino.
export default function CabraCamino({ className = '', inicio = 0.05, fin = 0.95 }) {
  const caja = useRef(null);
  const cabra = useRef(null);
  const traza = useRef(null);

  useEffect(() => {
    const el = caja.current;
    const c = cabra.current;
    const t = traza.current;
    if (!el || !c || !t) return;
    const quieta = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ultimo = 0;
    let parar;
    let pedido = false;

    const colocar = () => {
      pedido = false;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando la franja entra por abajo, 1 cuando sale por arriba
      let p = quieta ? 0.5 : (vh - r.top) / (vh + r.height);
      p = Math.min(1, Math.max(0, (p - inicio) / (fin - inicio)));
      const ancho = el.clientWidth - c.offsetWidth;
      c.style.transform = `translateX(${p * ancho}px)`;
      t.style.width = `${p * ancho + c.offsetWidth / 2}px`;
      if (quieta) return;
      const dir = p >= ultimo ? 1 : -1;
      if (p !== ultimo) {
        c.firstChild.style.setProperty('--dir', dir);
        c.classList.add('andando');
        clearTimeout(parar);
        parar = setTimeout(() => c.classList.remove('andando'), 180);
      }
      ultimo = p;
    };
    const alMover = () => {
      if (!pedido) { pedido = true; requestAnimationFrame(colocar); }
    };

    colocar();
    if (quieta) return;
    window.addEventListener('scroll', alMover, { passive: true });
    window.addEventListener('resize', alMover);
    return () => {
      window.removeEventListener('scroll', alMover);
      window.removeEventListener('resize', alMover);
      clearTimeout(parar);
    };
  }, [inicio, fin]);

  return (
    <div ref={caja} aria-hidden="true" className={`cabra-camino relative h-[64px] ${className}`}>
      <span className="absolute inset-x-0 bottom-[14px] h-[3px] raya-punteada opacity-40" />
      <span ref={traza} className="absolute bottom-[14px] left-0 h-[3px] w-0 raya-punteada" />
      <span ref={cabra} className="absolute bottom-[10px] left-0 block h-[54px] w-[54px] will-change-transform">
        <span className="cabra-cuerpo block h-full w-full">
          <Image src="/images/true-goat-160.png" alt="" width={108} height={108} sizes="54px" className="h-full w-full" />
        </span>
      </span>
    </div>
  );
}
