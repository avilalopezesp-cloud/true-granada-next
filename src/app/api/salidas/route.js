import { getDB, json, salidasAbiertasDB } from '@/lib/db';

// Público: salidas abiertas con apuntados reales (para /disena y /crew).
export async function GET() {
  const filas = await salidasAbiertasDB(await getDB());
  return json(filas.filter((s) => s.apuntados < s.plazas).map(({ id, fecha, franja, hora, plan, plazas, minimo, apuntados }) => ({ id, fecha, franja, hora, plan, plazas, minimo, apuntados, confirmado: true })));
}
