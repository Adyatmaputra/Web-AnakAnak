/* ==========================================================================
   Taman Pintar - Helper Penyimpanan Lokal (js/storage.js)
   Tujuan: Wrapper aman untuk localStorage yang menyimpan status mute audio,
           total bintang terpadu (Matematika & Abjad), level Matematika,
           serta preferensi bahasa Abjad (ID/EN).
   ========================================================================== */
(function () {
  // Daftar kunci localStorage sesuai spesifikasi PRD
  const STORAGE_KEY_MUTED = 'tamanPintar_muted';
  const STORAGE_KEY_STARS = 'tamanPintar_stars';
  const STORAGE_KEY_LANG = 'tamanPintar_lang';
  const STORAGE_KEY_MATH_LEVEL = 'tamanPintar_mathLevel';
  const SUPPORTED_LANGS = ['id', 'en'];
  const SUPPORTED_MATH_LEVELS = ['count', 'add', 'sub', 'mix'];

  /**
   * Membaca status mute audio dari localStorage.
   * Nilai bawaan adalah false (suara menyala) jika belum diatur atau diblokir.
   * @returns {boolean}
   */
  function getMuted() {
    try {
      return window.localStorage.getItem(STORAGE_KEY_MUTED) === 'true';
    } catch (error) {
      return false;
    }
  }

  /**
   * Menyimpan status mute audio ke localStorage.
   * @param {boolean} isMuted - true jika suara dimatikan
   */
  function setMuted(isMuted) {
    try {
      window.localStorage.setItem(STORAGE_KEY_MUTED, String(Boolean(isMuted)));
    } catch (error) {
      // Abaikan error penyimpanan jika mode privat memblokir localStorage
    }
  }

  /**
   * Membaca total bintang terpadu yang terkumpul (Matematika Seru & Kuis Abjad).
   * Selalu mengembalikan bilangan bulat tidak negatif.
   * @returns {number}
   */
  function getStars() {
    try {
      const rawValue = window.localStorage.getItem(STORAGE_KEY_STARS);
      const parsed = Number.parseInt(rawValue || '0', 10);
      return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
    } catch (error) {
      return 0;
    }
  }

  /**
   * Menyinkronkan angka bintang ke semua elemen penampil [data-total-stars] di halaman.
   * @param {number} [starsValue] - Nilai opsional agar tidak membaca ulang storage
   * @returns {number}
   */
  function syncStarBadges(starsValue) {
    const count = typeof starsValue === 'number' ? starsValue : getStars();
    document.querySelectorAll('[data-total-stars]').forEach((el) => {
      el.textContent = String(count);
    });
    return count;
  }

  /**
   * Menyimpan jumlah bintang (dibulatkan & minimal 0) ke localStorage.
   * @param {number} count - Jumlah bintang yang ingin disimpan
   * @returns {number} Jumlah bintang yang tersimpan
   */
  function setStars(count) {
    const safeCount = Math.max(0, Math.floor(Number(count) || 0));
    try {
      window.localStorage.setItem(STORAGE_KEY_STARS, String(safeCount));
    } catch (error) {
      // Abaikan error penyimpanan jika localStorage tidak tersedia
    }
    syncStarBadges(safeCount);
    return safeCount;
  }

  /**
   * Menambah jumlah bintang tersimpan lalu mengembalikan total terbaru.
   * @param {number} amount - Tambahan bintang (misal +1)
   * @returns {number} Total bintang setelah ditambah
   */
  function addStars(amount) {
    const nextStars = getStars() + (Number(amount) || 0);
    return setStars(nextStars);
  }

  /**
   * Membaca preferensi bahasa game Abjad ('id' atau 'en').
   * Nilai bawaan adalah 'id' (Bahasa Indonesia) bila belum diatur.
   * @returns {'id'|'en'}
   */
  function getLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_LANG);
      return SUPPORTED_LANGS.includes(saved) ? saved : 'id';
    } catch (error) {
      return 'id';
    }
  }

  /**
   * Menyimpan preferensi bahasa game Abjad ('id' atau 'en') ke localStorage.
   * @param {string} lang - Kode bahasa ('id' atau 'en')
   * @returns {'id'|'en'} Kode bahasa valid yang tersimpan
   */
  function setLang(lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'id';
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, safeLang);
    } catch (error) {
      // Abaikan error penyimpanan jika localStorage tidak tersedia
    }
    return safeLang;
  }

  /**
   * Membaca level Matematika terakhir ('count', 'add', 'sub', atau 'mix').
   * Nilai bawaan adalah 'count' (Level 1: Hitung Buah) agar ramah untuk anak 4-6 tahun.
   * @returns {'count'|'add'|'sub'|'mix'}
   */
  function getMathLevel() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_MATH_LEVEL);
      return SUPPORTED_MATH_LEVELS.includes(saved) ? saved : 'count';
    } catch (error) {
      return 'count';
    }
  }

  /**
   * Menyimpan level Matematika aktif ke localStorage.
   * @param {string} level - Kode level ('count' | 'add' | 'sub' | 'mix')
   * @returns {'count'|'add'|'sub'|'mix'} Kode level valid yang tersimpan
   */
  function setMathLevel(level) {
    const safeLevel = SUPPORTED_MATH_LEVELS.includes(level) ? level : 'count';
    try {
      window.localStorage.setItem(STORAGE_KEY_MATH_LEVEL, safeLevel);
    } catch (error) {
      // Abaikan error penyimpanan jika localStorage tidak tersedia
    }
    return safeLevel;
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncStarBadges();
  });

  // Ekspor API penyimpanan secara global untuk audio.js dan semua mini-game
  window.TamanStorage = {
    STORAGE_KEY_MUTED,
    STORAGE_KEY_STARS,
    STORAGE_KEY_LANG,
    STORAGE_KEY_MATH_LEVEL,
    getMuted,
    setMuted,
    getStars,
    setStars,
    addStars,
    syncStarBadges,
    getLang,
    setLang,
    getMathLevel,
    setMathLevel,
  };
})();
