/* ==========================================================================
   Taman Pintar - Data 26 Huruf A-Z & Web Speech API
   ========================================================================== */
(function () {
  // Ganti path 'image' di bawah jika sudah menggunakan file gambar PNG/JPG asli
  const ABJAD_DATA = [
    { letter: 'A', word: 'Apple', indo: 'Apel', image: 'assets/images/abjad/a-apple.svg' },
    { letter: 'B', word: 'Ball', indo: 'Bola', image: 'assets/images/abjad/b-ball.svg' },
    { letter: 'C', word: 'Cat', indo: 'Kucing', image: 'assets/images/abjad/c-cat.svg' },
    { letter: 'D', word: 'Duck', indo: 'Bebek', image: 'assets/images/abjad/d-duck.svg' },
    { letter: 'E', word: 'Elephant', indo: 'Gajah', image: 'assets/images/abjad/e-elephant.svg' },
    { letter: 'F', word: 'Fish', indo: 'Ikan', image: 'assets/images/abjad/f-fish.svg' },
    { letter: 'G', word: 'Grapes', indo: 'Anggur', image: 'assets/images/abjad/g-grapes.svg' },
    { letter: 'H', word: 'House', indo: 'Rumah', image: 'assets/images/abjad/h-house.svg' },
    { letter: 'I', word: 'Ice Cream', indo: 'Es Krim', image: 'assets/images/abjad/i-ice-cream.svg' },
    { letter: 'J', word: 'Juice', indo: 'Jus', image: 'assets/images/abjad/j-juice.svg' },
    { letter: 'K', word: 'Kite', indo: 'Layang-layang', image: 'assets/images/abjad/k-kite.svg' },
    { letter: 'L', word: 'Lion', indo: 'Singa', image: 'assets/images/abjad/l-lion.svg' },
    { letter: 'M', word: 'Moon', indo: 'Bulan', image: 'assets/images/abjad/m-moon.svg' },
    { letter: 'N', word: 'Nest', indo: 'Sarang', image: 'assets/images/abjad/n-nest.svg' },
    { letter: 'O', word: 'Orange', indo: 'Jeruk', image: 'assets/images/abjad/o-orange.svg' },
    { letter: 'P', word: 'Penguin', indo: 'Pinguin', image: 'assets/images/abjad/p-penguin.svg' },
    { letter: 'Q', word: 'Queen', indo: 'Ratu', image: 'assets/images/abjad/q-queen.svg' },
    { letter: 'R', word: 'Rainbow', indo: 'Pelangi', image: 'assets/images/abjad/r-rainbow.svg' },
    { letter: 'S', word: 'Sun', indo: 'Matahari', image: 'assets/images/abjad/s-sun.svg' },
    { letter: 'T', word: 'Tree', indo: 'Pohon', image: 'assets/images/abjad/t-tree.svg' },
    { letter: 'U', word: 'Umbrella', indo: 'Payung', image: 'assets/images/abjad/u-umbrella.svg' },
    { letter: 'V', word: 'Violin', indo: 'Biola', image: 'assets/images/abjad/v-violin.svg' },
    { letter: 'W', word: 'Whale', indo: 'Paus', image: 'assets/images/abjad/w-whale.svg' },
    { letter: 'X', word: 'Xylophone', indo: 'Xilofon', image: 'assets/images/abjad/x-xylophone.svg' },
    { letter: 'Y', word: 'Yo-yo', indo: 'Yoyo', image: 'assets/images/abjad/y-yo-yo.svg' },
    { letter: 'Z', word: 'Zebra', indo: 'Zebra', image: 'assets/images/abjad/z-zebra.svg' },
  ];

  const CHIP_COLORS = [
    '#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff',
  ];

  const bigLetterEl = document.getElementById('big-letter');
  const objectImgEl = document.getElementById('object-img');
  const wordEnEl = document.getElementById('word-en');
  const wordIdEl = document.getElementById('word-id');
  const flashcardEl = document.getElementById('flashcard');
  const speakerBtnEl = document.getElementById('speaker-btn');
  const prevBtnEl = document.getElementById('prev-btn');
  const nextBtnEl = document.getElementById('next-btn');
  const lettersStripEl = document.getElementById('letters-strip');

  let currentIndex = 0;

  function speakCurrentLetter() {
    if (window.TamanAudio && window.TamanAudio.isMuted()) {
      return;
    }
    if (!('speechSynthesis' in window)) {
      return;
    }

    const item = ABJAD_DATA[currentIndex];
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(`${item.letter} is for ${item.word}`);
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1.1;

    speakerBtnEl.classList.add('is-speaking');
    utterance.onend = () => speakerBtnEl.classList.remove('is-speaking');
    utterance.onerror = () => speakerBtnEl.classList.remove('is-speaking');

    window.speechSynthesis.speak(utterance);
  }

  function renderLetter(index, shouldPop) {
    currentIndex = (index + ABJAD_DATA.length) % ABJAD_DATA.length;
    const item = ABJAD_DATA[currentIndex];

    bigLetterEl.textContent = item.letter;
    objectImgEl.src = item.image;
    objectImgEl.alt = `${item.word} (${item.indo})`;
    wordEnEl.textContent = `${item.letter} is for ${item.word}`;
    wordIdEl.textContent = `(${item.indo})`;

    if (shouldPop) {
      flashcardEl.classList.remove('pop-in');
      void flashcardEl.offsetWidth;
      flashcardEl.classList.add('pop-in');
    }

    const chips = lettersStripEl.querySelectorAll('.letter-chip');
    chips.forEach((chip, idx) => {
      chip.classList.toggle('is-active', idx === currentIndex);
    });
  }

  function buildLettersBar() {
    lettersStripEl.innerHTML = '';
    ABJAD_DATA.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-chip';
      btn.style.background = CHIP_COLORS[idx % CHIP_COLORS.length];
      btn.textContent = item.letter;
      btn.setAttribute('aria-label', `Huruf ${item.letter}`);
      btn.addEventListener('click', () => {
        if (window.TamanAudio) window.TamanAudio.playPop();
        renderLetter(idx, true);
      });
      lettersStripEl.appendChild(btn);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildLettersBar();
    renderLetter(0, false);

    speakerBtnEl.addEventListener('click', speakCurrentLetter);

    prevBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLetter(currentIndex - 1, true);
    });

    nextBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLetter(currentIndex + 1, true);
    });
  });
})();
