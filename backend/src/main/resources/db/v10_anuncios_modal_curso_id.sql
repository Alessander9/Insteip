-- Migración v10: Soporte de audiencia POR_CURSO en anuncios_modal
ALTER TABLE anuncios_modal
    ADD COLUMN IF NOT EXISTS curso_id BIGINT;

CREATE INDEX IF NOT EXISTS idx_anuncios_modal_curso_id
    ON anuncios_modal (curso_id);
