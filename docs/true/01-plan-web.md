# Web TRUE — plan y siguiente paso

7 de diciembre de 2026 · Sebastián + Claude

## En una frase

**La web nueva de TRUE vende la gente, no la bici: es el «hostel sin paredes» de Granada.** Llegas solo y te vas con amigos de cinco países, duermas donde duermas. La e-bike, las rutas y los finales son la excusa. Lo primero que ve alguien es qué pasa esta semana y lo fácil que es apuntarse.

## Dónde estamos

- Hay una primera versión en https://adventure.truelabstudio.es/ (la hizo Claude Code).
- **Lo que vale de ella:** fotos reales, el texto «quedamos, eliges, acabamos juntos», la sección del mapa de Plaza Larga y el cuestionario `/disena`.
- **Lo que no convence:** parece una plantilla hecha con IA y no es interactiva. Se quiere **toda la web con el mismo estilo que el cuestionario**, con muchas imágenes reales.
- **Lo que falta:**
  - **No hay tablón de la semana.** Hoy no hay ninguna actividad con fecha: para reservar hay que hacer el cuestionario o escribir por WhatsApp.
  - TRUE Social aparece como una sección más («TRUE Crew»), cuando debería ser lo que sostiene toda la página.
  - Detalles: el texto del mapa sale pegado («Sierra NevadaMar Mediterráneo…»), el correo es de betrue.es en una web de truelabstudio y la web está en `noindex` (bien mientras sea de pruebas).

## Qué entra en la fase 1 y qué espera

La meta de la fase 1 es una sola: **las primeras reservas.**

| Fase 1 (ahora) | Después (cuando haya reservas) |
|---|---|
| Portada nueva | Mi TRUE completo (cuenta, sellos, avisos) |
| **Tablón «Esta semana en TRUE» con reserva en 2 toques** | Panel de administración tipo SuiteClerk |
| Cuestionario «Diseña tu Granada» (ver `02-cuestionario.md`) | Portal para hostels y socios con sus números |
| Página TRUE Crew («hostel sin paredes») | Bono mensual para Erasmus y residentes |
| Experiencias + Winter Escape | Noche TRUE de pago |
| Página para hostels y página para socios (bares, talleres) | Pasaporte de Andalucía, app propia |
| Preguntas frecuentes, contacto | Collar de la Cabra a la venta |
| Español e inglés | Mapa de banderas digital |

En la fase 1, las actividades de la semana se pueden cargar a mano (una tabla sencilla), y las reservas llegan por aviso a WhatsApp o email. El panel viene después.

## La portada, sección a sección

1. **Hero**
   - Titular: «Granada no se visita. Se vive con gente.»
   - Línea en directo debajo: «Hoy 17:30 · Intercambio en el mirador · van 6» (lo próximo que hay).
   - Etiquetas: E-bike y casco incluidos · Guía local · Sales de Plaza Larga · Planes gratis cada semana.
   - Botones: «Ver esta semana» y «Diseña tu ruta».
2. **Esta semana en TRUE** (el corazón de la web): ver el apartado siguiente.
3. **Cómo es una tarde TRUE.** Los rituales, contados en 4 momentos:
   - Presentación en Plaza Larga: nombre, país y qué aportas. «Nadie se queda solo en un rincón».
   - La parada secreta, que no sale en Google.
   - El minuto del atardecer: sin móviles un minuto y foto de grupo con la Alhambra.
   - El final juntos: tapas, flamenco, taller o intercambio.
4. **TRUE Crew, el hostel sin paredes**
   - El mapa de banderas.
   - La Comunidad de WhatsApp.
   - Los sellos: 3 planes = premio.
   - Botón «Entrar al TRUE Crew».
5. **Diseña tu Granada.** Entrada al cuestionario para quien quiere su propia ruta (pareja, amigos, familia).
6. **Más aventura.** E-bike, barranquismo, vía ferrata y Winter Escape (18–24 enero 2027).
7. **Mapa de Plaza Larga y alrededores.** La sección que ya gusta, arreglando el texto pegado.
8. **Para hostels y para socios.** Dos tarjetas que llevan a sus páginas.
9. **Quiénes somos.** «Venimos de la recepción de un hostel.»
10. **Preguntas frecuentes y pie de página.**

## El tablón «Esta semana en TRUE»

**Objetivo: que apuntarse sea tan fácil como decir «yo voy» en la recepción de un hostel.**

