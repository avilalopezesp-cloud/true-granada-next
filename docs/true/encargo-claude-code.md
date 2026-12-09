# Encargo para Claude Code · Web TRUE (fase 1)

9 de diciembre de 2026 · Mandato M-016 · Repo: agencia

## Antes de pegar el prompt

Pon estos archivos dentro del repo, en una carpeta `docs/true/`. Puedes descargarlos de los archivos del proyecto:

| Archivo | Para qué |
|---|---|
| `plano/plano-web.html` | **La base.** Estructura, textos y comportamiento de la página, el cuestionario y el panel |
| `01-plan-web.md` | Qué es la web y qué entra en la fase 1 |
| `02-cuestionario.md` | El cuestionario pantalla a pantalla |
| `03-datos-y-marca.md` | Datos, precios, agenda, colores y fuentes |
| `04-referencia-visual.md` | Qué estilo copiar y qué no |
| `diseno/prototipo-animado/` (toda la carpeta) | La apertura animada, las historias con vídeo y los billetes que ya gustan. Lleva también los vídeos y la Cabra |

---

## Prompt (copiar desde aquí)

```
Mandato M-016 · Web TRUE Granada Experiences, fase 1.

Objetivo: construir la web real a partir del plano aprobado, publicada en el subdominio de pruebas https://adventure.truelabstudio.es/. La web antigua, betrue.es, no se toca.

Lee primero, en este orden: docs/true/01-plan-web.md, docs/true/plano/plano-web.html (ábrelo en el navegador y recorre las 3 pestañas), docs/true/02-cuestionario.md, docs/true/03-datos-y-marca.md, docs/true/04-referencia-visual.md y docs/true/prototipo-animado/index.html.
Después mira lo que hay ahora en adventure.truelabstudio.es y en su código (todas las páginas, también /disena) y dime qué reaprovechas y qué rehaces, antes de escribir código.

QUÉ CONSTRUIR (igual que el plano)
1. Página: las 10 secciones del plano, en su orden. Hero; Esta semana en TRUE (tablón con ficha → «Me apunto» → confirmación, plan gratis y plan de pago, «Reservar por WhatsApp» con el mensaje ya escrito); Cómo es una tarde TRUE; TRUE Crew; Diseña tu Granada; Más aventura; Mapa de Plaza Larga; Para hostels y para socios; Quiénes somos; Preguntas frecuentes y pie.
2. Cuestionario «Diseña tu Granada»: todas las pantallas, recorridos y reglas de la pestaña Cuestionario del plano (inicio → … → Mi TRUE), con el ticket que se rellena.
3. Panel TRUE: todas las vistas de la pestaña Panel (Hoy, Semana, salida con quién va, Solicitudes, Reservas, Crear plan, Hostels, TRUE Crew). Lo que en el plano está marcado como «Fase 1» tiene que funcionar de verdad. Lo marcado como «Después» se puede maquetar con datos de ejemplo, avisando de que no funciona.

REGLAS QUE NO SE ROMPEN
- Los textos se copian del plano EXACTOS, palabra por palabra. No reescribas, no acortes y no añadas titulares, eslóganes ni botones. Si algo no cabe o crees que debería cambiar, déjalo igual y apúntalo en docs/true/sugerencias-de-texto.md.
- Lo que en el plano pone [DATO] se queda como [DATO] (o se oculta) y me lo preguntas. No inventes precios, horarios, socios, reseñas ni números de «van N».
- Los textos marcados como «Propuesta» en el plano se usan, pero me los listas al final para revisarlos.
- En la web y en el panel solo se nombra a Fernando, nunca a Sebastián.
- Solo fotos y vídeos reales de TRUE, nada hecho con IA ni de banco de imágenes. Usa los de docs/true/prototipo-animado y, donde falte uno, deja un hueco con una etiqueta que diga qué foto va ahí.
- «Quién va»: solo nombre de pila y bandera, y solo de quien dio permiso.
- No se cobra nada de verdad todavía: el pago de la señal queda en modo prueba (falta el alta de turismo activo y el seguro).
- La web de pruebas sigue en noindex.
- Español primero. Deja preparada la estructura para el inglés, pero sin traducir.

DISEÑO
- Base visual: el prototipo animado (docs/true/prototipo-animado). Fondo casi negro #0e0c0a, crema de papel #efe4cc, beige #baa373 y naranja #db662c SOLO en lo elegido y en el botón principal. Fuentes Erode (titulares) y Avenir Next (texto); si no hay licencia web, Fraunces y Figtree.
- Hay que conservar: la apertura con el billete que se rasga y la Cabra que cae como un sello, las historias con vídeo real (en móvil a pantalla completa y en ordenador en abanico), los planes como billetes que se reparten y que la Cabra sella al tocarlos, y en móvil la fila de 7 días con solo los planes del día elegido.
- Tiene que sentirse como una experiencia y no como una plantilla. Usa animación ligada al scroll y transiciones cuidadas (por ejemplo GSAP + ScrollTrigger y Lenis), respeta prefers-reduced-motion y que vaya fluido en un móvil normal.
- En ordenador no puede ser un móvil estirado: sigue el apartado «En ordenador» de 04-referencia-visual.md.

DATOS EN FASE 1
- Los planes de la semana salen de una tabla fácil de editar (hoja de cálculo o un archivo). Fernando tiene que poder crear un plan sin tocar código.
- Cada reserva o solicitud llega como aviso por WhatsApp o email y se guarda en esa misma tabla, que es la que lee el panel.

CÓMO TRABAJAMOS
- Primero un plan corto: stack, dónde se guardan los datos, cómo se despliega en adventure.truelabstudio.es y qué partes harás primero. Espera mi OK.
- Luego entrega por partes, en este orden: 1) portada con hero + tablón y reserva en 2 toques, 2) cuestionario, 3) panel, 4) el resto de secciones. Al final de cada parte, despliega en el subdominio de pruebas y dame el enlace.
- Al final de cada parte dime: qué se hizo, qué falta y qué necesitas de mí.
```

---

## Datos que Claude Code te va a pedir (tenlos a mano)

- Cómo se despliega hoy adventure.truelabstudio.es: hosting y acceso `[DATO]`
- WhatsApp y email de reservas `[DATO]`
- Enlace de la Comunidad «TRUE Crew Granada» `[DATO]`
- Días y horas reales de la agenda `[DATO]`
- Licencia web de Erode y Avenir Next (sí o no) `[DATO]`
