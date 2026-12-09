-- Panel TRUE (M-016 fase 1, parte 3): confirmar salidas y marcar quién asistió.
ALTER TABLE salidas ADD COLUMN confirmada INTEGER NOT NULL DEFAULT 0;
ALTER TABLE reservas ADD COLUMN asistio INTEGER NOT NULL DEFAULT 0;
