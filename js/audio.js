/* ==========================================================================
   Taman Pintar - Pengelola Efek Suara & Tombol Mute Global (js/audio.js)
   Tujuan: Menghasilkan efek suara ramah anak memakai Web Audio API
           dan menyinkronkan tombol mute [data-sound-toggle] di semua halaman.
   ========================================================================== */
(function () {
  const FALLBACK_MUTE_KEY = 'tamanPintar_muted';
  let audioContext = null;

  /**
   * Membuat atau mengaktifkan kembali AudioContext saat ada interaksi pengguna.
   * @returns {AudioContext|null}
   */
  function getAudioContext() {
    if (!audioContext) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioContextCtor) {
        audioContext = new AudioContextCtor();
      }
    }
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume().catch(() => {});
    }
    return audioContext;
  }

  /**
   * Mengecek apakah audio global sedang dimatikan (mute) lewat TamanStorage.
   * @returns {boolean}
   */
  function isMuted() {
    if (window.TamanStorage) {
      return window.TamanStorage.getMuted();
    }
    try {
      return window.localStorage.getItem(FALLBACK_MUTE_KEY) === 'true';
    } catch (error) {
      return false;
    }
  }

  /**
   * Mengubah status mute global, menghentikan narasi suara bila mute aktif,
   * lalu memperbarui tampilan seluruh tombol suara di halaman.
   * @param {boolean} muted - true untuk mematikan suara
   */
  function setMuted(muted) {
    const normalized = Boolean(muted);
    if (window.TamanStorage) {
      window.TamanStorage.setMuted(normalized);
    } else {
      try {
        window.localStorage.setItem(FALLBACK_MUTE_KEY, String(normalized));
      } catch (error) {
        // Abaikan error penyimpanan
      }
    }
    if (normalized && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    updateSoundButtons();
  }

  /**
   * Memainkan satu nada sintetis singkat dengan fade-in & fade-out halus.
   * @param {number} frequency - Frekuensi nada dalam Hz
   * @param {number} duration - Durasi nada dalam detik
   * @param {OscillatorType} waveType - Jenis gelombang suara (sine, triangle, dll.)
   * @param {number} startOffset - Jeda mulai dalam detik
   * @param {number} volume - Volume puncak nada
   */
  function playTone(frequency, duration, waveType, startOffset, volume) {
    if (isMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + (startOffset || 0);
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = waveType || 'sine';
    oscillator.frequency.setValueAtTime(frequency, startTime);

    const peakVolume = volume || 0.18;
    gainNode.gain.setValueAtTime(0.001, startTime);
    gainNode.gain.exponentialRampToValueAtTime(peakVolume, startTime + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  }

  /**
   * Efek suara "pop" ceria untuk klik tombol dan kartu menu.
   */
  function playPop() {
    if (isMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(420, now);
    oscillator.frequency.exponentialRampToValueAtTime(680, now + 0.08);

    gainNode.gain.setValueAtTime(0.16, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.1);
  }

  /**
   * Efek suara nada naik ceria (C5-E5-G5-C6) saat anak menjawab benar.
   */
  function playCorrect() {
    playTone(523.25, 0.12, 'triangle', 0, 0.2);
    playTone(659.25, 0.12, 'triangle', 0.09, 0.2);
    playTone(783.99, 0.14, 'triangle', 0.18, 0.22);
    playTone(1046.5, 0.26, 'triangle', 0.28, 0.24);
  }

  /**
   * Efek suara lembut (tidak menakutkan) saat jawaban salah.
   */
  function playWrong() {
    playTone(260, 0.14, 'sine', 0, 0.16);
    playTone(210, 0.2, 'sine', 0.11, 0.16);
  }

  /**
   * Efek suara kilau ringan untuk memilih alat atau merayakan selesai sesi.
   */
  function playSparkle() {
    playTone(659.25, 0.1, 'sine', 0, 0.15);
    playTone(880, 0.12, 'sine', 0.08, 0.16);
    playTone(1174.66, 0.22, 'sine', 0.16, 0.18);
  }

  /**
   * Memperbarui ikon (🔊 / 🔇) dan atribut aksesibilitas seluruh tombol mute.
   */
  function updateSoundButtons() {
    const muted = isMuted();
    document.querySelectorAll('[data-sound-toggle]').forEach((button) => {
      button.textContent = muted ? '🔇' : '🔊';
      button.setAttribute('aria-label', muted ? 'Nyalakan Suara' : 'Matikan Suara');
      button.setAttribute('aria-pressed', String(muted));
      button.setAttribute('title', muted ? 'Nyalakan Suara' : 'Matikan Suara');
      button.classList.toggle('is-muted', muted);
    });
  }

  /**
   * Mengganti status mute/unmute lalu memutar efek pop saat suara dinyalakan.
   */
  function toggleMute() {
    const nextMuted = !isMuted();
    setMuted(nextMuted);
    if (!nextMuted) {
      playPop();
    }
  }

  /**
   * Menginisialisasi listener tombol mute dan elemen klik [data-sfx="pop"] saat DOM siap.
   */
  function initAudioControls() {
    updateSoundButtons();

    document.querySelectorAll('[data-sound-toggle]').forEach((button) => {
      button.addEventListener('click', toggleMute);
    });

    document.querySelectorAll('[data-sfx="pop"]').forEach((element) => {
      element.addEventListener('click', playPop);
    });
  }

  document.addEventListener('DOMContentLoaded', initAudioControls);

  // Ekspor API audio secara global untuk seluruh halaman game
  window.TamanAudio = {
    isMuted,
    setMuted,
    toggleMute,
    playPop,
    playCorrect,
    playWrong,
    playSparkle,
  };
})();
