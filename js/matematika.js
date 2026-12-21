/* ==========================================================================
   Taman Pintar - Logika Game Matematika Seru! (js/matematika.js)
   Tujuan: Mengelola 4 level bertahap ramah anak (L1 Hitung Buah, L2 Tambah +,
           L3 Kurang − dengan visual buah diambil, dan L4 Campur +/−),
           narator suara soal Web Speech API (id-ID) dengan fallback aman,
           3 tombol jawaban unik, penguncian anti-spam klik, bintang terpadu
           di localStorage (TamanStorage), dan modal perayaan setiap 5 soal.
   ========================================================================== */
(function () {
  // Konstanta pengaturan sesi & rentang angka soal
  const MAX_SESSION_QUESTIONS = 5;
  const MIN_NUMBER = 1;
  const MAX_NUMBER = 10;

  // Konfigurasi 4 level bertahap ramah usia 4-6 tahun
  const MATH_LEVELS = {
    count: {
      id: 'count',
      label: 'Level 1: Hitung Buah',
      activeClass: 'is-active-count',
      nextId: 'add',
      nextLabel: '➡️ Lanjut Level 2: Tambah',
    },
    add: {
      id: 'add',
      label: 'Level 2: Tambah (+)',
      activeClass: 'is-active-add',
      nextId: 'sub',
      nextLabel: '➡️ Lanjut Level 3: Kurang',
    },
    sub: {
      id: 'sub',
      label: 'Level 3: Kurang (−)',
      activeClass: 'is-active-sub',
      nextId: 'mix',
      nextLabel: '➡️ Lanjut Level 4: Campur',
    },
    mix: {
      id: 'mix',
      label: 'Level 4: Campur (+ & −)',
      activeClass: 'is-active-mix',
      nextId: null,
      nextLabel: '',
    },
  };

  // Warna tema 3 tombol jawaban jumbo (selaras dengan desain Figma D1/M1)
  const CHOICE_BTN_CLASSES = ['btn-orange', 'btn-green', 'btn-purple'];

  // Warna konfeti perayaan saat jawaban benar
  const CONFETTI_COLORS = ['#ff595e', '#ff924c', '#ffca3a', '#52d681', '#4ea8de', '#9b5de5'];

  // Daftar 3 variasi objek buah acak sesuai docs/design.md
  const FRUIT_ITEMS = [
    {
      id: 'apple',
      label: 'apel',
      prompt: 'Ayo hitung apelnya!',
      image: '../assets/images/objek-math/apple.png',
    },
    {
      id: 'orange',
      label: 'jeruk',
      prompt: 'Ayo hitung jeruknya!',
      image: '../assets/images/objek-math/orange.png',
    },
    {
      id: 'banana',
      label: 'pisang',
      prompt: 'Ayo hitung pisangnya!',
      image: '../assets/images/objek-math/banana.png',
    },
  ];

  // Status sesi permainan aktif
  let activeLevelId = 'count';
  let currentQuestion = null;
  let lastQuestionKey = '';
  let sessionCorrectCount = 0;
  let isAnswerLocked = false;
  let nextQuestionTimer = null;

  // Kumpulan referensi elemen DOM (diisi saat DOM siap)
  const dom = {};

  /* ------------------------------------------------------------------------
     1. Fungsi Logika Murni (Generator Soal per Level, Pilihan Unik, & Acak)
     ------------------------------------------------------------------------ */

  /**
   * Menghasilkan bilangan bulat acak dalam rentang [min, max] inklusif.
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Mengacak urutan elemen array menggunakan algoritma Fisher-Yates.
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
   * Menghasilkan 3 pilihan jawaban unik dan tidak negatif (>= 0) yang memuat
   * jawaban benar beserta 2 pengecoh dekat yang masuk akal untuk anak 4-6 tahun.
   * @param {number} correctAnswer
   * @param {number} [minChoice=0]
   * @returns {number[]}
   */
  function generateUniqueChoices(correctAnswer, minChoice) {
    const floorVal = typeof minChoice === 'number' ? minChoice : 0;
    const choiceSet = new Set([correctAnswer]);
    const offsets = shuffleArray([-3, -2, -1, 1, 2, 3, 4]);

    // Ambil 2 pengecoh unik bernilai >= floorVal di sekitar jawaban benar
    for (let i = 0; i < offsets.length && choiceSet.size < 3; i += 1) {
      const candidate = correctAnswer + offsets[i];
      if (candidate >= floorVal) {
        choiceSet.add(candidate);
      }
    }

    // Jaring pengaman tambahan jika masih kurang dari 3 angka unik
    let fallbackVal = floorVal;
    while (choiceSet.size < 3) {
      choiceSet.add(fallbackVal);
      fallbackVal += 1;
    }

    return shuffleArray(Array.from(choiceSet));
  }

  /**
   * Membuat kalimat narasi ramah anak untuk dibacakan oleh Web Speech API.
   * @param {object} question
   * @returns {string}
   */
  function buildQuestionSpeech(question) {
    if (question.type === 'count') {
      return `Ada berapa ${question.fruit.label} di sini?`;
    }
    if (question.type === 'add') {
      return `${question.num1} ${question.fruit.label} ditambah ${question.num2} ${question.fruit.label}, berapa semuanya?`;
    }
    return `Ada ${question.num1} ${question.fruit.label}, diambil ${question.num2} ${question.fruit.label}, tinggal berapa ya?`;
  }

  /**
   * Membuat 1 soal matematika sesuai level aktif (count, add, sub, atau mix).
   * Menghindari soal yang sama persis muncul dua kali berturut-turut.
   * @param {'count'|'add'|'sub'|'mix'} levelId
   * @returns {object}
   */
  function generateMathQuestion(levelId) {
    let type = 'count';
    let num1 = 1;
    let num2 = 0;
    let answer = 1;
    let questionKey = '';

    // Coba beberapa kali agar tidak mengulang soal yang identik berurutan
    for (let attempt = 0; attempt < 8; attempt += 1) {
      if (levelId === 'count') {
        type = 'count';
        num1 = randomInt(MIN_NUMBER, MAX_NUMBER);
        num2 = 0;
        answer = num1;
      } else if (levelId === 'add') {
        type = 'add';
        // Level 2: penjumlahan sederhana (1-5 + 1-5) agar mudah dihitung anak usia 5 tahun
        num1 = randomInt(MIN_NUMBER, 5);
        num2 = randomInt(MIN_NUMBER, 5);
        answer = num1 + num2;
      } else if (levelId === 'sub') {
        type = 'sub';
        // Level 3: pengurangan tanpa hasil minus (num1 2-10, num2 1..num1)
        num1 = randomInt(2, MAX_NUMBER);
        num2 = randomInt(MIN_NUMBER, num1);
        answer = num1 - num2;
      } else {
        // Level 4: campur penjumlahan (+) & pengurangan (−)
        type = Math.random() < 0.5 ? 'add' : 'sub';
        if (type === 'add') {
          num1 = randomInt(MIN_NUMBER, 6);
          num2 = randomInt(MIN_NUMBER, Math.min(6, MAX_NUMBER - num1 + 2));
          answer = num1 + num2;
        } else {
          num1 = randomInt(2, MAX_NUMBER);
          num2 = randomInt(MIN_NUMBER, num1);
          answer = num1 - num2;
        }
      }

      questionKey = `${type}:${num1}:${num2}`;
      if (questionKey !== lastQuestionKey) break;
    }

    lastQuestionKey = questionKey;
    const fruit = FRUIT_ITEMS[randomInt(0, FRUIT_ITEMS.length - 1)];
    const minChoice = type === 'count' ? 1 : 0;
    const choices = generateUniqueChoices(answer, minChoice);

    const question = {
      type,
      num1,
      num2,
      displayOperator: type === 'add' ? '+' : '−',
      answer,
      fruit,
      choices,
    };
    question.speechText = buildQuestionSpeech(question);
    return question;
  }

  /* ------------------------------------------------------------------------
     2. Helper Narator Suara (Web Speech API id-ID dengan Fallback Aman)
     ------------------------------------------------------------------------ */

  /**
   * Memilih voice Bahasa Indonesia terbaik yang tersedia di browser.
   * @returns {SpeechSynthesisVoice|null}
   */
  function pickIndonesianVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'id-id') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id')) ||
      null
    );
  }

  /**
   * Menghentikan timer transisi tertunda & narasi suara yang sedang berjalan.
   */
  function clearPendingSpeechAndTimers() {
    if (nextQuestionTimer) {
      window.clearTimeout(nextQuestionTimer);
      nextQuestionTimer = null;
    }
    if (dom.speakerBtn) {
      dom.speakerBtn.classList.remove('speaker-speaking');
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (error) {
        // Abaikan error pembatalan speech
      }
    }
  }

  /**
   * Membacakan kalimat soal atau pujian dengan Web Speech API (id-ID)
   * secara aman serta menghormati status mute global TamanAudio.
   * @param {string} text
   * @param {object} [options]
   */
  function speakMathText(text, options) {
    const opts = options || {};
    const onDone = typeof opts.onDone === 'function' ? opts.onDone : null;
    const fallbackDelay = opts.fallbackDelay || 1400;

    let finished = false;
    let fallbackTimer = null;

    function completeOnce() {
      if (finished) return;
      finished = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      if (dom.speakerBtn) dom.speakerBtn.classList.remove('speaker-speaking');
      if (onDone) onDone();
    }

    const isMuted = window.TamanAudio && window.TamanAudio.isMuted();
    if (isMuted || !('speechSynthesis' in window)) {
      if (onDone) {
        fallbackTimer = window.setTimeout(completeOnce, Math.min(fallbackDelay, 1000));
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.92;
      utterance.pitch = 1.06;

      const matchedVoice = pickIndonesianVoice();
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      if (dom.speakerBtn) dom.speakerBtn.classList.add('speaker-speaking');
      utterance.onend = completeOnce;
      utterance.onerror = completeOnce;

      // Fallback timeout bila event onend tidak terpanggil di browser tertentu
      fallbackTimer = window.setTimeout(completeOnce, fallbackDelay + 1400);
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      if (onDone) {
        fallbackTimer = window.setTimeout(completeOnce, 900);
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Helper Visual (Animasi, Konfeti, Skor Bintang, & Progres Sesi)
     ------------------------------------------------------------------------ */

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
   * Menampilkan animasi konfeti ceria saat anak menjawab benar.
   */
  function spawnConfetti() {
    for (let i = 0; i < 20; i += 1) {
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
   * Membaca dan menampilkan total bintang terpadu dari TamanStorage.
   * @returns {number}
   */
  function syncTotalStarsUI() {
    if (window.TamanStorage) {
      return window.TamanStorage.syncStarBadges();
    }
    return Number(dom.totalStars.textContent || 0);
  }

  /**
   * Memperbarui indikator progres sesi ("Soal X dari 5") dan 5 ikon bintang.
   */
  function renderSessionProgress() {
    const currentNumber = Math.min(sessionCorrectCount + 1, MAX_SESSION_QUESTIONS);
    dom.progressText.textContent = `Soal ${currentNumber} dari ${MAX_SESSION_QUESTIONS}`;

    let starsStr = '';
    for (let i = 0; i < MAX_SESSION_QUESTIONS; i += 1) {
      starsStr += i < sessionCorrectCount ? '⭐' : '☆';
    }
    dom.progressStars.textContent = starsStr;
  }

  /**
   * Memperbarui tampilan tombol level aktif di bar atas.
   */
  function updateLevelButtonsUI() {
    dom.levelButtons.forEach((btn) => {
      const btnLevel = btn.getAttribute('data-math-level');
      const levelCfg = MATH_LEVELS[btnLevel];
      const isActive = btnLevel === activeLevelId;

      btn.classList.remove('is-active-count', 'is-active-add', 'is-active-sub', 'is-active-mix');
      if (isActive && levelCfg) {
        btn.classList.add(levelCfg.activeClass);
      }
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  /* ------------------------------------------------------------------------
     4. Render Papan Soal Visual & 3 Tombol Pilihan Jawaban
     ------------------------------------------------------------------------ */

  /**
   * Merender sejumlah gambar buah di dalam kotak soal.
   * Jika takenCount > 0 (untuk pengurangan), sejumlah buah terakhir ditandai
   * redup & dicoret lembut agar anak bisa menghitung langsung sisa buahnya.
   * @param {HTMLElement} container
   * @param {object} fruit
   * @param {number} count
   * @param {number} [takenCount=0]
   */
  function renderFruitGroup(container, fruit, count, takenCount) {
    container.innerHTML = '';
    const sizeClass = count > 6 ? 'math-fruit-icon-sm' : 'math-fruit-icon';
    const safeTaken = Math.max(0, Math.min(count, takenCount || 0));
    const takenStartIndex = count - safeTaken;

    for (let i = 0; i < count; i += 1) {
      const slot = document.createElement('span');
      slot.className = 'math-fruit-slot';
      if (i >= takenStartIndex) {
        slot.classList.add('is-taken');
      }

      const img = document.createElement('img');
      img.src = fruit.image;
      img.alt = fruit.label;
      img.className = sizeClass;
      img.decoding = 'async';
      slot.appendChild(img);
      container.appendChild(slot);
    }
  }

  /**
   * Merender seluruh tampilan soal matematika sesuai tipe (count / add / sub)
   * dan 3 tombol jawaban unik.
   * @param {object} question
   */
  function renderQuestion(question) {
    // Perbarui balon sapaan maskot Singa sesuai buah & jenis soal
    if (question.type === 'sub') {
      dom.lionBubbleText.textContent = `Hitung sisa ${question.fruit.label} yang tidak dicoret!`;
    } else {
      dom.lionBubbleText.textContent = question.fruit.prompt;
    }

    if (question.type === 'count') {
      // Level 1: tampilkan 1 kotak buah saja (tanpa operator & kotak kanan)
      dom.fruitBoxLeft.classList.add('math-fruit-box-wide');
      dom.operatorSign.classList.add('hidden');
      dom.fruitBoxRight.classList.add('hidden');

      renderFruitGroup(dom.fruitGroupLeft, question.fruit, question.num1, 0);
      dom.fruitLabelLeft.textContent = `Hitung ${question.fruit.label}nya!`;
      dom.numericEquation.textContent = `Ada berapa ${question.fruit.label}?`;
    } else if (question.type === 'add') {
      // Level 2 / Campur (+): tampilkan kotak kiri + kotak kanan = ?
      dom.fruitBoxLeft.classList.remove('math-fruit-box-wide');
      dom.operatorSign.classList.remove('hidden');
      dom.fruitBoxRight.classList.remove('hidden');

      renderFruitGroup(dom.fruitGroupLeft, question.fruit, question.num1, 0);
      renderFruitGroup(dom.fruitGroupRight, question.fruit, question.num2, 0);
      dom.fruitLabelLeft.textContent = `${question.num1} ${question.fruit.label}`;
      dom.fruitLabelRight.textContent = `${question.num2} ${question.fruit.label}`;
      dom.operatorSign.textContent = '+';
      dom.numericEquation.textContent = `${question.num1} + ${question.num2} = ?`;
    } else {
      // Level 3 / Campur (−): 1 kotak berisi num1 buah dengan num2 buah terakhir dicoret
      dom.fruitBoxLeft.classList.add('math-fruit-box-wide');
      dom.operatorSign.classList.add('hidden');
      dom.fruitBoxRight.classList.add('hidden');

      renderFruitGroup(dom.fruitGroupLeft, question.fruit, question.num1, question.num2);
      dom.fruitLabelLeft.textContent =
        `${question.num1} ${question.fruit.label}, diambil ${question.num2}`;
      dom.numericEquation.textContent = `${question.num1} − ${question.num2} = ?`;
    }

    // Reset kotak jawaban & pesan feedback
    dom.answerBox.textContent = '?';
    dom.answerBox.classList.remove('is-solved');
    dom.feedbackText.textContent = '';

    renderSessionProgress();

    // Render 3 tombol pilihan jawaban jumbo (Oranye, Hijau, Ungu)
    dom.choicesRow.innerHTML = '';
    question.choices.forEach((choiceValue, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const colorClass = CHOICE_BTN_CLASSES[index % CHOICE_BTN_CLASSES.length];
      btn.className = `btn-3d ${colorClass} math-choice-btn`;
      btn.textContent = String(choiceValue);
      btn.setAttribute('aria-label', `Jawaban ${choiceValue}`);
      btn.addEventListener('click', () => handleChoiceClick(btn, choiceValue));
      dom.choicesRow.appendChild(btn);
    });

    triggerAnimation(dom.questionCard, 'pop-in');
  }

  /**
   * Memuat 1 soal baru, membuka kunci tombol jawaban, & membacakan soal.
   */
  function loadNextQuestion() {
    clearPendingSpeechAndTimers();
    isAnswerLocked = false;
    currentQuestion = generateMathQuestion(activeLevelId);
    renderQuestion(currentQuestion);
    speakMathText(currentQuestion.speechText);
  }

  /**
   * Berpindah ke level Matematika lain, simpan pilihan ke localStorage, & mulai sesi baru.
   * @param {'count'|'add'|'sub'|'mix'} nextLevelId
   */
  function selectLevel(nextLevelId) {
    if (!MATH_LEVELS[nextLevelId]) return;
    if (window.TamanAudio) window.TamanAudio.playPop();

    activeLevelId = nextLevelId;
    if (window.TamanStorage) {
      window.TamanStorage.setMathLevel(activeLevelId);
    }

    sessionCorrectCount = 0;
    lastQuestionKey = '';
    dom.celebrationModal.classList.add('hidden');
    updateLevelButtonsUI();
    loadNextQuestion();
  }

  /* ------------------------------------------------------------------------
     5. Interaksi Jawaban (Anti-Spam Klik, Narator, Feedback, & Modal 5 Soal)
     ------------------------------------------------------------------------ */

  /**
   * Mengunci atau membuka seluruh tombol pilihan jawaban (mencegah spam klik).
   * @param {boolean} disabled
   */
  function setChoicesDisabled(disabled) {
    dom.choicesRow.querySelectorAll('button').forEach((btn) => {
      btn.disabled = disabled;
    });
  }

  /**
   * Memproses klik tombol jawaban anak dengan penguncian anti-spam klik.
   * @param {HTMLButtonElement} clickedBtn
   * @param {number} chosenValue
   */
  function handleChoiceClick(clickedBtn, chosenValue) {
    if (isAnswerLocked || !currentQuestion) return;

    if (chosenValue === currentQuestion.answer) {
      // Kunci seluruh tombol segera agar bintang tidak bertambah ganda
      isAnswerLocked = true;
      setChoicesDisabled(true);

      sessionCorrectCount += 1;
      if (window.TamanStorage) {
        window.TamanStorage.addStars(1);
      } else {
        dom.totalStars.textContent = String(Number(dom.totalStars.textContent || 0) + 1);
      }

      // Tampilkan jawaban benar di papan soal & beri sorotan hijau
      clickedBtn.classList.add('math-choice-correct');
      dom.answerBox.textContent = String(currentQuestion.answer);
      dom.answerBox.classList.add('is-solved');

      if (currentQuestion.type === 'count') {
        dom.numericEquation.textContent =
          `Ada ${currentQuestion.answer} ${currentQuestion.fruit.label}!`;
      } else {
        dom.numericEquation.textContent =
          `${currentQuestion.num1} ${currentQuestion.displayOperator} ${currentQuestion.num2} = ${currentQuestion.answer}`;
      }

      dom.lionBubbleText.textContent = 'Wah, kamu pintar sekali! 🎉';
      dom.feedbackText.className = 'feedback-text feedback-success';
      dom.feedbackText.textContent = '🎉 Hore! Jawabanmu benar! +1 Bintang';

      renderSessionProgress();
      if (window.TamanAudio) window.TamanAudio.playCorrect();
      spawnConfetti();

      // Bacakan pujian & tunggu narator selesai sebelum lanjut soal atau buka modal 5 soal
      speakMathText(`Hebat! Jawabannya ${currentQuestion.answer}!`, {
        fallbackDelay: 1200,
        onDone: () => {
          nextQuestionTimer = window.setTimeout(() => {
            if (sessionCorrectCount >= MAX_SESSION_QUESTIONS) {
              showCelebrationModal();
            } else {
              loadNextQuestion();
            }
          }, 350);
        },
      });
    } else {
      // Jawaban salah: getar halus tanpa warna error keras atau teks marah
      if (window.TamanAudio) window.TamanAudio.playWrong();
      triggerAnimation(clickedBtn, 'is-shaking');
      dom.lionBubbleText.textContent = 'Coba hitung lagi pelan-pelan ya! 😊';
      dom.feedbackText.className = 'feedback-text feedback-hint';
      dom.feedbackText.textContent = 'Belum tepat, yuk coba angka lain! 😊';
      speakMathText('Belum tepat, yuk hitung lagi pelan-pelan!');
    }
  }

  /**
   * Menampilkan modal perayaan singkat setiap 5 soal benar selesai,
   * lengkap dengan tombol naik level jika belum di level tertinggi.
   */
  function showCelebrationModal() {
    const totalStars = syncTotalStarsUI();
    const levelCfg = MATH_LEVELS[activeLevelId] || MATH_LEVELS.count;

    if (window.TamanAudio) window.TamanAudio.playSparkle();
    spawnConfetti();

    dom.celebrationSummary.textContent =
      `${MAX_SESSION_QUESTIONS} soal ${levelCfg.label} selesai! Total Bintang: ${totalStars}`;

    if (levelCfg.nextId) {
      dom.nextLevelBtn.textContent = levelCfg.nextLabel;
      dom.nextLevelBtn.classList.remove('hidden');
    } else {
      dom.nextLevelBtn.classList.add('hidden');
    }

    dom.celebrationModal.classList.remove('hidden');
    speakMathText('Hore! Kamu hebat sekali!');
  }

  /**
   * Memulai ulang sesi 5 soal baru pada level yang sama.
   */
  function restartSession() {
    if (window.TamanAudio) window.TamanAudio.playPop();
    sessionCorrectCount = 0;
    dom.celebrationModal.classList.add('hidden');
    loadNextQuestion();
  }

  /* ------------------------------------------------------------------------
     6. Inisialisasi DOM & Event Listener Halaman Matematika Seru!
     ------------------------------------------------------------------------ */

  /**
   * Mengumpulkan semua referensi elemen DOM yang dibutuhkan halaman Matematika.
   */
  function cacheDomElements() {
    dom.totalStars = document.getElementById('math-total-stars');
    dom.levelButtons = Array.from(document.querySelectorAll('[data-math-level]'));
    dom.lionBubbleText = document.getElementById('lion-bubble-text');
    dom.questionCard = document.getElementById('math-question-card');
    dom.progressText = document.getElementById('math-progress-text');
    dom.progressStars = document.getElementById('math-progress-stars');
    dom.fruitBoxLeft = document.getElementById('fruit-box-left');
    dom.fruitBoxRight = document.getElementById('fruit-box-right');
    dom.fruitGroupLeft = document.getElementById('fruit-group-left');
    dom.fruitGroupRight = document.getElementById('fruit-group-right');
    dom.fruitLabelLeft = document.getElementById('fruit-label-left');
    dom.fruitLabelRight = document.getElementById('fruit-label-right');
    dom.operatorSign = document.getElementById('math-operator-sign');
    dom.answerBox = document.getElementById('math-answer-box');
    dom.numericEquation = document.getElementById('math-numeric-equation');
    dom.speakerBtn = document.getElementById('math-speaker-btn');
    dom.feedbackText = document.getElementById('math-feedback-text');
    dom.choicesRow = document.getElementById('math-choices-row');
    dom.celebrationModal = document.getElementById('math-celebration-modal');
    dom.celebrationSummary = document.getElementById('math-celebration-summary');
    dom.nextLevelBtn = document.getElementById('math-next-level-btn');
    dom.playAgainBtn = document.getElementById('math-play-again-btn');
  }

  /**
   * Titik masuk utama saat DOM halaman Matematika Seru! selesai dimuat.
   */
  function initMathPage() {
    cacheDomElements();

    // Muat level tersimpan dari TamanStorage (default Level 1: Hitung Buah)
    if (window.TamanStorage) {
      activeLevelId = window.TamanStorage.getMathLevel();
    }

    // Siapkan daftar voice Web Speech API lebih awal bila didukung browser
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    syncTotalStarsUI();
    updateLevelButtonsUI();

    dom.levelButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const levelId = btn.getAttribute('data-math-level');
        if (levelId && levelId !== activeLevelId) {
          selectLevel(levelId);
        }
      });
    });

    dom.speakerBtn.addEventListener('click', () => {
      if (currentQuestion) {
        speakMathText(currentQuestion.speechText);
      }
    });

    dom.nextLevelBtn.addEventListener('click', () => {
      const levelCfg = MATH_LEVELS[activeLevelId];
      if (levelCfg && levelCfg.nextId) {
        selectLevel(levelCfg.nextId);
      }
    });

    dom.playAgainBtn.addEventListener('click', restartSession);
    loadNextQuestion();
  }

  document.addEventListener('DOMContentLoaded', initMathPage);
})();