**Cómo se ve**
- Una fila por día, de hoy a dentro de 7 días: en el móvil en lista y en el ordenador en 7 columnas.
- Cada plan muestra: hora, nombre, «van N» con banderas (solo de quien da permiso), precio o «Gratis», y una etiqueta «Nuevo» si toca.
- Se resaltan los planes que encajan con quien mira (si ya ha dicho cómo viene).

**Cómo se reserva (2 toques)**
1. Tocas el plan y se abre su ficha: qué se hace, punto de salida, ruta propuesta, quién va y precio.
2. Pulsas «Me apunto» y rellenas:
   - **Plan gratis:** nombre + WhatsApp → «Me apunto gratis». Listo.
   - **Plan de pago (e-bike):** cuántos venís + nombre + WhatsApp + aceptar condiciones → «Pagar señal de 5 € por persona». O «Reservar por WhatsApp», con el mensaje ya escrito.
3. Confirmación: código, qué llevar y «Entra al grupo de esta salida».

**Cambio respecto al prototipo v4:** votar las paradas y el final pasa a **después** de apuntarse («¿Quieres votar la ruta?»), no antes. Así reservar sigue siendo cosa de 2 toques. `[O → Sebastián: aprobar]`

**Crear una actividad**
- **TRUE crea los planes fijos de la semana** (fase 1: a mano en una tabla; fase 2: desde el panel).
- **El cliente también puede crear una:** debajo del tablón, «¿Ninguno te cuadra? Diseña el tuyo» abre el cuestionario. Si viaja solo o en un hostel, su ruta se publica como **salida compartida nueva** en el tablón y otros se pueden unir. Se confirma cuando hay 2 personas.

**Agenda de ejemplo** (de TRUE Social; días y horas por confirmar, `[DATO]`):

| Día | Plan | Precio |
|---|---|---|
| Lunes, miércoles, viernes y sábado, 16:00 | Golden Hour Ride (e-bike 2–2,5 h) | 55 / 50 / 45 € por persona según grupo |
| Martes, 21:00 | La Mesa Larga (cena compartida) | Cada uno paga lo suyo |
| Jueves, 17:30 | Intercambio en el mirador | Gratis |
| Domingo, 10:00 | Ride lento + desayuno | E-bike; desayuno aparte |
| Un sábado al mes, 19:30 | Noche TRUE | Por definir |

## Siguiente paso: el plano en HTML

Antes de pasar nada a Claude Code se hace un **plano de la web**: un HTML muy simple que se ve aquí, en Claude, y se aprueba.

- **Qué es:** fondo blanco, cajas grises y el texto final de cada sección. Sin colores, sin fotos y sin animaciones.
- **Dos pestañas:**
  - **Página:** cada sección de la portada en orden, con su texto definitivo, y el tablón clicable (ficha y «Me apunto»).
  - **Cuestionario:** cada pantalla con su pregunta, sus opciones, a dónde lleva cada una y lo que se apunta en el ticket.
- **Para qué:** decidir qué se dice y en qué orden sin distraerse con el diseño. Así Claude Code no se inventa textos.
- **Después:** con el plano aprobado, Claude Code construye la web real con el estilo de las referencias (`04-referencia-visual.md`) y fotos reales.

## Decisiones pendientes

- [ ] Días y horas reales de la agenda. `[DATO]`
- [ ] Bares y talleres socios para los finales, y sus precios. `[DATO]`
- [ ] Comisión para hostels (5 € estándar u otra). `[DATO]`
- [ ] Collar de la Cabra: ¿premio por 3 sellos, extra de pago o las dos cosas? `[O → Sebastián]`
- [ ] Enlace de la Comunidad de WhatsApp «TRUE Crew Granada». `[DATO]`
- [ ] Confirmar que «Llano Prado» es el Llano de la Perdiz. `[DATO]`
- [ ] Votar la ruta después de apuntarse (ver arriba). `[O → Sebastián]`
- [ ] No cobrar salidas hasta tener el alta de turismo activo y el seguro (de TRUE Social).

## Después (ideas aparcadas)

Lo que salga en los chats y no sea de la fase 1 se apunta aquí, en una línea, y no se discute hasta que haya reservas.

- Bono Erasmus, Crew 35+, salidas solo para mujeres, Work & Ride, La Casa TRUE (de TRUE Social).
- Mapa en el manillar para seguir al grupo.
