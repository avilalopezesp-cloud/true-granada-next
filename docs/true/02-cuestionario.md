# Cuestionario «Diseña tu Granada» — especificación en texto

Sacado del prototipo aprobado (v4: https://claude.ai/artifact/HornZf1zPku2uY77gbSL1Z). Los textos entre comillas son los finales: se copian tal cual. Lo que dice «de ejemplo» o `[DATO]` está por confirmar.

## Idea

No es un test de 6 preguntas: es **apuntarse a la vida de TRUE esta semana** o **diseñar tu propia ruta**, y salir con un **pasaporte** con tu nombre de cabra, tu mapa y tu código. La Cabra guía con frases cortas en un bocadillo. Arriba, una línea discontinua por la que avanza la Cabra hasta la palabra «PASAPORTE». Abajo, un **ticket crema** que se va rellenando (DESDE, CON, PLAN, RUTA, TARDE).

Idiomas: solo español e inglés.

## Recorridos

```
inicio → como → agenda ┬→ (tocas un ride)       → paradas* → final* → gente → revela → pasaporte → reserva → ok
                       ├→ (tocas un plan gratis) → apuntar → ok
                       └→ «Diseñar la mía»       → cuando → paradas → final → gente** → revela → pasaporte → reserva → ok
* en un ride se vota con el grupo   ** pareja y familia se saltan «gente»
Extras: votar (amigos), mitrue (botón fijo arriba).
```

## Pantallas

### 1. inicio
- Cabra: «¡Buenas! Soy la Cabra de TRUE. Granada en e-bike y con gente de todo el mundo. Mira lo que hay esta semana o diseña tu ruta.»
- Titular: «Granada no se visita. Se vive con gente.»
- Etiquetas: «E-bike y casco incluidos» · «Guía local» · «Sales de Plaza Larga» · «Planes gratis cada semana».
- «Esta semana en TRUE»: los 4 próximos planes (se pueden tocar). Nota: «Toca un plan para verlo.»
- Botón: «Empezar».
- Ticket: DESDE Plaza Larga.

### 2. como
- Cabra: «Primero: ¿cómo venís?»
- Opciones (título + subtítulo):
  - «Voy solo/a» · «Y con ganas de conocer gente»
  - «En pareja» · «Plan cita o plan colegas»
  - «Con amigos» · «Decidimos juntos»
  - «En familia» · «Con peques o mayores»
  - «Estoy en un hostel» · «Únete a la gente de otros hostels»
- Al elegir, aparece la ventaja de cada una:
  - **Solo:** «Aquí haces amigos.» «Te enseñamos los planes de esta semana con gente que también viaja sola. Llegas solo y te vas con gente para cenar.»
  - **Pareja:** «¿Qué plan es?» con dos chips: «Plan cita» («Ruta solo para vosotros, al atardecer y con un final para brindar.») o «Plan colegas» («Ruta solo para vosotros dos, a vuestro ritmo.»).
  - **Amigos:** «Reservad juntos.» Contador de personas (mín. 2, máx. 12). «¿Cómo se llaman? Así cada uno recibe su pasaporte y paga su parte.» Campo de nombre y botón «Añadir».
  - **Familia:** «Ruta a medida de la familia.» Contadores: Adultos; Peques («menores de 12 · precio por decidir»); Mayores («65 o más · e-bike, sin esfuerzo»).
  - **Hostel:** «Únete a la gente de tu hostel y de otros.» Selector: Oripando Hostel · Central House · Otro hostel (si llega por el QR de un hostel, viene ya marcado). «Cada semana hay rides, cenas e intercambios con viajeros de varios hostels de Granada.»
- Ticket: CON Solo/a (o la opción elegida).

### 3. agenda («Esta semana en TRUE»)
- Cabra (solo, amigos, hostel): «Esto es lo que hay esta semana. Te marco lo que mejor te encaja. Toca uno para ver qué se hace y quién va.»
- Cabra (pareja, familia): «Estos son los planes de la semana. Os marco los que mejor os encajan, o diseñad la vuestra.»
- Lista por día («Hoy», «Mañana», «Jue 10»…). Cada fila: hora · nombre (+ «Gratis» / «Nuevo») · «Van N · para quién» · precio.
- Se resaltan los que encajan: ride → solo, hostel, amigos; ride lento → pareja, familia; Mesa Larga, intercambio y Noche TRUE → solo, hostel, amigos. En familia se ocultan los planes solo para adultos.
- Última fila: «+ Diseñar la mía» (solo, hostel) o «Diseñar la nuestra» (resto) · «Eliges día, paradas y final» (+ «· privada» si no es social) · «desde 45 €».

**Ficha de un plan (al tocarlo):** «Hoy · 16:00 · Plaza Larga» · nombre · qué se hace · precio («50 € por persona con 4») · para quién · «E-bike y casco incluidos» (si es ride) · mini mapa con la ruta propuesta, «El grupo puede cambiarla.» · «Van 4» + nombres de pila y banderas · botón «Me apunto y voto la ruta» (ride) o «Me apunto gratis».
> Propuesta en `01-plan-web.md`: en el tablón de la portada el botón es «Me apunto» y la votación va después. Si se aprueba, igual aquí.

**Planes (de ejemplo, `[DATO]` días y horas):**

| Plan | Hora | Qué es | Precio | Para quién |
|---|---|---|---|---|
| Golden Hour Ride | 16:00 | «Salida compartida en e-bike de 2 a 2,5 h desde Plaza Larga. El grupo vota las paradas y el final.» Ruta propuesta: San Nicolás → Sacromonte → Llano de la Perdiz | e-bike (55/50/45 €) | «Solos, hostels y amigos» |
| La Mesa Larga | 21:00 | «Cena compartida en un bar o carmen socio. Cada uno pide lo suyo o trae algo de su país.» | «Cada uno paga lo suyo» | «Todos» (adultos) |
| Intercambio en el mirador | 17:30 | «Intercambio de idiomas al atardecer, con mesas por idioma y algo de beber.» | «Gratis» | «Erasmus, viajeros y gente de aquí» |
| Ride lento + desayuno | 10:00 | «Ruta fácil y corta en e-bike y desayuno al final (aparte).» Ruta: San Nicolás → Paseo de los Tristes | e-bike | «Parejas y familias» |
| Noche TRUE (Nuevo) | 19:30 | «Una vez al mes: atardecer en San Miguel Alto y despedida con música. Entrada por definir.» | «Entrada por definir» | «Todos» (adultos) |

### 4. cuando (solo si diseñas la tuya)
- Cabra: «¿Qué día os viene bien?»
- 7 chips de día (el miércoles lleva un punto) + «Otra fecha», que abre un calendario. Nota: «Los días con punto hay flamenco y jazz por la noche.»
- Hora: «Mañana · Salida a las 10:00» o «Atardecer · Salida a las 16:00».
- Si es social (solo, hostel o amigos con grupo abierto):
  - Si ese día hay Golden Hour Ride: tarjeta clicable «Golden Hour Ride de ese día · Van N · toca para verla y unirte».
  - Si no: «Salida compartida · [día] [hora] · Serás el primero: se confirma con 2».
- Si no es social: «Salida privada · [día] [hora] · Solo vosotros con el guía.»
- Ticket: PLAN Mi ruta · [día].

### 5. paradas («Arma tu ruta»)
- Cabra (tu ruta): «Arma tu línea. Toca una ruta lista o añade paradas sueltas (hasta 4).»
- Cabra (ride del grupo): «Esta salida la decide el grupo. Vota tus paradas (hasta 4); el guía lleva las más votadas.»
- Rutas listas: «La clásica» (San Nicolás, Tristes, Sacromonte) · «Romántica» (San Nicolás, Carmen de los Mártires) · «La secreta» (Abadía, Llano de la Perdiz, Alhambra por arriba) · «Arte y barrio» (San Nicolás, Sacromonte, Realejo).
- Línea tipo metro: «Plaza Larga · Recoges tu e-bike» → paradas numeradas («+20 min», con × para quitar) → «Añade otra parada» o «Ruta completa» con el resumen: «2 h 15 en bici · 50 € por persona · esfuerzo medio».
- Al añadir una parada, la Cabra dice su frase.
- Fichas de paradas (foto pequeña, nombre, minutos, esfuerzo ●●○):

| Parada | Min | Esfuerzo | Tipo | Frase de la Cabra |
|---|---|---|---|---|
| Mirador de San Nicolás | 20 | 1 | vistas | «La vista clásica: la Alhambra delante y Sierra Nevada detrás.» |
| Paseo de los Tristes | 20 | 1 | historia | «El nombre viene de los cortejos fúnebres que pasaban por aquí hacia el cementerio.» |
| Cuevas del Sacromonte | 35 | 2 | barrio | «Barrio de casas cueva y cuna de la zambra gitana.» |
| Abadía del Sacromonte | 25 | 3 | historia | «Levantada en el siglo XVII tras el hallazgo de los Libros Plúmbeos.» |
| Llano de la Perdiz | 30 | 3 | vistas | «Explanada en lo alto del cerro del Sol, con la ciudad a tus pies.» |
| La Alhambra por arriba | 35 | 3 | naturaleza | «Pinares de la Dehesa del Generalife, por encima de los palacios.» |
| Carmen de los Mártires | 30 | 2 | naturaleza | «Jardín romántico del siglo XIX con pavos reales sueltos.» |
| Grafitis del Realejo | 30 | 1 | arte | «Muros firmados por El Niño de las Pinturas, el grafitero de Granada.» |

`[DATO]` Minutos, esfuerzo y viabilidad reales: pendientes de las rutas que hace Sebastián.
- Ticket: RUTA N paradas.

### 6. final («¿Cómo acabamos la tarde?»)
- Cabra (tu ruta): «¿Y cómo acabamos la tarde? Esto es lo que la gente recuerda.»
- Cabra (ride): «¿Dónde queréis terminar? Gana lo más votado.»
- Opciones (precios de ejemplo, `[DATO]`, ningún socio confirmado):
  - «Tapas en el Albaicín · +12 €» · «Dos bares de barrio con el guía · 1 h»
  - «Flamenco en una cueva · +22 €» · «Espectáculo en el Sacromonte · 1 h 15»
  - «Flamenco y jazz en directo · +15 €» · «Miércoles · Esa noche en un bar, de 21:00 a 23:00». Solo los miércoles (los demás días sale desactivada: «Solo los miércoles»). Solo adultos.
  - «Taller de arte · +18 €» · «Cerámica o grafiti · 1 h 30»
  - «Intercambio de idiomas» · «Gratis, tu consumición aparte · 1 h». Solo adultos.
  - «Algo en un mirador · +5 €» · «Cerrar mirando la Alhambra · 30 min»
  - «Sin final» · «Solo la ruta»
- En familia se ocultan los de adultos.
- Botón: «Siguiente», o «Sellar mi pasaporte» si es pareja o familia.
- Ticket: TARDE [final].

### 7. gente (solo, hostel, amigos)
- **Solo y hostel.** Cabra: «Para juntarte con gente afín: dos cosas rápidas.»
  - «¿En qué idioma quieres la ruta?»: Español · English.
  - «¿Qué aportas al grupo?»: «Pongo la conversación» · «Hago las fotos» · «Me sé las leyendas» · «Encuentro el mejor bar» · «Escucho y disfruto».
  - Nota: «El guía lo usa en Plaza Larga para presentaros.»
- **Amigos (su propia ruta).** Cabra: «Sois N. ¿Abrimos el grupo a otros viajeros? Cuantos más, menos paga cada uno.»
  - «Solo nosotros» · «Privada · 55 € por persona».
  - «Grupo abierto» · «Compartida · desde 50 € por persona».
  - Nota: «Precio por persona: 55 € hasta 3, 50 € de 4 a 5, 45 € de 6 en adelante.»
- Botón: «Sellar mi pasaporte».

### 8. revela
- Pausa de unos 3 segundos con la Cabra estampando el sello: «Un momento…», «Juntando tus N paradas», «Buscando tu nombre de cabra», «Dibujando el mapa». Botón «Saltar». Si el móvil pide menos movimiento, se salta casi al momento.
- Si el plan es de noche (flamenco y jazz, Noche TRUE), la revelación pasa a tema noche (ver `04-referencia-visual.md`).

### 9. pasaporte (el ticket final)
- Sello: «TRUE Granada · [día]».
- «Pasaporte TRUE · ruta en e-bike».
- **Nombre** = quién + título según el tipo de parada que más se repite + momento. Ejemplo: «Cabra Cazamiradores del Atardecer».
  - Quién: solo/hostel «Cabra», pareja «Dos Cabras», amigos «Rebaño», familia «Familia Cabra».
  - Título: vistas «Cazamiradores», historia «Cuentahistorias», barrio «de Barrio», naturaleza «de Monte», arte «del Grafiti».
  - Momento: antes de las 12 «de la Mañana», después «del Atardecer».
- Por qué: «[Plan: ]San Nicolás, Sacromonte y Llano de la Perdiz, y para acabar flamenco en una cueva.»
- **Mapa** ilustrado con la ruta dibujándose desde Plaza Larga (el único mapa del cuestionario).
- Datos: Duración · Esfuerzo (Suave / Medio / Alto) · Total para N personas.
- Lista de paradas con su frase y el final.
- Sellos: «Tus sellos» 1 · 2 · 3, con el 1 marcado. «Con 3 sellos te damos el collar de la Cabra (premio de ejemplo).» `[O → Sebastián]`
- Línea: «[día] · [hora] · compartida/privada» + código.
- Si es compartida: «Quién va contigo» + nombres de pila y banderas.
- Botones: «Reservar aquí · señal de [5 × personas] €» · «Por WhatsApp» · «Que vote el grupo» (amigos) · «Historia de Instagram» · «Empezar otra vez».

### 10. reserva
- Cabra: «Último paso. Con la señal te guardo la plaza.»
- Resumen: día · hora · tipo · código; «Ruta en e-bike · 50 € × N»; el final si tiene precio; total; «Hoy pagas la señal: [5 × N] €».
- Casilla: «Añadir el collar de la Cabra · 8 € (precio de ejemplo). Te lo damos al final de la ruta.» `[O → Sebastián]`
- Campos: «Tu nombre» y «WhatsApp o email».
- Casilla obligatoria: «Acepto las condiciones: la señal se devuelve si no se llega al mínimo o si cancelo con 24 h.»
- Nota: «Con tu email o WhatsApp se crea tu Mi TRUE.»
- Botones: «Volver» · «Pagar [N] € de señal».

### 11. apuntar (plan gratis)
- Cabra: «¡Genial! [Plan], [día] a las [hora]. Solo necesito esto:»
- Campos: «Tu nombre» y «WhatsApp o email».
- Casilla sin marcar: «Que los demás vean mi nombre y mi bandera en "quién va"».
- Botón: «Me apunto gratis».

### 12. ok
- «¡Hecho, [nombre]!» + código.
- Ride: «[día] · [hora] en Plaza Larga. Trae calzado cómodo y agua; la e-bike y el casco los ponemos nosotros.» Gratis: «Te mandamos un recordatorio el mismo día.»
- «Ya tienes tu Mi TRUE: ahí ves este plan, tus sellos y lo que hay cada semana.»
- Botón: «Abrir Mi TRUE».

### 13. votar (amigos)
- Cabra: «Tu grupo recibe un WhatsApp y vota desde su móvil, sin registrarse.»
- Barras de votos por parada y por final. Botón «Usar lo votado»: se quedan las paradas que vota al menos la mitad (máx. 4) y el final más votado.

### 14. Mi TRUE
- Sin contraseña: «Tu email» → «Enviarme el enlace» → «Mira tu correo».
- Pestañas: «Mis planes» (próximos y hechos) · «Esta semana» (el tablón) · «Sellos» («N de 3 sellos», «Te faltan N para el collar de la Cabra») · «Avisos» (por WhatsApp, Comunidad TRUE Crew / por email, resumen el lunes).
- En la fase 1 basta con lo mínimo: la confirmación y el aviso por WhatsApp. Mi TRUE completo va en «Después».

## Reglas

- **Precio e-bike por persona según el tamaño del grupo:** 55 € hasta 3, 50 € de 4 a 5, 45 € de 6 en adelante.
- **Mínimo 2 personas. Señal de 5 € por persona,** que se devuelve si no se llega al mínimo o si se cancela con 24 h.
- **Duración en bici** = 30 min + los minutos de las paradas (máx. 4 paradas). El final suma su tiempo.
- **Esfuerzo:** suma de puntos de las paradas. Hasta 3, suave; hasta 7, medio; más, alto.
- **Código:** `TRUE-NNNN`, o `TRUE-ORI-NNNN` si viene de un hostel (ORI, CEN, OTR…). Sirve para pagar comisiones. Los planes gratis llevan `TRUE-CREW-NNN`.
- **WhatsApp:** el mensaje va ya escrito. «Hola TRUE 🐐 Soy «[nombre de cabra]». Código […]. [día] [hora] · N personas · Ruta en e-bike: Plaza Larga → … → [final] · compartida/privada · Total aprox. […] €». Número: `[DATO]` (en la web actual, 689 507 099).
- **«Quién va»:** solo nombre de pila y bandera, y solo de quien marcó el permiso.
- **No se inventan** números: «van N», países y personas tienen que salir de reservas reales. En el prototipo son de ejemplo.

## Cambios de TRUE Social aún sin decidir `[O → Sebastián]`

1. Separar «con quién vienes» de «dónde duermes»: Hostel (cuál) · Otro alojamiento · Vivo en Granada.
2. Si falta 1 para confirmar: botón «Invita a alguien de tu hostel».
3. En modo hostel: «2 personas de Oripando ya van».
4. Si no reserva: «¿Hoy no? Únete gratis a la Mesa Larga del martes» + «Entrar al TRUE Crew».
5. En el pasaporte: «Eres la persona número X del TRUE Crew» (solo con datos reales).
