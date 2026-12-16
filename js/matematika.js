/* ==========================================================================
   Taman Pintar - Logika Game Matematika Seru! (js/matematika.js)
   Tujuan: Mengelola generator soal campur penjumlahan (+) dan pengurangan (−)
           angka 1-10 tanpa hasil minus, visual 3 buah acak (Apel, Jeruk, Pisang),
           3 tombol jawaban unik, penguncian anti-spam klik, penyimpanan bintang
           di localStorage (TamanStorage), dan modal perayaan setiap 5 soal benar.
   ========================================================================== */
(function () {
  // Konstanta pengaturan sesi & rentang angka soal
  const MAX_SESSION_QUESTIONS = 5;
  const MIN_NUMBER = 1;
  const MAX_NUMBER = 10;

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
  let currentQuestion = null;
  let lastQuestionKey = '';
  let sessionCorrectCount = 0;
  let isAnswerLocked = false;
  let nextQuestionTimer = null;

  // Kumpulan referensi elemen DOM (diisi saat DOM siap)
  const dom = {};

  /* ------------------------------------------------------------------------
     1. Fungsi Logika Murni (Generator Soal, Pilihan Unik, & Acak Array)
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
   * @returns {number[]}
   */
  function generateUniqueChoices(correctAnswer) {
    const choiceSet = new Set([correctAnswer]);
    const offsets = shuffleArray([-3, -2, -1, 1, 2, 3, 4]);

    // Ambil 2 pengecoh unik bernilai >= 0 di sekitar jawaban benar
    for (let i = 0; i < offsets.length && choiceSet.size < 3; i += 1) {
      const candidate = correctAnswer + offsets[i];
      if (candidate >= 0) {
        choiceSet.add(candidate);
      }
    }

    // Jaring pengaman tambahan jika masih kurang dari 3 angka unik
    let fallbackVal = 0;
    while (choiceSet.size < 3) {
      choiceSet.add(fallbackVal);
      fallbackVal += 1;
    }

    return shuffleArray(Array.from(choiceSet));
  }

  /**
   * Membuat 1 soal matematika acak campur (+ / -) angka 1-10 tanpa hasil minus.
   * Menghindari soal yang sama persis muncul dua kali berturut-turut.
   * @returns {object}
   */
  function generateMathQuestion() {
    let operator = '+';
    let num1 = 1;
    let num2 = 1;
    let answer = 2;
    let questionKey = '';

    // Coba beberapa kali agar tidak mengulang soal yang identik berurutan
    for (let attempt = 0; attempt < 8; attempt += 1) {
      operator = Math.random() < 0.5 ? '+' : '-';

      if (operator === '+') {
        // Penjumlahan: angka 1-10 yang ramah dihitung secara visual oleh anak TK
        num1 = randomInt(MIN_NUMBER, 6);
        num2 = randomInt(MIN_NUMBER, Math.min(6, MAX_NUMBER - num1 + 4));
        num1 = Math.min(num1, MAX_NUMBER);
        num2 = Math.min(num2, MAX_NUMBER);
        answer = num1 + num2;
      } else {
        // Pengurangan: selalu pastikan num1 >= num2 agar hasil minimal 0 (tidak minus)
        num1 = randomInt(MIN_NUMBER, MAX_NUMBER);
        num2 = randomInt(MIN_NUMBER, num1);
        answer = num1 - num2;
      }

      questionKey = `${num1}${operator}${num2}`;
      if (questionKey !== lastQuestionKey) break;
    }

    lastQuestionKey = questionKey;
    const fruit = FRUIT_ITEMS[randomInt(0, FRUIT_ITEMS.length - 1)];
    const choices = generateUniqueChoices(answer);

    return {
      num1,
      num2,
      operator,
      displayOperator: operator === '+' ? '+' : '−',
      answer,
      fruit,
      choices,
    };
  }

  /* ------------------------------------------------------------------------
     2. Helper Visual (Animasi, Konfeti, Skor Bintang, & Progres Sesi)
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
   * Membaca dan menampilkan total bintang tersimpan dari TamanStorage.
   * @returns {number}
   */
  function syncTotalStarsUI() {
    const totalStars = window.TamanStorage ? window.TamanStorage.getStars() : 0;
    dom.totalStars.textContent = String(totalStars);
    return totalStars;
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

  /* ------------------------------------------------------------------------
     3. Render Papan Soal Visual & 3 Tombol Pilihan Jawaban
     ------------------------------------------------------------------------ */

  /**
   * Merender sejumlah gambar buah di dalam kotak kiri atau kanan papan soal.
   * Ukuran buah otomatis menyesuaikan bila jumlah buah banyak (> 6) agar tetap rapi.
   * @param {HTMLElement} container
   * @param {object} fruit
   * @param {number} count
   */
  function renderFruitGroup(container, fruit, count) {
    container.innerHTML = '';
    const sizeClass = count > 6 ? 'w-9 h-9 sm:w-11 sm:h-11' : 'w-11 h-11 sm:w-14 sm:h-14';

    for (let i = 0; i < count; i += 1) {
      const img = document.createElement('img');
      img.src = fruit.image;
      img.alt = fruit.label;
      img.className = `${sizeClass} object-contain select-none`;
      img.decoding = 'async';
      container.appendChild(img);
    }
  }

  /**
   * Merender seluruh tampilan soal matematika dan 3 tombol jawaban unik.
   * @param {object} question
   */
  function renderQuestion(question) {
    // Perbarui balon sapaan maskot Singa sesuai buah aktif
    dom.lionBubbleText.textContent = question.fruit.prompt;

    // Render visual buah kiri & kanan beserta label jumlahnya
    renderFruitGroup(dom.fruitGroupLeft, question.fruit, question.num1);
    renderFruitGroup(dom.fruitGroupRight, question.fruit, question.num2);
    dom.fruitLabelLeft.textContent = `${question.num1} ${question.fruit.label}`;
    dom.fruitLabelRight.textContent = `${question.num2} ${question.fruit.label}`;

    // Render operator, kotak jawaban (?), dan persamaan angka
    dom.operatorSign.textContent = question.displayOperator;
    dom.answerBox.textContent = '?';
    dom.answerBox.classList.remove('is-solved');
    dom.numericEquation.textContent =
      `${question.num1} ${question.displayOperator} ${question.num2} = ?`;
    dom.feedbackText.textContent = '';

    renderSessionProgress();

    // Render 3 tombol pilihan jawaban jumbo (Oranye, Hijau, Ungu)
    dom.choicesRow.innerHTML = '';
    question.choices.forEach((choiceValue, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const colorClass = CHOICE_BTN_CLASSES[index % CHOICE_BTN_CLASSES.length];
      btn.className = `btn-3d ${colorClass} min-h-[72px] sm:min-h-[86px] text-3xl sm:text-4xl rounded-3xl`;
      btn.textContent = String(choiceValue);
      btn.setAttribute('aria-label', `Jawaban ${choiceValue}`);
      btn.addEventListener('click', () => handleChoiceClick(btn, choiceValue));
      dom.choicesRow.appendChild(btn);
    });

    triggerAnimation(dom.questionCard, 'pop-in');
  }

  /**
   * Memuat 1 soal baru dan membuka kembali kunci tombol jawaban.
   */
  function loadNextQuestion() {
    if (nextQuestionTimer) {
      window.clearTimeout(nextQuestionTimer);
      nextQuestionTimer = null;
    }
    isAnswerLocked = false;
    currentQuestion = generateMathQuestion();
    renderQuestion(currentQuestion);
  }

  /* ------------------------------------------------------------------------
     4. Interaksi Jawaban (Anti-Spam Klik, Feedback Ramah, & Modal 5 Soal)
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
      const updatedTotalStars = window.TamanStorage
        ? window.TamanStorage.addStars(1)
        : Number(dom.totalStars.textContent || 0) + 1;
      dom.totalStars.textContent = String(updatedTotalStars);

      // Tampilkan jawaban benar di papan soal & beri sorotan hijau
      clickedBtn.classList.add('math-choice-correct');
      dom.answerBox.textContent = String(currentQuestion.answer);
      dom.answerBox.classList.add('is-solved');
      dom.numericEquation.textContent =
        `${currentQuestion.num1} ${currentQuestion.displayOperator} ${currentQuestion.num2} = ${currentQuestion.answer}`;
      dom.lionBubbleText.textContent = 'Wah, kamu pintar sekali! 🎉';
      dom.feedbackText.className = 'min-h-[26px] font-display text-base sm:text-lg font-bold text-center text-emerald-600';
      dom.feedbackText.textContent = '🎉 Hore! Jawabanmu benar! +1 Bintang';

      renderSessionProgress();
      if (window.TamanAudio) window.TamanAudio.playCorrect();
      spawnConfetti();

      // Lanjut soal berikutnya atau tampilkan modal perayaan setiap 5 soal benar
      nextQuestionTimer = window.setTimeout(() => {
        if (sessionCorrectCount >= MAX_SESSION_QUESTIONS) {
          showCelebrationModal();
        } else {
          loadNextQuestion();
        }
      }, 1200);
    } else {
      // Jawaban salah: getar halus tanpa warna error keras atau teks marah
      if (window.TamanAudio) window.TamanAudio.playWrong();
      triggerAnimation(clickedBtn, 'is-shaking');
      dom.lionBubbleText.textContent = 'Coba hitung lagi pelan-pelan ya! 😊';
      dom.feedbackText.className = 'min-h-[26px] font-display text-base sm:text-lg font-bold text-center text-amber-600';
      dom.feedbackText.textContent = 'Belum tepat, yuk coba angka lain! 😊';
    }
  }

  /**
   * Menampilkan modal perayaan singkat setiap 5 soal benar selesai.
   */
  function showCelebrationModal() {
    const totalStars = syncTotalStarsUI();
    if (window.TamanAudio) window.TamanAudio.playSparkle();
    spawnConfetti();

    dom.celebrationSummary.textContent =
      `${MAX_SESSION_QUESTIONS} soal Matematika selesai! Total Bintang: ${totalStars}`;
    dom.celebrationModal.classList.remove('hidden');
    dom.celebrationModal.classList.add('flex');
  }

  /**
   * Memulai ulang sesi 5 soal baru saat anak menekan tombol "Main Lagi".
   */
  function restartSession() {
    if (window.TamanAudio) window.TamanAudio.playPop();
    sessionCorrectCount = 0;
    dom.celebrationModal.classList.add('hidden');
    dom.celebrationModal.classList.remove('flex');
    loadNextQuestion();
  }

  /* ------------------------------------------------------------------------
     5. Inisialisasi DOM & Event Listener Halaman Matematika Seru!
     ------------------------------------------------------------------------ */

  /**
   * Mengumpulkan semua referensi elemen DOM yang dibutuhkan halaman Matematika.
   */
  function cacheDomElements() {
    dom.totalStars = document.getElementById('math-total-stars');
    dom.lionBubbleText = document.getElementById('lion-bubble-text');
    dom.questionCard = document.getElementById('math-question-card');
    dom.progressText = document.getElementById('math-progress-text');
    dom.progressStars = document.getElementById('math-progress-stars');
    dom.fruitGroupLeft = document.getElementById('fruit-group-left');
    dom.fruitGroupRight = document.getElementById('fruit-group-right');
    dom.fruitLabelLeft = document.getElementById('fruit-label-left');
    dom.fruitLabelRight = document.getElementById('fruit-label-right');
    dom.operatorSign = document.getElementById('math-operator-sign');
    dom.answerBox = document.getElementById('math-answer-box');
    dom.numericEquation = document.getElementById('math-numeric-equation');
    dom.feedbackText = document.getElementById('math-feedback-text');
    dom.choicesRow = document.getElementById('math-choices-row');
    dom.celebrationModal = document.getElementById('math-celebration-modal');
    dom.celebrationSummary = document.getElementById('math-celebration-summary');
    dom.playAgainBtn = document.getElementById('math-play-again-btn');
  }

  /**
   * Titik masuk utama saat DOM halaman Matematika Seru! selesai dimuat.
   */
  function initMathPage() {
    cacheDomElements();
    syncTotalStarsUI();
    dom.playAgainBtn.addEventListener('click', restartSession);
    loadNextQuestion();
  }

  document.addEventListener('DOMContentLoaded', initMathPage);
})();
