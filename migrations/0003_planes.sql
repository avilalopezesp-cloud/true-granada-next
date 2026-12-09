-- M-016 fase 1 del plano: el tablón «Esta semana en TRUE».
-- `planes` = la agenda fija (se repite cada semana). Cada día con plan se convierte
-- en una salida (`salidas.id` = fecha-franja-plan) cuando alguien se apunta.
-- Días y horas: los de la agenda de TRUE Social, por confirmar ([DATO]). Mientras
-- `ejemplo` = 1, el tablón lo avisa. Se cambian en /admin sin tocar código.

CREATE TABLE planes (
  id TEXT PRIMARY KEY,              -- golden-hour, ride-lento, mesa-larga, intercambio, noche-true
  nombre TEXT NOT NULL,
  hora TEXT NOT NULL,               -- HH:MM
  dias TEXT NOT NULL DEFAULT '',    -- días de la semana, 0 = domingo: '1,3,5,6'
  fechas TEXT NOT NULL DEFAULT '',  -- fechas sueltas AAAA-MM-DD, separadas por comas (Noche TRUE)
  tipo TEXT NOT NULL CHECK (tipo IN ('ebike','gratis')),
  precio TEXT NOT NULL,             -- texto largo de la ficha
  precio_corto TEXT NOT NULL,       -- texto del billete
  que TEXT NOT NULL,
  donde TEXT NOT NULL,
  para TEXT NOT NULL,
  ruta TEXT,
  encaja TEXT NOT NULL DEFAULT '',  -- solo,hostel,amigos,pareja,familia
  adultos INTEGER NOT NULL DEFAULT 0,
  nuevo INTEGER NOT NULL DEFAULT 0,
  plazas INTEGER NOT NULL DEFAULT 8,
  ejemplo INTEGER NOT NULL DEFAULT 1,
  activo INTEGER NOT NULL DEFAULT 1,
  orden INTEGER NOT NULL DEFAULT 0
);

-- Textos copiados del plano (docs/true/plano/plano-web.html).
INSERT INTO planes (id,nombre,hora,dias,fechas,tipo,precio,precio_corto,que,donde,para,ruta,encaja,adultos,nuevo,orden) VALUES
('golden-hour','Golden Hour Ride','16:00','1,3,5,6','','ebike','55 / 50 / 45 € por persona según el grupo','desde 45 €','Salida compartida en e-bike de 2 a 2,5 h desde Plaza Larga. El grupo vota las paradas y el final.','Plaza Larga','Solos, hostels y amigos','San Nicolás → Sacromonte → Llano de la Perdiz','solo,hostel,amigos',0,0,1),
('mesa-larga','La Mesa Larga','21:00','2','','gratis','Cada uno paga lo suyo','Cada uno lo suyo','Cena compartida en un bar o carmen socio. Cada uno pide lo suyo o trae algo de su país.','Bar o carmen socio [DATO]','Todos (adultos)',NULL,'solo,hostel,amigos',1,0,2),
('intercambio','Intercambio en el mirador','17:30','4','','gratis','Gratis','Gratis','Intercambio de idiomas al atardecer, con mesas por idioma y algo de beber.','Mirador o terraza socia [DATO]','Erasmus, viajeros y gente de aquí',NULL,'solo,hostel,amigos',1,0,3),
('ride-lento','Ride lento + desayuno','10:00','0','','ebike','55 / 50 / 45 € por persona; desayuno aparte','desde 45 €','Ruta fácil y corta en e-bike y desayuno al final (aparte).','Plaza Larga','Parejas y familias','San Nicolás → Paseo de los Tristes','pareja,familia',0,0,4),
-- Noche TRUE: «un sábado al mes», sin fecha decidida. No sale hasta que se le ponga una fecha.
('noche-true','Noche TRUE','19:30','','','gratis','Entrada por definir [DATO]','Por definir','Una vez al mes: atardecer en San Miguel Alto y despedida con música.','San Miguel Alto','Todos (adultos)',NULL,'solo,hostel,amigos',1,1,5);

-- Apuntes desde el tablón: aquí sí deja sus datos quien se apunta (nombre y WhatsApp o email).
ALTER TABLE reservas ADD COLUMN plan TEXT;
ALTER TABLE reservas ADD COLUMN hora TEXT;
ALTER TABLE reservas ADD COLUMN nombre TEXT;        -- nombre de pila
ALTER TABLE reservas ADD COLUMN pais TEXT;          -- ES, GB… sacado del prefijo del WhatsApp (bandera)
ALTER TABLE reservas ADD COLUMN permiso INTEGER NOT NULL DEFAULT 0; -- salir en «quién va»
ALTER TABLE reservas ADD COLUMN origen TEXT;        -- tablon | cuestionario
