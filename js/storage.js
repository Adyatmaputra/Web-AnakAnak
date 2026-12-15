/* ==========================================================================
   Taman Pintar - Helper Penyimpanan Lokal (js/storage.js)
   Tujuan: Wrapper aman untuk localStorage yang menyimpan status mute audio,
           total bintang Matematika, dan preferensi bahasa Abjad (ID/EN).
   ========================================================================== */
(function () {
  // Daftar kunci localStorage sesuai spesifikasi PRD
  const STORAGE_KEY_MUTED = 'tamanPintar_muted';
  const STORAGE_KEY_STARS = 'tamanPintar_stars';
  const STORAGE_KEY_LANG = 'tamanPintar_lang';
  const SUPPORTED_LANGS = ['id', 'en'];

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
   * Membaca total bintang yang terkumpul (dipakai oleh game Matematika Seru).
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

  // Ekspor API penyimpanan secara global untuk audio.js dan semua mini-game
  window.TamanStorage = {
    STORAGE_KEY_MUTED,
    STORAGE_KEY_STARS,
    STORAGE_KEY_LANG,
    getMuted,
    setMuted,
    getStars,
    setStars,
    addStars,
    getLang,
    setLang,
  };
})();
