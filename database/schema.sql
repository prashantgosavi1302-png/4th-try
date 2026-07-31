-- ============================================================
-- database/schema.sql
-- ------------------------------------------------------------
-- Table definition for messes. Kept intentionally small: only
-- the fields the homepage frontend actually renders. More
-- fields (owner_id, address, amenities, etc.) can be added
-- later for the registration/details features without breaking
-- this endpoint, as long as these columns keep their names.
-- ============================================================

CREATE TABLE IF NOT EXISTS messes (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  name     TEXT    NOT NULL,
  photo    TEXT    NOT NULL,
  price    REAL    NOT NULL,
  location TEXT    NOT NULL,
  rating   REAL    NOT NULL DEFAULT 0
);

-- Index to make location-filtered lookups fast even with
-- thousands of rows.
CREATE INDEX IF NOT EXISTS idx_messes_location ON messes (location);
