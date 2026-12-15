/* ==========================================================================
   Taman Pintar - Logika Game Belajar Abjad A-Z (js/abjad.js)
   Tujuan: Mengelola 26 huruf A-Z dua bahasa (Indonesia & English),
           Mode Belajar flashcard, Pop-up Pilih Permainan, Kuis 1 (Pilih Gambar),
           Kuis 2 (Tebak Kata dengan keyboard adaptif), sesi 5 soal + modal
           perayaan, serta pelafalan Web Speech API (id-ID & en-US) aman.
   ========================================================================== */
(function () {
  // Konstanta pengaturan game
  const MAX_QUIZ_QUESTIONS = 5;
  const ID_IMG_BASE = '../assets/images/abjad/indonesia';
  const EN_IMG_BASE = '../assets/images/abjad/english';

  // Warna pastel pelangi untuk 26 chip navigasi huruf A-Z
  const CHIP_COLORS = [
    '#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff',
  ];

  // Warna konfeti perayaan saat jawaban benar
  const CONFETTI_COLORS = ['#ff595e', '#ff924c', '#ffca3a', '#52d681', '#4ea8de', '#9b5de5'];

  // Tata letak keyboard QWERTY khusus layar mobile
  const MOBILE_QWERTY_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
  ];

  // Data 26 huruf A-Z terpisah per bahasa (Indonesia & English)
  const ABJAD_DATA = {
    id: [
      { letter: 'A', word: 'Apel', hint: 'Apple', image: `${ID_IMG_BASE}/a - apel.png`, emoji: '🍎' },
      { letter: 'B', word: 'Bola', hint: 'Ball', image: `${ID_IMG_BASE}/b - bola.png`, emoji: '🏐' },
      { letter: 'C', word: 'Ceri', hint: 'Cherry', image: `${ID_IMG_BASE}/c - ceri.png`, emoji: '🍒' },
      { letter: 'D', word: 'Domba', hint: 'Sheep', image: `${ID_IMG_BASE}/d - domba.png`, emoji: '🐑' },
      { letter: 'E', word: 'Elang', hint: 'Eagle', image: `${ID_IMG_BASE}/e - elang.png`, emoji: '🦅' },
      { letter: 'F', word: 'Flamingo', hint: 'Flamingo', image: `${ID_IMG_BASE}/f - flamingo.png`, emoji: '🦩' },
      { letter: 'G', word: 'Gitar', hint: 'Guitar', image: `${ID_IMG_BASE}/g - gitar.png`, emoji: '🎸' },
      { letter: 'H', word: 'Harimau', hint: 'Tiger', image: `${ID_IMG_BASE}/h - harimau.png`, emoji: '🐯' },
      { letter: 'I', word: 'Ikan', hint: 'Fish', image: `${ID_IMG_BASE}/i - ikan.png`, emoji: '🐟' },
      { letter: 'J', word: 'Jeruk', hint: 'Orange', image: `${ID_IMG_BASE}/j - jeruk.png`, emoji: '🍊' },
      { letter: 'K', word: 'Kucing', hint: 'Cat', image: `${ID_IMG_BASE}/k - kucing.png`, emoji: '🐱' },
      { letter: 'L', word: 'Lemon', hint: 'Lemon', image: `${ID_IMG_BASE}/l - lemon.png`, emoji: '🍋' },
      { letter: 'M', word: 'Mangga', hint: 'Mango', image: `${ID_IMG_BASE}/m - mangga.png`, emoji: '🥭' },
      { letter: 'N', word: 'Nanas', hint: 'Pineapple', image: `${ID_IMG_BASE}/n - nanas.png`, emoji: '🍍' },
      { letter: 'O', word: 'Obor', hint: 'Torch', image: `${ID_IMG_BASE}/o - obor.png`, emoji: '🔥' },
      { letter: 'P', word: 'Pisang', hint: 'Banana', image: `${ID_IMG_BASE}/p - pisang.png`, emoji: '🍌' },
      { letter: 'Q', word: 'Quokka', hint: 'Quokka', image: `${ID_IMG_BASE}/q - quokka.png`, emoji: '🐹' },
      { letter: 'R', word: 'Rumah', hint: 'House', image: `${ID_IMG_BASE}/r - rumah.png`, emoji: '🏠' },
      { letter: 'S', word: 'Stroberi', hint: 'Strawberry', image: `${ID_IMG_BASE}/s - stroberi.png`, emoji: '🍓' },
      { letter: 'T', word: 'Tomat', hint: 'Tomato', image: `${ID_IMG_BASE}/t - tomat.png`, emoji: '🍅' },
      { letter: 'U', word: 'Ular', hint: 'Snake', image: `${ID_IMG_BASE}/u - ular.png`, emoji: '🐍' },
      { letter: 'V', word: 'Vas', hint: 'Vase', image: `${ID_IMG_BASE}/v - vas.png`, emoji: '🏺' },
      { letter: 'W', word: 'Wortel', hint: 'Carrot', image: `${ID_IMG_BASE}/w - wortel.png`, emoji: '🥕' },
      { letter: 'X', word: 'Xilofon', hint: 'Xylophone', image: `${ID_IMG_BASE}/x - xilofon.png`, emoji: '🎼' },
      { letter: 'Y', word: 'Yoyo', hint: 'Yo-yo', image: `${ID_IMG_BASE}/y - yoyo.png`, emoji: '🪀' },
      { letter: 'Z', word: 'Zebra', hint: 'Zebra', image: `${ID_IMG_BASE}/z - zebra.png`, emoji: '🦓' },
    ],
    en: [
      { letter: 'A', word: 'Apple', hint: 'Apel', image: `${EN_IMG_BASE}/a - apple.png`, emoji: '🍎' },
      { letter: 'B', word: 'Ball', hint: 'Bola', image: `${EN_IMG_BASE}/b - ball.png`, emoji: '🏐' },
      { letter: 'C', word: 'Cat', hint: 'Kucing', image: `${EN_IMG_BASE}/c - cat.png`, emoji: '🐱' },
      { letter: 'D', word: 'Duck', hint: 'Bebek', image: `${EN_IMG_BASE}/d - duck.png`, emoji: '🦆' },
      { letter: 'E', word: 'Egg', hint: 'Telur', image: `${EN_IMG_BASE}/e - egg.png`, emoji: '🥚' },
      { letter: 'F', word: 'Fish', hint: 'Ikan', image: `${EN_IMG_BASE}/f - fish.png`, emoji: '🐟' },
      { letter: 'G', word: 'Grapes', hint: 'Anggur', image: `${EN_IMG_BASE}/g - grapes.png`, emoji: '🍇' },
      { letter: 'H', word: 'House', hint: 'Rumah', image: `${EN_IMG_BASE}/h - house.png`, emoji: '🏠' },
      { letter: 'I', word: 'Ice Cream', hint: 'Es Krim', image: `${EN_IMG_BASE}/i - ice-cream.png`, emoji: '🍦' },
      { letter: 'J', word: 'Juice', hint: 'Jus', image: `${EN_IMG_BASE}/j - juice.png`, emoji: '🧃' },
      { letter: 'K', word: 'Kite', hint: 'Layang-layang', image: `${EN_IMG_BASE}/k - kite.png`, emoji: '🪁' },
      { letter: 'L', word: 'Lemon', hint: 'Lemon', image: `${EN_IMG_BASE}/l - lemon.png`, emoji: '🍋' },
      { letter: 'M', word: 'Mango', hint: 'Mangga', image: `${EN_IMG_BASE}/m - mango.png`, emoji: '🥭' },
      { letter: 'N', word: 'Nest', hint: 'Sarang', image: `${EN_IMG_BASE}/n - nest.png`, emoji: '🪺' },
      { letter: 'O', word: 'Orange', hint: 'Jeruk', image: `${EN_IMG_BASE}/o - orange.png`, emoji: '🍊' },
      { letter: 'P', word: 'Penguin', hint: 'Pinguin', image: `${EN_IMG_BASE}/p - penguin.png`, emoji: '🐧' },
      { letter: 'Q', word: 'Queen', hint: 'Ratu', image: `${EN_IMG_BASE}/q - queen.png`, emoji: '👑' },
      { letter: 'R', word: 'Rainbow', hint: 'Pelangi', image: `${EN_IMG_BASE}/r - rainbow.png`, emoji: '🌈' },
      { letter: 'S', word: 'Strawberry', hint: 'Stroberi', image: `${EN_IMG_BASE}/s - strawberry.png`, emoji: '🍓' },
      { letter: 'T', word: 'Tomato', hint: 'Tomat', image: `${EN_IMG_BASE}/t - tomato.png`, emoji: '🍅' },
      { letter: 'U', word: 'Umbrella', hint: 'Payung', image: `${EN_IMG_BASE}/u - umbrella.png`, emoji: '☂️' },
      { letter: 'V', word: 'Vase', hint: 'Vas', image: `${EN_IMG_BASE}/v - vase.png`, emoji: '🏺' },
      { letter: 'W', word: 'Whale', hint: 'Paus', image: `${EN_IMG_BASE}/w - whale.png`, emoji: '🐋' },
      { letter: 'X', word: 'Xylophone', hint: 'Xilofon', image: `${EN_IMG_BASE}/x - xylophone.png`, emoji: '🎼' },
      { letter: 'Y', word: 'Yo-yo', hint: 'Yoyo', image: `${EN_IMG_BASE}/y - yo-yo.png`, emoji: '🪀' },
      { letter: 'Z', word: 'Zebra', hint: 'Zebra', image: `${EN_IMG_BASE}/z - zebra.png`, emoji: '🦓' },
    ],
  };

  // Status utama aplikasi Abjad
  let activeLang = 'id'; // 'id' atau 'en'
  let activeView = 'learn'; // 'learn', 'image-quiz', atau 'word-quiz'
  let currentLearnIndex = 0;

  // Status sesi kuis (5 soal benar per sesi)
  let sessionStars = 0;
  let sessionCorrectCount = 0;
  let isQuizLocked = false;
  let isQuestionAnswered = false;
  let usedQuizIndices = [];
  let activeQuizItem = null;
  let activeWordTarget = '';
  let activeWordTypedCount = 1;
  let pendingTransitionTimer = null;

  // Kumpulan referensi elemen DOM (diisi saat DOM siap)
  const dom = {};

  /* ------------------------------------------------------------------------
     1. Helper Umum (Data Aktif, Gambar Aman, Animasi, Konfeti, & Audio TTS)
     ------------------------------------------------------------------------ */

  /**
   * Mengembalikan daftar 26 data huruf sesuai bahasa yang sedang aktif.
   * @returns {Array<object>}
   */
  function getActiveList() {
    return ABJAD_DATA[activeLang] || ABJAD_DATA.id;
  }

  /**
   * Memasang gambar objek dengan fallback bertingkat (PNG -> SVG -> Emoji)
   * agar tidak pernah muncul ikon gambar rusak.
   * @param {HTMLImageElement} imgEl - Elemen <img> target
   * @param {HTMLElement|null} emojiEl - Elemen fallback emoji (opsional)
   * @param {object} item - Data huruf aktif
   */
  function applyItemImage(imgEl, emojiEl, item) {
    imgEl.onerror = null;
    imgEl.classList.remove('hidden');
    if (emojiEl) {
      emojiEl.classList.add('hidden');
      emojiEl.textContent = item.emoji || '⭐';
    }

    let triedFallbackSvg = false;
    imgEl.onerror = () => {
      if (!triedFallbackSvg && item.fallbackSvg) {
        triedFallbackSvg = true;
        imgEl.src = item.fallbackSvg;
        return;
      }
      imgEl.classList.add('hidden');
      if (emojiEl) {
        emojiEl.classList.remove('hidden');
      }
    };

    imgEl.alt = item.hint ? `${item.word} (${item.hint})` : item.word;
    imgEl.src = item.image;
  }

  /**
   * Mengacak urutan array menggunakan algoritma Fisher-Yates (non-mutatif).
   * @param {Array} items
   * @returns {Array}
   */
  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const rand = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[rand];
      copy[rand] = temp;
    }
    return copy;
  }

  /**
   * Memicu animasi CSS singkat (misal 'pop-in' atau 'is-shaking') pada elemen.
   * @param {HTMLElement} element
   * @param {string} className
   */
  function triggerAnimation(element, className) {
    if (!element) return;
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  }

  /**
   * Menampilkan konfeti ceria ringan saat anak menjawab benar.
   */
  function spawnConfetti() {
    for (let i = 0; i < 18; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${8 + Math.random() * 84}vw`;
      piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      document.body.appendChild(piece);
      window.setTimeout(() => piece.remove(), 1700);
    }
  }

  /**
   * Memilih voice SpeechSynthesis terbaik yang cocok dengan kode bahasa target.
   * @param {string} langCode - 'id-ID' atau 'en-US'
   * @returns {SpeechSynthesisVoice|null}
   */
  function pickSpeechVoice(langCode) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = langCode.slice(0, 2).toLowerCase();
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === langCode.toLowerCase()) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  /**
   * Membacakan teks menggunakan Web Speech API dengan fallback aman dan timeout pengaman.
   * @param {string} text - Kalimat yang akan dibacakan
   * @param {object} [options] - Opsi tombol speaker & callback selesai
   */
  function speakText(text, options) {
    const opts = options || {};
    const onDone = typeof opts.onDone === 'function' ? opts.onDone : null;
    const speakerBtn = opts.speakerBtn || null;
    const fallbackDelay = opts.fallbackDelay || 1400;

    let finished = false;
    let fallbackTimer = null;

    function completeOnce() {
      if (finished) return;
      finished = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      if (speakerBtn) speakerBtn.classList.remove('speaker-speaking');
      if (onDone) onDone();
    }

    // Jika audio sedang mute atau browser tidak mendukung SpeechSynthesis
    const isMuted = window.TamanAudio && window.TamanAudio.isMuted();
    if (isMuted || !('speechSynthesis' in window)) {
      if (onDone) {
        fallbackTimer = window.setTimeout(completeOnce, Math.min(fallbackDelay, 900));
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const langCode = activeLang === 'id' ? 'id-ID' : 'en-US';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      utterance.rate = activeLang === 'id' ? 0.92 : 0.88;
      utterance.pitch = 1.08;

      const matchedVoice = pickSpeechVoice(langCode);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      if (speakerBtn) speakerBtn.classList.add('speaker-speaking');
      utterance.onend = completeOnce;
      utterance.onerror = completeOnce;

      // Fallback timeout bila event onend tidak terpanggil di browser tertentu
      fallbackTimer = window.setTimeout(completeOnce, fallbackDelay + 1200);
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      fallbackTimer = window.setTimeout(completeOnce, 700);
    }
  }

  /**
   * Membentuk kalimat pelafalan flashcard sesuai bahasa aktif.
   * @param {object} item
   * @returns {string}
   */
  function buildFlashcardPhrase(item) {
    return activeLang === 'id'
      ? `${item.letter} untuk ${item.word}`
      : `${item.letter} is for ${item.word}`;
  }

  /**
   * Membentuk kalimat pujian saat jawaban benar sesuai bahasa aktif.
   * @returns {string}
   */
  function getPraisePhrase() {
    return activeLang === 'id' ? 'Hebat!' : 'Great job!';
  }

  /**
   * Menghentikan timer transisi tertunda & narasi suara yang sedang berjalan.
   */
  function clearPendingSpeechAndTimers() {
    if (pendingTransitionTimer) {
      window.clearTimeout(pendingTransitionTimer);
      pendingTransitionTimer = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (error) {
        // Abaikan error pembatalan speech
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. Navigasi Mode, Toggle Bahasa, & Pop-up Pilih Permainan
     ------------------------------------------------------------------------ */

  /**
   * Memperbarui tampilan tombol tab (Belajar / Games) dan badge bintang header.
   */
  function updateModeChrome() {
    const isLearn = activeView === 'learn';
    dom.tabLearnBtn.classList.remove('is-active-blue');
    dom.tabGamesBtn.classList.remove('is-active-purple', 'is-active-pink');

    dom.tabLearnBtn.setAttribute('aria-selected', String(isLearn));
    dom.tabGamesBtn.setAttribute('aria-selected', String(!isLearn));

    if (isLearn) {
      dom.tabLearnBtn.classList.add('is-active-blue');
      dom.quizStarBadge.classList.add('hidden');
      dom.quizStarBadge.classList.remove('inline-flex');
    } else {
      dom.tabGamesBtn.classList.add(activeView === 'image-quiz' ? 'is-active-purple' : 'is-active-pink');
      dom.quizStarBadge.classList.remove('hidden');
      dom.quizStarBadge.classList.add('inline-flex');
      dom.quizStarCount.textContent = String(sessionStars);
    }

    // Tampilkan hanya section tampilan yang sedang aktif
    dom.learnView.classList.toggle('hidden', activeView !== 'learn');
    dom.learnView.classList.toggle('flex', activeView === 'learn');

    dom.imageQuizView.classList.toggle('hidden', activeView !== 'image-quiz');
    dom.imageQuizView.classList.toggle('flex', activeView === 'image-quiz');

    dom.wordQuizView.classList.toggle('hidden', activeView !== 'word-quiz');
    dom.wordQuizView.classList.toggle('flex', activeView === 'word-quiz');
  }

  /**
   * Memperbarui tombol toggle bahasa (ID / EN) dan teks pop-up pilih permainan.
   */
  function updateLanguageUI() {
    const isId = activeLang === 'id';
    dom.langIdBtn.classList.toggle('is-active-blue', isId);
    dom.langEnBtn.classList.toggle('is-active-blue', !isId);
    dom.langIdBtn.setAttribute('aria-pressed', String(isId));
    dom.langEnBtn.setAttribute('aria-pressed', String(!isId));

    // Sinkronkan konten pop-up Pilih Permainan dengan bahasa yang aktif
    dom.gamePickerLangBadge.textContent = isId
      ? '🎮 GAMES ABJAD • INDONESIA'
      : '🎮 GAMES ABJAD • ENGLISH';
    dom.pickerDesc1.textContent = isId
      ? 'Tebak gambar sesuai abjad & kata Bahasa Indonesia (5 soal)'
      : 'Tebak gambar sesuai abjad & kata Bahasa Inggris (5 soal)';
    dom.pickerDesc2.textContent = isId
      ? 'Ketik kata Bahasa Indonesia sesuai gambar acak (5 soal)'
      : 'Ketik kata Bahasa Inggris sesuai gambar acak (5 soal)';
    dom.pickerPreviewImg1.src = isId
      ? `${ID_IMG_BASE}/a - apel.png`
      : `${EN_IMG_BASE}/a - apple.png`;
    dom.pickerPreviewImg2.src = isId
      ? `${ID_IMG_BASE}/i - ikan.png`
      : `${EN_IMG_BASE}/f - fish.png`;
  }

  /**
   * Mengganti bahasa aktif ('id' <-> 'en'), menyimpan ke storage,
   * lalu langsung menyinkronkan Mode Belajar atau me-refresh Kuis aktif.
   * @param {'id'|'en'} nextLang
   */
  function setLanguage(nextLang) {
    if (nextLang !== 'id' && nextLang !== 'en') return;
    if (activeLang === nextLang) return;

    clearPendingSpeechAndTimers();
    activeLang = nextLang;
    if (window.TamanStorage) {
      window.TamanStorage.setLang(activeLang);
    }
    if (window.TamanAudio) {
      window.TamanAudio.playPop();
    }

    updateLanguageUI();

    if (activeView === 'learn') {
      renderLearnLetter(currentLearnIndex, true, true);
    } else if (activeView === 'image-quiz') {
      startQuizSession('image-quiz');
    } else if (activeView === 'word-quiz') {
      startQuizSession('word-quiz');
    }
  }

  /**
   * Membuka pop-up modal pemilihan permainan (Pilih Gambar / Tebak Kata).
   */
  function openGamePickerModal() {
    clearPendingSpeechAndTimers();
    if (window.TamanAudio) window.TamanAudio.playPop();
    updateLanguageUI();
    dom.celebrationModal.classList.add('hidden');
    dom.celebrationModal.classList.remove('flex');
    dom.gamePickerModal.classList.remove('hidden');
    dom.gamePickerModal.classList.add('flex');
  }

  /**
   * Menutup pop-up modal pemilihan permainan.
   */
  function closeGamePickerModal() {
    if (window.TamanAudio) window.TamanAudio.playPop();
    dom.gamePickerModal.classList.add('hidden');
    dom.gamePickerModal.classList.remove('flex');
  }

  /**
   * Kembali ke Mode Belajar (flashcard A-Z).
   */
  function switchToLearnMode() {
    clearPendingSpeechAndTimers();
    if (window.TamanAudio) window.TamanAudio.playPop();
    activeView = 'learn';
    updateModeChrome();
    renderLearnLetter(currentLearnIndex, true, false);
  }

  /* ------------------------------------------------------------------------
     3. Mode Belajar: Flashcard Interaktif & Bar 26 Huruf Pelangi
     ------------------------------------------------------------------------ */

  /**
   * Membangun 26 tombol chip huruf A-Z pada bar navigasi bawah.
   */
  function buildLettersBar() {
    dom.lettersStrip.innerHTML = '';
    const list = getActiveList();

    list.forEach((item, index) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'letter-chip';
      chip.style.backgroundColor = CHIP_COLORS[index % CHIP_COLORS.length];
      chip.textContent = item.letter;
      chip.setAttribute('aria-label', `Huruf ${item.letter}`);
      chip.addEventListener('click', () => {
        if (window.TamanAudio) window.TamanAudio.playPop();
        renderLearnLetter(index, true, true);
      });
      dom.lettersStrip.appendChild(chip);
    });
  }

  /**
   * Merender kartu flashcard huruf tertentu pada Mode Belajar.
   * @param {number} index - Indeks huruf 0..25
   * @param {boolean} shouldPop - Jalankan animasi pop-in
   * @param {boolean} shouldSpeak - Bacakan otomatis lewat Web Speech API
   */
  function renderLearnLetter(index, shouldPop, shouldSpeak) {
    const list = getActiveList();
    currentLearnIndex = (index + list.length) % list.length;
    const item = list[currentLearnIndex];

    dom.learnLetterBadge.textContent = `${item.letter}${item.letter.toLowerCase()}`;
    applyItemImage(dom.learnObjectImg, dom.learnObjectEmoji, item);

    dom.learnWordPrimary.textContent = buildFlashcardPhrase(item);

    if (item.hint) {
      dom.learnWordSecondary.textContent = `(${item.hint})`;
      dom.learnWordSecondary.classList.remove('hidden');
    } else {
      dom.learnWordSecondary.classList.add('hidden');
    }

    if (shouldPop) {
      triggerAnimation(dom.learnFlashcard, 'pop-in');
    }

    const chips = dom.lettersStrip.querySelectorAll('.letter-chip');
    chips.forEach((chip, idx) => {
      chip.classList.toggle('is-active', idx === currentLearnIndex);
      chip.setAttribute('aria-current', idx === currentLearnIndex ? 'true' : 'false');
    });

    if (shouldSpeak) {
      speakText(buildFlashcardPhrase(item), { speakerBtn: dom.learnSpeakerBtn });
    }
  }

  /* ------------------------------------------------------------------------
     4. Manajemen Sesi Kuis Bersama (5 Soal Benar + Modal Perayaan)
     ------------------------------------------------------------------------ */

  /**
   * Mengambil 1 huruf acak yang belum muncul pada sesi kuis saat ini.
   * @returns {object}
   */
  function pickRandomQuizItem() {
    const list = getActiveList();
    if (usedQuizIndices.length >= list.length) {
      usedQuizIndices = [];
    }
    const candidates = [];
    for (let i = 0; i < list.length; i += 1) {
      if (!usedQuizIndices.includes(i)) {
        candidates.push(i);
      }
    }
    const chosenIndex = candidates[Math.floor(Math.random() * candidates.length)];
    usedQuizIndices.push(chosenIndex);
    return list[chosenIndex];
  }

  /**
   * Memperbarui teks progres ("Soal X dari 5") dan 5 ikon bintang progres.
   * @param {HTMLElement} textEl
   * @param {HTMLElement} starsEl
   */
  function renderQuizProgress(textEl, starsEl) {
    const currentNumber = Math.min(sessionCorrectCount + 1, MAX_QUIZ_QUESTIONS);
    textEl.textContent = `Soal ${currentNumber} dari ${MAX_QUIZ_QUESTIONS}`;

    let starsStr = '';
    for (let i = 0; i < MAX_QUIZ_QUESTIONS; i += 1) {
      starsStr += i < sessionCorrectCount ? '⭐' : '☆';
    }
    starsEl.textContent = starsStr;
    dom.quizStarCount.textContent = String(sessionStars);
  }

  /**
   * Memulai sesi baru (reset progres 0/5) untuk Kuis Pilih Gambar atau Tebak Kata.
   * @param {'image-quiz'|'word-quiz'} mode
   */
  function startQuizSession(mode) {
    clearPendingSpeechAndTimers();
    activeView = mode;
    sessionStars = 0;
    sessionCorrectCount = 0;
    usedQuizIndices = [];
    isQuizLocked = false;
    isQuestionAnswered = false;

    dom.gamePickerModal.classList.add('hidden');
    dom.gamePickerModal.classList.remove('flex');
    dom.celebrationModal.classList.add('hidden');
    dom.celebrationModal.classList.remove('flex');

    updateModeChrome();

    if (mode === 'image-quiz') {
      loadNextImageQuizQuestion();
    } else {
      loadNextWordQuizQuestion();
    }
  }

  /**
   * Menampilkan modal perayaan "Hore! Kamu Hebat!" setelah 5 soal kuis benar.
   */
  function showCelebrationModal() {
    if (window.TamanAudio) window.TamanAudio.playSparkle();
    spawnConfetti();
    dom.celebrationSummary.textContent =
      `${MAX_QUIZ_QUESTIONS} soal kuis Abjad selesai! Total Bintang: ${sessionStars}`;
    dom.celebrationModal.classList.remove('hidden');
    dom.celebrationModal.classList.add('flex');
  }

  /* ------------------------------------------------------------------------
     5. Kuis 1: Pilih Gambar (1 dari 3 Gambar Bersih Tanpa Teks)
     ------------------------------------------------------------------------ */

  /**
   * Memuat 1 soal baru untuk Kuis 1 (Pilih Gambar).
   */
  function loadNextImageQuizQuestion() {
    clearPendingSpeechAndTimers();
    isQuizLocked = false;
    isQuestionAnswered = false;
    activeQuizItem = pickRandomQuizItem();

    const list = getActiveList();
    const distractors = shuffleArray(list.filter((it) => it.letter !== activeQuizItem.letter)).slice(0, 2);
    const options = shuffleArray([activeQuizItem, ...distractors]);

    dom.imgQuizLetter.textContent = activeQuizItem.letter;
    dom.imgQuizPromptWord.textContent =
      activeQuizItem.hint
        ? `${activeQuizItem.letter} – ${activeQuizItem.word} (${activeQuizItem.hint})`
        : `${activeQuizItem.letter} – ${activeQuizItem.word}`;
    dom.imgQuizFeedback.textContent = '';

    renderQuizProgress(dom.imgQuizProgressText, dom.imgQuizProgressStars);

    // Render 3 tombol pilihan gambar bersih tanpa label teks
    dom.imgQuizOptions.innerHTML = '';
    options.forEach((optionItem) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-image-option p-4 sm:p-5 flex items-center justify-center min-h-[155px] sm:min-h-[185px]';
      btn.setAttribute('aria-label', `Pilihan gambar ${optionItem.word}`);

      const img = document.createElement('img');
      img.className = 'w-32 h-32 sm:w-36 sm:h-36 object-contain pointer-events-none';
      const emojiFallback = document.createElement('span');
      emojiFallback.className = 'hidden text-7xl select-none pointer-events-none';
      emojiFallback.setAttribute('aria-hidden', 'true');

      applyItemImage(img, emojiFallback, optionItem);
      btn.appendChild(img);
      btn.appendChild(emojiFallback);

      btn.addEventListener('click', () => handleImageOptionClick(btn, optionItem));
      dom.imgQuizOptions.appendChild(btn);
    });

    triggerAnimation(dom.imageQuizCard, 'pop-in');
    speakText(activeQuizItem.word, { speakerBtn: dom.imgQuizSpeakerBtn });
  }

  /**
   * Memproses pilihan gambar anak pada Kuis 1 dengan kunci anti-spam klik.
   * @param {HTMLButtonElement} clickedBtn
   * @param {object} chosenItem
   */
  function handleImageOptionClick(clickedBtn, chosenItem) {
    if (isQuizLocked || !activeQuizItem) return;

    if (chosenItem.letter === activeQuizItem.letter) {
      isQuizLocked = true;
      isQuestionAnswered = true;
      sessionStars += 1;
      sessionCorrectCount += 1;

      clickedBtn.classList.add('is-correct');
      dom.imgQuizOptions.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });

      dom.imgQuizFeedback.className = 'min-h-[28px] font-display text-lg font-bold text-center text-emerald-600';
      dom.imgQuizFeedback.textContent =
        activeLang === 'id' ? '🎉 Hebat! Jawabanmu benar!' : '🎉 Great job! Benar sekali!';

      renderQuizProgress(dom.imgQuizProgressText, dom.imgQuizProgressStars);
      if (window.TamanAudio) window.TamanAudio.playCorrect();
      spawnConfetti();

      // Tunggu narator selesai memuji sebelum lanjut soal atau buka modal 5 soal
      speakText(getPraisePhrase(), {
        speakerBtn: dom.imgQuizSpeakerBtn,
        fallbackDelay: 1200,
        onDone: () => {
          pendingTransitionTimer = window.setTimeout(() => {
            if (sessionCorrectCount >= MAX_QUIZ_QUESTIONS) {
              showCelebrationModal();
            } else {
              loadNextImageQuizQuestion();
            }
          }, 350);
        },
      });
    } else {
      // Jawaban salah: getar halus tanpa warna error yang menyakitkan mata anak
      if (window.TamanAudio) window.TamanAudio.playWrong();
      triggerAnimation(clickedBtn, 'is-shaking');
      dom.imgQuizFeedback.className = 'min-h-[28px] font-display text-lg font-bold text-center text-amber-600';
      dom.imgQuizFeedback.textContent = 'Yuk coba gambar lainnya! 😊';
    }
  }

  /* ------------------------------------------------------------------------
     6. Kuis 2: Tebak Kata (Ketik Huruf + Keyboard Adaptif Desktop & Mobile)
     ------------------------------------------------------------------------ */

  /**
   * Mengambil hanya huruf A-Z dari kata target untuk dicocokkan saat mengetik
   * (misal "Ice Cream" -> "ICECREAM", "Yo-yo" -> "YOYO").
   * @param {string} rawWord
   * @returns {string}
   */
  function extractLettersOnly(rawWord) {
    return rawWord.toUpperCase().replace(/[^A-Z]/g, '');
  }

  /**
   * Membangun 2 keyboard layar adaptif:
   * - Desktop: 26 tombol A-Z alfabetis (2 baris x 13)
   * - Mobile: 3 baris QWERTY + tombol hapus (⌫)
   */
  function buildAdaptiveKeyboards() {
    // 1. Keyboard Desktop (A-Z Alfabetis)
    dom.wordKbDesktop.innerHTML = '';
    for (let code = 65; code <= 90; code += 1) {
      const char = String.fromCharCode(code);
      const keyBtn = document.createElement('button');
      keyBtn.type = 'button';
      keyBtn.className = 'kb-key text-base';
      keyBtn.textContent = char;
      keyBtn.setAttribute('aria-label', `Huruf ${char}`);
      keyBtn.addEventListener('click', () => handleWordKeyInput(char));
      dom.wordKbDesktop.appendChild(keyBtn);
    }

    // 2. Keyboard Mobile (QWERTY 3 Baris + Backspace)
    dom.wordKbMobile.innerHTML = '';
    MOBILE_QWERTY_ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'flex items-center justify-center gap-1.5';

      row.forEach((keyVal) => {
        const keyBtn = document.createElement('button');
        keyBtn.type = 'button';
        if (keyVal === 'BACKSPACE') {
          keyBtn.className = 'kb-key px-3 bg-[#FFE4E6] text-base';
          keyBtn.textContent = '⌫';
          keyBtn.setAttribute('aria-label', 'Hapus Huruf Terakhir');
          keyBtn.addEventListener('click', handleWordBackspace);
        } else {
          keyBtn.className = 'kb-key flex-1 max-w-[36px] text-sm';
          keyBtn.textContent = keyVal;
          keyBtn.setAttribute('aria-label', `Huruf ${keyVal}`);
          keyBtn.addEventListener('click', () => handleWordKeyInput(keyVal));
        }
        rowEl.appendChild(keyBtn);
      });

      dom.wordKbMobile.appendChild(rowEl);
    });
  }

  /**
   * Merender deretan kotak huruf kata pada Kuis 2 (huruf terisi hijau, slot aktif kuning).
   */
  function renderWordSlots() {
    dom.wordQuizSlots.innerHTML = '';
    for (let i = 0; i < activeWordTarget.length; i += 1) {
      const slot = document.createElement('span');
      slot.className = 'word-letter-slot';
      if (i < activeWordTypedCount) {
        slot.textContent = activeWordTarget[i];
        slot.classList.add('is-filled');
      } else if (i === activeWordTypedCount) {
        slot.textContent = '_';
        slot.classList.add('is-active');
      } else {
        slot.textContent = '';
      }
      dom.wordQuizSlots.appendChild(slot);
    }
  }

  /**
   * Memuat 1 soal acak baru untuk Kuis 2 (Tebak Kata).
   */
  function loadNextWordQuizQuestion() {
    clearPendingSpeechAndTimers();
    isQuizLocked = false;
    isQuestionAnswered = false;
    activeQuizItem = pickRandomQuizItem();
    activeWordTarget = extractLettersOnly(activeQuizItem.word);
    activeWordTypedCount = 1; // Huruf pertama selalu tampil sebagai petunjuk

    dom.wordQuizLetter.textContent = activeQuizItem.letter;
    applyItemImage(dom.wordQuizImg, dom.wordQuizEmoji, activeQuizItem);
    dom.wordQuizHintText.textContent =
      activeLang === 'en' && activeQuizItem.hint
        ? `Petunjuk: (${activeQuizItem.hint})`
        : `Petunjuk: ${activeWordTarget.length} huruf`;
    dom.wordQuizFeedback.textContent = '';

    renderQuizProgress(dom.wordQuizProgressText, dom.wordQuizProgressStars);
    renderWordSlots();
    triggerAnimation(dom.wordQuizCard, 'pop-in');
    speakText(activeQuizItem.word, { speakerBtn: dom.wordQuizSpeakerBtn });
  }

  /**
   * Memproses input 1 huruf dari keyboard layar atau keyboard fisik di Kuis 2.
   * @param {string} letter - Huruf kapital A-Z
   */
  function handleWordKeyInput(letter) {
    if (isQuizLocked || activeView !== 'word-quiz' || !activeQuizItem) return;
    const expected = activeWordTarget[activeWordTypedCount];
    if (!expected) return;

    if (letter === expected) {
      activeWordTypedCount += 1;
      renderWordSlots();

      if (activeWordTypedCount >= activeWordTarget.length) {
        completeCurrentWordQuestion();
      } else {
        if (window.TamanAudio) window.TamanAudio.playPop();
        dom.wordQuizFeedback.textContent = '';
      }
    } else {
      if (window.TamanAudio) window.TamanAudio.playWrong();
      const activeSlot = dom.wordQuizSlots.querySelector('.is-active');
      triggerAnimation(activeSlot || dom.wordQuizSlots, 'is-shaking');
      dom.wordQuizFeedback.className = 'min-h-[26px] font-display text-base sm:text-lg font-bold text-amber-600';
      dom.wordQuizFeedback.textContent = 'Coba huruf yang lain ya! 😊';
    }
  }

  /**
   * Menghapus 1 huruf terakhir yang diketik anak (tidak menghapus huruf petunjuk pertama).
   */
  function handleWordBackspace() {
    if (isQuizLocked || activeView !== 'word-quiz') return;
    if (activeWordTypedCount > 1) {
      activeWordTypedCount -= 1;
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderWordSlots();
    }
  }

  /**
   * Tombol Bantuan: Membuka 1 huruf berikutnya yang belum terisi.
   */
  function handleWordHelp() {
    if (isQuizLocked || activeView !== 'word-quiz' || !activeQuizItem) return;
    if (activeWordTypedCount < activeWordTarget.length) {
      if (window.TamanAudio) window.TamanAudio.playSparkle();
      activeWordTypedCount += 1;
      renderWordSlots();
      if (activeWordTypedCount >= activeWordTarget.length) {
        completeCurrentWordQuestion();
      }
    }
  }

  /**
   * Menyelesaikan soal Tebak Kata saat semua huruf telah benar terisi.
   */
  function completeCurrentWordQuestion() {
    isQuizLocked = true;
    isQuestionAnswered = true;
    sessionStars += 1;
    sessionCorrectCount += 1;

    renderQuizProgress(dom.wordQuizProgressText, dom.wordQuizProgressStars);
    dom.wordQuizFeedback.className = 'min-h-[26px] font-display text-base sm:text-lg font-bold text-emerald-600';
    dom.wordQuizFeedback.textContent =
      activeLang === 'id'
        ? `🎉 Hebat! Kata lengkap: ${activeQuizItem.word}`
        : `🎉 Great job! ${activeQuizItem.word}`;

    if (window.TamanAudio) window.TamanAudio.playCorrect();
    spawnConfetti();

    speakText(getPraisePhrase(), {
      speakerBtn: dom.wordQuizSpeakerBtn,
      fallbackDelay: 1200,
      onDone: () => {
        pendingTransitionTimer = window.setTimeout(() => {
          if (sessionCorrectCount >= MAX_QUIZ_QUESTIONS) {
            showCelebrationModal();
          } else {
            loadNextWordQuizQuestion();
          }
        }, 350);
      },
    });
  }

  /**
   * Mendukung keyboard fisik (A-Z, Backspace di Kuis 2; Panah Kiri/Kanan di Belajar; Escape untuk modal).
   * @param {KeyboardEvent} event
   */
  function handlePhysicalKeyboard(event) {
    const isPickerOpen = !dom.gamePickerModal.classList.contains('hidden');
    if (event.key === 'Escape' && isPickerOpen) {
      closeGamePickerModal();
      return;
    }

    // Abaikan input keyboard bila modal sedang terbuka
    const isCelebrationOpen = !dom.celebrationModal.classList.contains('hidden');
    if (isPickerOpen || isCelebrationOpen) return;

    if (activeView === 'learn') {
      if (event.key === 'ArrowLeft') {
        if (window.TamanAudio) window.TamanAudio.playPop();
        renderLearnLetter(currentLearnIndex - 1, true, true);
      } else if (event.key === 'ArrowRight') {
        if (window.TamanAudio) window.TamanAudio.playPop();
        renderLearnLetter(currentLearnIndex + 1, true, true);
      }
      return;
    }

    if (activeView === 'word-quiz') {
      if (/^[a-zA-Z]$/.test(event.key)) {
        handleWordKeyInput(event.key.toUpperCase());
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleWordBackspace();
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. Inisialisasi DOM & Pendaftaran Event Listener Halaman Abjad
     ------------------------------------------------------------------------ */

  /**
   * Mengumpulkan semua referensi elemen DOM yang dibutuhkan halaman Abjad.
   */
  function cacheDomElements() {
    dom.quizStarBadge = document.getElementById('quiz-star-badge');
    dom.quizStarCount = document.getElementById('quiz-star-count');
    dom.tabLearnBtn = document.getElementById('tab-learn-btn');
    dom.tabGamesBtn = document.getElementById('tab-games-btn');
    dom.langIdBtn = document.getElementById('lang-id-btn');
    dom.langEnBtn = document.getElementById('lang-en-btn');

    // Elemen Mode Belajar
    dom.learnView = document.getElementById('learn-view');
    dom.learnFlashcard = document.getElementById('learn-flashcard');
    dom.learnLetterBadge = document.getElementById('learn-letter-badge');
    dom.learnSpeakerBtn = document.getElementById('learn-speaker-btn');
    dom.learnObjectImg = document.getElementById('learn-object-img');
    dom.learnObjectEmoji = document.getElementById('learn-object-emoji');
    dom.learnWordPrimary = document.getElementById('learn-word-primary');
    dom.learnWordSecondary = document.getElementById('learn-word-secondary');
    dom.learnPrevBtn = document.getElementById('learn-prev-btn');
    dom.learnNextBtn = document.getElementById('learn-next-btn');
    dom.lettersStrip = document.getElementById('letters-strip');

    // Elemen Kuis 1 (Pilih Gambar)
    dom.imageQuizView = document.getElementById('image-quiz-view');
    dom.imageQuizCard = document.getElementById('image-quiz-card');
    dom.imgQuizLetter = document.getElementById('img-quiz-letter');
    dom.imgQuizProgressText = document.getElementById('img-quiz-progress-text');
    dom.imgQuizProgressStars = document.getElementById('img-quiz-progress-stars');
    dom.imgQuizSpeakerBtn = document.getElementById('img-quiz-speaker-btn');
    dom.imgQuizPromptWord = document.getElementById('img-quiz-prompt-word');
    dom.imgQuizFeedback = document.getElementById('img-quiz-feedback');
    dom.imgQuizOptions = document.getElementById('img-quiz-options');
    dom.imgQuizNextBtn = document.getElementById('img-quiz-next-btn');

    // Elemen Kuis 2 (Tebak Kata)
    dom.wordQuizView = document.getElementById('word-quiz-view');
    dom.wordQuizCard = document.getElementById('word-quiz-card');
    dom.wordQuizLetter = document.getElementById('word-quiz-letter');
    dom.wordQuizProgressText = document.getElementById('word-quiz-progress-text');
    dom.wordQuizProgressStars = document.getElementById('word-quiz-progress-stars');
    dom.wordQuizSpeakerBtn = document.getElementById('word-quiz-speaker-btn');
    dom.wordQuizImg = document.getElementById('word-quiz-img');
    dom.wordQuizEmoji = document.getElementById('word-quiz-emoji');
    dom.wordQuizHintText = document.getElementById('word-quiz-hint-text');
    dom.wordQuizSlots = document.getElementById('word-quiz-slots');
    dom.wordQuizFeedback = document.getElementById('word-quiz-feedback');
    dom.wordKbDesktop = document.getElementById('word-kb-desktop');
    dom.wordKbMobile = document.getElementById('word-kb-mobile');
    dom.wordQuizHelpBtn = document.getElementById('word-quiz-help-btn');
    dom.wordQuizNextBtn = document.getElementById('word-quiz-next-btn');

    // Elemen Pop-up Pilih Permainan & Modal Perayaan 5 Soal
    dom.gamePickerModal = document.getElementById('game-picker-modal');
    dom.gamePickerLangBadge = document.getElementById('game-picker-lang-badge');
    dom.pickerPreviewImg1 = document.getElementById('picker-preview-img-1');
    dom.pickerPreviewImg2 = document.getElementById('picker-preview-img-2');
    dom.pickerDesc1 = document.getElementById('picker-desc-1');
    dom.pickerDesc2 = document.getElementById('picker-desc-2');
    dom.closeGamePickerBtn = document.getElementById('close-game-picker-btn');
    dom.startImageQuizBtn = document.getElementById('start-image-quiz-btn');
    dom.startWordQuizBtn = document.getElementById('start-word-quiz-btn');

    dom.celebrationModal = document.getElementById('celebration-modal');
    dom.celebrationSummary = document.getElementById('celebration-summary');
    dom.playAgainBtn = document.getElementById('play-again-btn');
    dom.chooseOtherGameBtn = document.getElementById('choose-other-game-btn');
  }

  /**
   * Mendaftarkan seluruh event listener interaksi pada halaman Belajar Abjad A-Z.
   */
  function bindEvents() {
    // Navigasi mode Belajar & tombol Pop-up Games
    dom.tabLearnBtn.addEventListener('click', switchToLearnMode);
    dom.tabGamesBtn.addEventListener('click', openGamePickerModal);

    // Toggle bahasa Indonesia / English
    dom.langIdBtn.addEventListener('click', () => setLanguage('id'));
    dom.langEnBtn.addEventListener('click', () => setLanguage('en'));

    // Kontrol Mode Belajar
    dom.learnSpeakerBtn.addEventListener('click', () => {
      const item = getActiveList()[currentLearnIndex];
      speakText(buildFlashcardPhrase(item), { speakerBtn: dom.learnSpeakerBtn });
    });
    dom.learnPrevBtn.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLearnLetter(currentLearnIndex - 1, true, true);
    });
    dom.learnNextBtn.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLearnLetter(currentLearnIndex + 1, true, true);
    });

    // Kontrol Kuis 1 (Pilih Gambar)
    dom.imgQuizSpeakerBtn.addEventListener('click', () => {
      if (activeQuizItem) {
        speakText(activeQuizItem.word, { speakerBtn: dom.imgQuizSpeakerBtn });
      }
    });
    dom.imgQuizNextBtn.addEventListener('click', () => {
      if (!isQuestionAnswered) {
        if (window.TamanAudio) window.TamanAudio.playWrong();
        triggerAnimation(dom.imgQuizNextBtn, 'is-shaking');
        dom.imgQuizFeedback.className = 'min-h-[28px] font-display text-lg font-bold text-center text-amber-600';
        dom.imgQuizFeedback.textContent = 'Jawab dulu dengan memilih gambarnya ya! 😊';
        return;
      }
      clearPendingSpeechAndTimers();
      if (window.TamanAudio) window.TamanAudio.playPop();
      if (sessionCorrectCount >= MAX_QUIZ_QUESTIONS) {
        showCelebrationModal();
      } else {
        loadNextImageQuizQuestion();
      }
    });

    // Kontrol Kuis 2 (Tebak Kata)
    dom.wordQuizSpeakerBtn.addEventListener('click', () => {
      if (activeQuizItem) {
        speakText(activeQuizItem.word, { speakerBtn: dom.wordQuizSpeakerBtn });
      }
    });
    dom.wordQuizHelpBtn.addEventListener('click', handleWordHelp);
    dom.wordQuizNextBtn.addEventListener('click', () => {
      if (!isQuestionAnswered) {
        if (window.TamanAudio) window.TamanAudio.playWrong();
        triggerAnimation(dom.wordQuizNextBtn, 'is-shaking');
        dom.wordQuizFeedback.className = 'min-h-[26px] font-display text-base sm:text-lg font-bold text-amber-600';
        dom.wordQuizFeedback.textContent = 'Jawab dulu dan lengkapi katanya ya! 😊';
        return;
      }
      clearPendingSpeechAndTimers();
      if (window.TamanAudio) window.TamanAudio.playPop();
      if (sessionCorrectCount >= MAX_QUIZ_QUESTIONS) {
        showCelebrationModal();
      } else {
        loadNextWordQuizQuestion();
      }
    });

    // Kontrol Pop-up Pilih Permainan
    dom.closeGamePickerBtn.addEventListener('click', closeGamePickerModal);
    dom.gamePickerModal.addEventListener('click', (event) => {
      if (event.target === dom.gamePickerModal) {
        closeGamePickerModal();
      }
    });
    dom.startImageQuizBtn.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      startQuizSession('image-quiz');
    });
    dom.startWordQuizBtn.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      startQuizSession('word-quiz');
    });

    // Kontrol Modal Perayaan 5 Soal
    dom.playAgainBtn.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      startQuizSession(activeView === 'word-quiz' ? 'word-quiz' : 'image-quiz');
    });
    dom.chooseOtherGameBtn.addEventListener('click', openGamePickerModal);

    // Keyboard fisik global
    document.addEventListener('keydown', handlePhysicalKeyboard);
  }

  /**
   * Titik masuk utama saat DOM halaman Belajar Abjad selesai dimuat.
   */
  function initAbjadPage() {
    cacheDomElements();

    // Muat preferensi bahasa terakhir dari localStorage (bawaan: 'id')
    if (window.TamanStorage) {
      activeLang = window.TamanStorage.getLang();
    }

    buildLettersBar();
    buildAdaptiveKeyboards();
    bindEvents();
    updateLanguageUI();
    updateModeChrome();
    renderLearnLetter(0, false, false);
  }

  document.addEventListener('DOMContentLoaded', initAbjadPage);
})();
