import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Página no encontrada — TRUE Granada',
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className="flex min-h-screen items-center justify-center bg-ink px-7 text-center text-white">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-gold">404</p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] font-bold">Esta página no existe · Page not found</h1>
          <p className="mt-6 flex justify-center gap-6 text-[15px]">
            <Link href="/" className="text-gold underline">Ir al inicio</Link>
            <Link href="/en" className="text-gold underline">Go to the homepage</Link>
          </p>
        </div>
      </body>
    </html>
  );
}
