-- Fase 5: portal de colaboradores. Cada colaborador entra con su enlace privado (/portal?k=token)
-- que el operador le manda por WhatsApp. El socio confirma o avisa de que no puede.
ALTER TABLE colaboradores ADD COLUMN token TEXT;
CREATE UNIQUE INDEX colaboradores_token ON colaboradores(token);
ALTER TABLE salidas ADD COLUMN socio_estado TEXT NOT NULL DEFAULT 'pendiente'; -- pendiente | confirmado | no_puede
