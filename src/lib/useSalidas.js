'use client';

import { useEffect, useState } from 'react';
import { salidasAbiertas, salidasEjemplo } from '@/data/salidas';

// Salidas abiertas desde la base de datos (/api/salidas); con ?demo=1, las de ejemplo.
export function useSalidas(demo) {
  const [lista, setLista] = useState([]);
  useEffect(() => {
    let vivo = true;
    if (demo) { setLista(salidasAbiertas(salidasEjemplo())); return () => { vivo = false; }; }
    fetch('/api/salidas', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : [])).then((x) => { if (vivo) setLista(salidasAbiertas(x)); }).catch(() => {});
    return () => { vivo = false; };
  }, [demo]);
  return lista;
}
