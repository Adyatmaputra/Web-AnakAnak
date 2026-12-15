/* ==========================================================================
   Taman Pintar - Logika Game Matematika Seru!
   ========================================================================== */
(function () {
  // Variasi buah (ganti path 'src' jika sudah menggunakan file PNG/JPG asli)
  const FRUITS = [
    { name: 'apel', src: '../assets/images/apel.svg', alt: 'Apel' },
    { name: 'jeruk', src: '../assets/images/jeruk.svg', alt: 'Jeruk' },
    { name: 'pisang', src: '../assets/images/pisang.svg', alt: 'Pisang' },
    { name: 'stroberi', src: '../assets/images/stroberi.svg', alt: 'Stroberi' },
    { name: 'semangka', src: '../assets/images/semangka.svg', alt: 'Semangka' },
  ];

  const visualEquationEl = document.getElementById('visual-equation');
  const numericEquationEl = document.getElementById('numeric-equation');
  const choicesRowEl = document.getElementById('choices-row');
  const starScoreEl = document.getElementById('star-score');
  const lionMascotEl = document.getElementById('lion-mascot');
  const lionBubbleEl = document.getElementById('lion-bubble');
  const confettiLayerEl = document.getElementById('confetti-layer');
  const feedbackPopupEl = document.getElementById('feedback-popup');
  const feedbackCardEl = document.getElementById('feedback-card');
  const feedbackEmojiEl = document.getElementById('feedback-emoji');
  const feedbackTitleEl = document.getElementById('feedback-title');
  const feedbackDescEl = document.getElementById('feedback-desc');
  const guidePopupEl = document.getElementById('guide-popup');
  const guideOpenBtnEl = document.getElementById('guide-open-btn');
  const guideCloseBtnEl = document.getElementById('guide-close-btn');

  let stars = 0;
  let currentAnswer = 0;
  let currentFruit = FRUITS[0];
  let isTransitioning = false;
  let popupTimer = null;

  const buttonThemes = ['btn-orange', 'btn-blue', 'btn-purple'];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createFruitGroup(count, fruit) {
    const group = document.createElement('div');
    group.className = 'apple-group';
    for (let i = 0; i < count; i += 1) {
      const img = document.createElement('img');
      img.src = fruit.src;
      img.alt = fruit.alt;
      img.className = 'apple-icon';
      group.appendChild(img);
    }
    return group;
  }

  function generateChoices(correct) {
    const options = new Set([correct]);
    while (options.size < 3) {
      const offset = randInt(-3, 3);
      const candidate = correct + offset;
      if (candidate >= 0 && candidate <= 20 && candidate !== correct) {
        options.add(candidate);
      }
    }
    return shuffleArray(Array.from(options));
  }

  function spawnConfetti() {
    const colors = ['#ff595e', '#ffca3a', '#52d681', '#4ea8de', '#9b5de5', '#ff924c'];
    for (let i = 0; i < 24; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${randInt(5, 95)}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
      confettiLayerEl.appendChild(piece);
      setTimeout(() => {
        piece.remove();
      }, 1450);
    }
  }

  function showPopup(isSuccess, emoji, title, desc, durationMs) {
    if (popupTimer) {
      clearTimeout(popupTimer);
    }
    feedbackCardEl.className = `feedback-card ${isSuccess ? 'is-success' : 'is-fail'}`;
    feedbackEmojiEl.textContent = emoji;
    feedbackTitleEl.textContent = title;
    feedbackDescEl.textContent = desc;
    feedbackPopupEl.hidden = false;

    popupTimer = setTimeout(() => {
      feedbackPopupEl.hidden = true;
    }, durationMs);
  }

  function nextQuestion() {
    isTransitioning = false;
    currentFruit = FRUITS[randInt(0, FRUITS.length - 1)];

    const isAddition = Math.random() < 0.5;
    let numA;
    let numB;
    let operatorSymbol;

    if (isAddition) {
      numA = randInt(1, 10);
      numB = randInt(1, 10);
      currentAnswer = numA + numB;
      operatorSymbol = '+';
    } else {
      numA = randInt(2, 10);
      numB = randInt(1, numA - 1);
      currentAnswer = numA - numB;
      operatorSymbol = '−';
    }

    // Render visual buah
    visualEquationEl.innerHTML = '';
    visualEquationEl.appendChild(createFruitGroup(numA, currentFruit));

    const opEl = document.createElement('span');
    opEl.className = 'math-operator';
    opEl.textContent = operatorSymbol;
    visualEquationEl.appendChild(opEl);

    visualEquationEl.appendChild(createFruitGroup(numB, currentFruit));

    const eqEl = document.createElement('span');
    eqEl.className = 'math-operator';
    eqEl.textContent = '=';
    visualEquationEl.appendChild(eqEl);

    const qmEl = document.createElement('span');
    qmEl.className = 'math-question-mark';
    qmEl.textContent = '?';
    visualEquationEl.appendChild(qmEl);

    // Render persamaan angka
    numericEquationEl.textContent = `${numA} ${currentFruit.name} ${operatorSymbol} ${numB} ${currentFruit.name} = ?`;
    lionBubbleEl.textContent = `Ayo hitung ${currentFruit.name}nya!`;

    // Render 3 tombol pilihan
    const choices = generateChoices(currentAnswer);
    choicesRowEl.innerHTML = '';
    choices.forEach((value, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-3d choice-btn ${buttonThemes[idx % buttonThemes.length]} pop-in`;
      btn.textContent = value;
      btn.addEventListener('click', () => handleChoice(btn, value));
      choicesRowEl.appendChild(btn);
    });
  }

  function handleChoice(btn, chosenValue) {
    if (isTransitioning) return;

    if (chosenValue === currentAnswer) {
      isTransitioning = true;
      stars += 1;
      starScoreEl.textContent = stars;
      btn.classList.add('is-correct');
      lionMascotEl.classList.add('celebrate');
      lionBubbleEl.textContent = 'Hebat! Jawabanmu benar! 🎉';

      if (window.TamanAudio) {
        window.TamanAudio.playCorrect();
      }
      spawnConfetti();
      showPopup(true, '🎉', 'Berhasil! Benar!', 'Hebat! Kamu dapat +1 Bintang ⭐', 1100);

      setTimeout(() => {
        lionMascotEl.classList.remove('celebrate');
        nextQuestion();
      }, 1200);
    } else {
      // Getar halus + pop-up lembut tanpa pesan galak
      btn.classList.remove('is-shaking');
      void btn.offsetWidth;
      btn.classList.add('is-shaking');
      lionBubbleEl.textContent = 'Coba hitung lagi ya! 😊';

      if (window.TamanAudio) {
        window.TamanAudio.playWrong();
      }
      showPopup(false, '😊', 'Belum Tepat!', 'Coba hitung lagi pelan-pelan ya!', 950);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    feedbackPopupEl.addEventListener('click', () => {
      if (!isTransitioning) {
        feedbackPopupEl.hidden = true;
      }
    });

    guideOpenBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      guidePopupEl.hidden = false;
    });

    guideCloseBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      guidePopupEl.hidden = true;
    });

    guidePopupEl.addEventListener('click', (event) => {
      if (event.target === guidePopupEl) {
        guidePopupEl.hidden = true;
      }
    });

    nextQuestion();
  });
})();
