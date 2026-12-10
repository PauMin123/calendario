-- =====================================================================
-- Pinguinavidad · Puerta 9 (Nuestro Pingüiárbol en Pareja)
-- Esquema MySQL (Aiven / defaultdb) con UTF-8 completo para emojis
-- =====================================================================

CREATE TABLE IF NOT EXISTS pinguiarbol_adornos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sala VARCHAR(100) NOT NULL DEFAULT 'pinguinavidad-9dic',
  autor VARCHAR(80) NOT NULL,
  pie_foto VARCHAR(180) NOT NULL DEFAULT '',
  nota TEXT NULL,
  foto_data MEDIUMTEXT NULL,
  posicion_slot VARCHAR(40) NULL,
  es_medianoche TINYINT(1) NOT NULL DEFAULT 0,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_pinguiarbol_sala (sala)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS pinguiarbol_reacciones (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  adorno_id INT UNSIGNED NOT NULL,
  autor VARCHAR(80) NOT NULL,
  reaccion VARCHAR(40) NOT NULL DEFAULT '💛',
  comentario VARCHAR(255) NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_pinguiarbol_reacciones_adorno (adorno_id),
  CONSTRAINT fk_pinguiarbol_reacciones_adorno
    FOREIGN KEY (adorno_id)
    REFERENCES pinguiarbol_adornos(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
