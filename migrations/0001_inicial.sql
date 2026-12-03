-- TRUE (M-016 fase 4). Todo lo que entra por la web y lo que se gestiona en /admin.
-- Datos personales (nombre, WhatsApp) solo en `reservas.contacto` y `colaboradores.contacto`, nunca en la repo.

CREATE TABLE salidas (
  id TEXT PRIMARY KEY,                 -- p. ej. 2027-01-08-tarde-golden-hour
  fecha TEXT NOT NULL,                 -- AAAA-MM-DD
  franja TEXT NOT NULL CHECK (franja IN ('manana','tarde')),
  hora TEXT,                           -- HH:MM, opcional (se confirma por WhatsApp)
  plan TEXT NOT NULL,                  -- id de PLANES (golden-hour, ride-lento…)
  plazas INTEGER NOT NULL DEFAULT 8,
  minimo INTEGER NOT NULL DEFAULT 2,
  apuntados_fuera INTEGER NOT NULL DEFAULT 0, -- gente apuntada fuera de la web (WhatsApp, en persona)
  estado TEXT NOT NULL DEFAULT 'abierta' CHECK (estado IN ('abierta','cerrada','cancelada')),
  socio_id TEXT REFERENCES colaboradores(id), -- final en un socio, si lo hay
  nota TEXT,
  creada TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE reservas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo TEXT NOT NULL UNIQUE,         -- TRUE-1234 del pasaporte
  creada TEXT NOT NULL DEFAULT (datetime('now')),
  estado TEXT NOT NULL DEFAULT 'nueva' CHECK (estado IN ('nueva','confirmada','cancelada')),
  salida_id TEXT REFERENCES salidas(id),
  modo TEXT, personas INTEGER NOT NULL DEFAULT 1,
  fecha TEXT, franja TEXT, compartida INTEGER NOT NULL DEFAULT 0,
  hostel_codigo TEXT,                  -- ORI… del QR del hostel (comisión)
  nombre_ruta TEXT,
  pasaporte TEXT NOT NULL,             -- JSON con todo el cuestionario
  contacto TEXT,                       -- lo rellena el operador al hablar por WhatsApp
  importe REAL,                        -- total acordado, lo pone el operador
  senal TEXT NOT NULL DEFAULT 'no' CHECK (senal IN ('no','pendiente','cobrada')),
  nota TEXT
);
CREATE INDEX reservas_salida ON reservas(salida_id);
CREATE INDEX reservas_fecha ON reservas(fecha);

CREATE TABLE colaboradores (
  id TEXT PRIMARY KEY,
  tipo TEXT NOT NULL CHECK (tipo IN ('hostel','socio')),
  nombre TEXT NOT NULL,
  codigo TEXT UNIQUE,                  -- hostels: ORI, para /disena?hostel=ORI
  contacto TEXT,
  comision REAL NOT NULL DEFAULT 0,    -- % sobre el importe de reservas confirmadas
  activo INTEGER NOT NULL DEFAULT 1,
  creado TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE acuerdos (                -- socios: cuándo pueden recibir grupos
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  colaborador_id TEXT NOT NULL REFERENCES colaboradores(id),
  dia TEXT NOT NULL, hora TEXT, plazas INTEGER, precio TEXT, nota TEXT
);

CREATE TABLE solicitudes (             -- «Quiero colaborar» de /colaboradores/socios
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creada TEXT NOT NULL DEFAULT (datetime('now')),
  nombre TEXT NOT NULL, tipo TEXT, dias TEXT, grupo TEXT,
  estado TEXT NOT NULL DEFAULT 'nueva' CHECK (estado IN ('nueva','vista','alta','descartada'))
);

CREATE TABLE admins (                  -- Sebastián y Fernando; alta con scripts/alta-admin.mjs
  email TEXT PRIMARY KEY, hash TEXT NOT NULL, salt TEXT NOT NULL
);
