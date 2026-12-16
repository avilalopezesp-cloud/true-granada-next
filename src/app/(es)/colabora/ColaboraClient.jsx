'use client';

import { useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { whatsappLink } from '@/lib/whatsapp';
import '@/components/tablon/secciones.css';

const TIPOS = ['Hostel', 'Otro alojamiento turístico', 'Bar o restaurante', 'Taller', 'Otra cosa'];

export default function ColaboraClient() {
  const [f, setF] = useState({ nombre: '', tipo: TIPOS[0], mensaje: '' });
  const [hecho, setHecho] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function enviar(e) {
    e.preventDefault();
    if (!f.nombre.trim()) return;
    // Se guarda en la bandeja del panel (solo nombre y tipo) y se abre WhatsApp con todo escrito.
    fetch('/api/solicitudes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ nombre: f.nombre, tipo: f.tipo }) }).catch(() => {});
    const msg = `Hola TRUE, quiero colaborar con vosotros.\nNegocio: ${f.nombre}\nTipo: ${f.tipo}${f.mensaje.trim() ? `\n${f.mensaje.trim()}` : ''}`;
    window.open(whatsappLink(msg), '_blank', 'noopener');
    setHecho(true);
  }

  return (
    <div className="pagina-negra">
      <Nav />
      <main className="ps ps-colabora-pag">
        <p className="ps-ante">Colabora con TRUE</p>
        <h1 className="ps-h2">¿Tienes un alojamiento, un bar o un taller en Granada?</h1>
        <p className="ps-lead">Traemos gente de todo el mundo a Granada en grupos pequeños. Si crees que podemos hacer algo juntos, cuéntanos quién eres y te escribimos.</p>
        {hecho ? (
          <p className="ps-lead" role="status">Gracias. Se ha abierto WhatsApp con tu mensaje; si no, escríbenos a info@betrue.es.</p>
        ) : (
          <form className="ps-form" onSubmit={enviar}>
            <label>Nombre del negocio<input required value={f.nombre} onChange={set('nombre')} autoComplete="organization" /></label>
            <label>Qué tienes
              <select value={f.tipo} onChange={set('tipo')}>{TIPOS.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
            <label>Cuéntanos un poco (opcional)<textarea rows={4} value={f.mensaje} onChange={set('mensaje')} /></label>
            <button type="submit" className="ps-btn main">Enviar por WhatsApp</button>
            <p className="ps-nota-form">Se abre WhatsApp con tu mensaje escrito. No guardamos tu teléfono ni tu email.</p>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
