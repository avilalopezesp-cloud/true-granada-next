import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Portada from '@/components/inicio/Portada';
import ExperienciasLista from '@/components/inicio/ExperienciasLista';
import PlazaLargaMap from '@/components/PlazaLargaMap';
import { AsiEsUnaSalida, EntradaDisena, TrueCrew, PruebaSocial, WinterEscape, QuienesSomos } from '@/components/inicio/Secciones';

export const metadata = {
  title: 'TRUE Granada: rutas en e-bike por el Albaicín con gente de todo el mundo',
  description:
    'Granada en e-bike desde Plaza Larga, con guía local y grupos pequeños. Tú eliges las paradas. Desde 45 € por persona, e-bike y casco incluidos. También barranquismo y vía ferrata.',
};

export default function Inicio() {
  return (
    <div className="pagina-negra">
      <Nav transparente />
      <main>
        <Portada />
        <AsiEsUnaSalida />
        <EntradaDisena />
        <div className="claro claro-papel">
          <ExperienciasLista />
        </div>
        <PruebaSocial />
        <TrueCrew />
        <WinterEscape />
        <PlazaLargaMap />
        <QuienesSomos />
      </main>
      <Footer />
    </div>
  );
}
