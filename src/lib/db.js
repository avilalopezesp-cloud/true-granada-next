import { getCloudflareContext } from '@opennextjs/cloudflare';

// D1 de TRUE (binding DB en wrangler.jsonc) y variables del Worker.
export async function cf() {
  const { env } = await getCloudflareContext({ async: true });
  return env;
}
export async function getDB() {
  return (await cf()).DB;
}

export const json = (datos, status = 200) => Response.json(datos, { status, headers: { 'Cache-Control': 'no-store' } });

// Salidas abiertas con los apuntados reales: los de fuera + personas de reservas confirmadas.
export async function salidasAbiertasDB(db, { todas = false } = {}) {
  const { results } = await db.prepare(`
    SELECT s.*, s.apuntados_fuera + COALESCE((SELECT SUM(r.personas) FROM reservas r WHERE r.salida_id = s.id AND r.estado = 'confirmada'), 0) AS apuntados,
           (SELECT COUNT(*) FROM reservas r WHERE r.salida_id = s.id AND r.estado = 'nueva') AS por_confirmar
    FROM salidas s
    WHERE ${todas ? "s.fecha >= date('now','-60 day')" : "s.estado = 'abierta' AND s.fecha >= date('now')"}
    ORDER BY s.fecha, s.franja`).all();
  return results;
}
