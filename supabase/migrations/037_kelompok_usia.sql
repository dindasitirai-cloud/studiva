-- ═══════════════════════════════════════════════════════════════════════════
-- 037 — Kelompok usia (pilih lebih dari satu, boleh tidak bersambung)  [idempoten]
-- Kebiasaan Baik, Bantu, dan Temani kini menyimpan daftar kelompok usia
-- (b03, b36, b69, b912, t1218, t1824, u23, u34, u45, u56) di kolom kelompok_usia.
-- usia_min/max_bulan tetap diisi sebagai rentang pembungkus (kompatibel ke belakang).
--
-- Fungsi terapkan_* TIDAK diubah: trigger BEFORE INSERT/UPDATE menyalin
-- konten_draf.isi->'kelompok_usia' lewat id_draf_asal saat draf diterapkan.
-- Baris lama diisi dari rentang usianya. Ajak Main & Wawasan Tumbuh menyimpan
-- objek utuh di kolom isi (JSONB), jadi tidak perlu kolom baru.
-- Bantu juga mendapat kolom varian_usia (validasi + langkah per kelompok usia).
-- Jalankan SETELAH 036.
-- ═══════════════════════════════════════════════════════════════════════════

-- Kelompok yang beririsan dengan rentang bulan (inklusif).
CREATE OR REPLACE FUNCTION kelompok_dari_rentang(p_min INT, p_max INT)
RETURNS TEXT[] LANGUAGE sql IMMUTABLE AS $$
  SELECT COALESCE(array_agg(k.id ORDER BY k.urut), '{}')
  FROM (VALUES
    (1,'b03',0,2),(2,'b36',3,5),(3,'b69',6,8),(4,'b912',9,11),(5,'t1218',12,17),
    (6,'t1824',18,23),(7,'u23',24,35),(8,'u34',36,47),(9,'u45',48,59),(10,'u56',60,71)
  ) AS k(urut, id, mn, mx)
  WHERE k.mn <= p_max AND k.mx >= p_min;
$$;

ALTER TABLE kebiasaan_baik ADD COLUMN IF NOT EXISTS kelompok_usia TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE bantu_situasi  ADD COLUMN IF NOT EXISTS kelompok_usia TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE temani_journey ADD COLUMN IF NOT EXISTS kelompok_usia TEXT[] NOT NULL DEFAULT '{}';

-- Salin kelompok_usia dari draf asal; bila draf tidak memuatnya, turunkan dari rentang.
CREATE OR REPLACE FUNCTION salin_kelompok_usia()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v JSONB;
BEGIN
  IF NEW.id_draf_asal IS NOT NULL
     AND (TG_OP = 'INSERT' OR NEW.id_draf_asal IS DISTINCT FROM OLD.id_draf_asal OR NEW.versi IS DISTINCT FROM OLD.versi) THEN
    SELECT isi->'kelompok_usia' INTO v FROM konten_draf WHERE id = NEW.id_draf_asal;
    IF v IS NOT NULL AND jsonb_typeof(v) = 'array' AND jsonb_array_length(v) > 0 THEN
      NEW.kelompok_usia := ARRAY(SELECT jsonb_array_elements_text(v));
    ELSE
      NEW.kelompok_usia := kelompok_dari_rentang(NEW.usia_min_bulan, LEAST(NEW.usia_max_bulan, 71));
    END IF;
  ELSIF NEW.kelompok_usia IS NULL OR cardinality(NEW.kelompok_usia) = 0 THEN
    NEW.kelompok_usia := kelompok_dari_rentang(NEW.usia_min_bulan, LEAST(NEW.usia_max_bulan, 71));
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS kebiasaan_baik_kelompok_usia ON kebiasaan_baik;
CREATE TRIGGER kebiasaan_baik_kelompok_usia BEFORE INSERT OR UPDATE ON kebiasaan_baik
  FOR EACH ROW EXECUTE FUNCTION salin_kelompok_usia();
DROP TRIGGER IF EXISTS bantu_situasi_kelompok_usia ON bantu_situasi;
CREATE TRIGGER bantu_situasi_kelompok_usia BEFORE INSERT OR UPDATE ON bantu_situasi
  FOR EACH ROW EXECUTE FUNCTION salin_kelompok_usia();
DROP TRIGGER IF EXISTS temani_journey_kelompok_usia ON temani_journey;
CREATE TRIGGER temani_journey_kelompok_usia BEFORE INSERT OR UPDATE ON temani_journey
  FOR EACH ROW EXECUTE FUNCTION salin_kelompok_usia();

-- Bantu: versi respons per kelompok usia (Phase 43b), disalin dari draf asal.
ALTER TABLE bantu_situasi ADD COLUMN IF NOT EXISTS varian_usia JSONB NOT NULL DEFAULT '[]'::jsonb;

CREATE OR REPLACE FUNCTION salin_varian_usia_bantu()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v JSONB;
BEGIN
  IF NEW.id_draf_asal IS NOT NULL
     AND (TG_OP = 'INSERT' OR NEW.id_draf_asal IS DISTINCT FROM OLD.id_draf_asal OR NEW.versi IS DISTINCT FROM OLD.versi) THEN
    SELECT isi->'varian_usia' INTO v FROM konten_draf WHERE id = NEW.id_draf_asal;
    NEW.varian_usia := CASE WHEN v IS NOT NULL AND jsonb_typeof(v) = 'array' THEN v ELSE '[]'::jsonb END;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS bantu_situasi_varian_usia ON bantu_situasi;
CREATE TRIGGER bantu_situasi_varian_usia BEFORE INSERT OR UPDATE ON bantu_situasi
  FOR EACH ROW EXECUTE FUNCTION salin_varian_usia_bantu();

-- Isi baris lama dari rentang usianya.
UPDATE kebiasaan_baik SET kelompok_usia = kelompok_dari_rentang(usia_min_bulan, usia_max_bulan) WHERE cardinality(kelompok_usia) = 0;
UPDATE bantu_situasi  SET kelompok_usia = kelompok_dari_rentang(usia_min_bulan, usia_max_bulan) WHERE cardinality(kelompok_usia) = 0;
UPDATE temani_journey SET kelompok_usia = kelompok_dari_rentang(usia_min_bulan, LEAST(usia_max_bulan, 71)) WHERE cardinality(kelompok_usia) = 0;

-- Kebiasaan bawaan yang masih 0–71: kelompok usia hasil evaluasi Phase 43
-- (sama dengan KELOMPOK_BAWAAN di kebiasaanSeed.ts). Hanya menyentuh baris yang
-- belum pernah diubah rentangnya.
UPDATE kebiasaan_baik k SET
  kelompok_usia  = kelompok_dari_rentang(b.mn, 71),
  usia_min_bulan = b.mn,
  usia_max_bulan = 71
FROM (VALUES
  ('kbd-sarap-1', 6), ('kbd-sarap-2', 12), ('kbd-mandi-1', 18), ('kbd-main-1', 18),
  ('kbd-main-2', 18), ('kbd-msiang-1', 6), ('kbd-mmalam-1', 18), ('kbd-beres-1', 12),
  ('kbd-tidur-1', 18), ('msh-002', 18), ('msh-003', 24), ('msh-004', 3),
  ('sit-2', 36), ('sit-3', 24), ('sit-4', 12)
) AS b(id, mn)
WHERE k.id = b.id AND k.usia_min_bulan = 0 AND k.usia_max_bulan = 71;
