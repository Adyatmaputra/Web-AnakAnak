/* ==========================================================================
   Taman Pintar - Data 26 Huruf A-Z, Web Speech API & 2 Mode Kuis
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
  const QUIZ_BTN_THEMES = ['btn-blue', 'btn-orange', 'btn-purple'];

  // ---------- Elemen Umum & Mode Belajar ----------
  const modeLearnBtnEl = document.getElementById('mode-learn-btn');
  const modePicQuizBtnEl = document.getElementById('mode-pic-quiz-btn');
  const modeSpellQuizBtnEl = document.getElementById('mode-spell-quiz-btn');
  const rabbitBubbleEl = document.getElementById('rabbit-bubble');
  const abjadScorePillEl = document.getElementById('abjad-score-pill');
  const abjadScoreEl = document.getElementById('abjad-score');

  const flashcardEl = document.getElementById('flashcard');
  const bigLetterEl = document.getElementById('big-letter');
  const objectImgEl = document.getElementById('object-img');
  const wordEnEl = document.getElementById('word-en');
  const wordIdEl = document.getElementById('word-id');
  const speakerBtnEl = document.getElementById('speaker-btn');
  const prevBtnEl = document.getElementById('prev-btn');
  const nextBtnEl = document.getElementById('next-btn');
  const lettersStripEl = document.getElementById('letters-strip');
  const abjadNavEl = document.getElementById('abjad-nav');

  // ---------- Elemen Kuis 1: Pilih Gambar ----------
  const pictureQuizCardEl = document.getElementById('picture-quiz-card');
  const picTargetLetterEl = document.getElementById('pic-target-letter');
  const picTargetWordEl = document.getElementById('pic-target-word');
  const picHintEl = document.getElementById('pic-hint');
  const picChoicesEl = document.getElementById('pic-choices');
  const picSpeakerBtnEl = document.getElementById('pic-speaker-btn');
  const picFeedbackEl = document.getElementById('pic-feedback');
  const picNextBtnEl = document.getElementById('pic-next-btn');

  // ---------- Elemen Kuis 2: Tebak Kata ----------
  const spellQuizCardEl = document.getElementById('spell-quiz-card');
  const spellLetterEl = document.getElementById('spell-letter');
  const spellImgEl = document.getElementById('spell-img');
  const spellSlotsEl = document.getElementById('spell-slots');
  const spellFeedbackEl = document.getElementById('spell-feedback');
  const spellKeyboardEl = document.getElementById('spell-keyboard');
  const spellSpeakerBtnEl = document.getElementById('spell-speaker-btn');
  const hintBtnEl = document.getElementById('hint-btn');
  const spellNextBtnEl = document.getElementById('spell-next-btn');

  // ---------- Pop-up Feedback ----------
  const popupEl = document.getElementById('abjad-feedback-popup');
  const popupCardEl = document.getElementById('abjad-popup-card');
  const popupEmojiEl = document.getElementById('abjad-popup-emoji');
  const popupTitleEl = document.getElementById('abjad-popup-title');
  const popupDescEl = document.getElementById('abjad-popup-desc');

  let currentIndex = 0;
  let spellIndex = 0;
  let mode = 'learn'; // 'learn' | 'pic-quiz' | 'spell-quiz'
  let quizScore = 0;
  let picQuizTarget = ABJAD_DATA[0];
  let isPicTransitioning = false;
  let spellQuiz = { slots: [], pos: -1, done: false };
  let autoSpeakTimer = null;
  let popupTimer = null;

  /* ------------------------------------------------------------------
     Suara (Web Speech API)
     ------------------------------------------------------------------ */
  function speakText(text, btnEl, onDone) {
    if (window.TamanAudio && window.TamanAudio.isMuted()) {
      return false;
    }
    if (!('speechSynthesis' in window)) {
      return false;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1.1;

    let finished = false;
    function handleFinish() {
      if (finished) return;
      finished = true;
      if (btnEl) btnEl.classList.remove('is-speaking');
      if (typeof onDone === 'function') onDone();
    }

    if (btnEl) {
      btnEl.classList.add('is-speaking');
    }
    utterance.onend = handleFinish;
    utterance.onerror = handleFinish;

    window.speechSynthesis.speak(utterance);
    return true;
  }

  function addStar() {
    quizScore += 1;
    abjadScoreEl.textContent = quizScore;
  }

  function showPopup(isSuccess, emoji, title, desc, durationMs) {
    if (popupTimer) clearTimeout(popupTimer);
    popupCardEl.className = `abjad-popup-card ${isSuccess ? 'is-success' : 'is-fail'}`;
    popupEmojiEl.textContent = emoji;
    popupTitleEl.textContent = title;
    popupDescEl.textContent = desc;
    popupEl.hidden = false;

    popupTimer = setTimeout(() => {
      popupEl.hidden = true;
    }, durationMs);
  }

  /* ------------------------------------------------------------------
     Mode 1: Belajar (Flashcard A-Z)
     ------------------------------------------------------------------ */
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

      if (mode === 'learn') {
        clearTimeout(autoSpeakTimer);
        autoSpeakTimer = setTimeout(() => {
          speakText(`${item.letter} is for ${item.word}`, speakerBtnEl);
        }, 200);
      }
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

  /* ------------------------------------------------------------------
     Mode 2 (Kuis 1): Pilih Gambar
     ------------------------------------------------------------------ */
  function setPicFeedback(text, tone) {
    picFeedbackEl.textContent = text;
    picFeedbackEl.classList.toggle('is-good', tone === 'good');
    picFeedbackEl.classList.toggle('is-bad', tone === 'bad');
  }

  function nextPicQuizQuestion() {
    isPicTransitioning = false;
    const targetIdx = Math.floor(Math.random() * ABJAD_DATA.length);
    picQuizTarget = ABJAD_DATA[targetIdx];

    picTargetLetterEl.textContent = picQuizTarget.letter;
    picTargetWordEl.textContent = picQuizTarget.word;
    picHintEl.textContent = `(${picQuizTarget.indo})`;
    picNextBtnEl.hidden = true;
    setPicFeedback('Dengarkan katanya, lalu pilih gambar yang tepat.', '');
    rabbitBubbleEl.textContent = `Mana gambar ${picQuizTarget.word}?`;

    const chosenIndices = new Set([targetIdx]);
    while (chosenIndices.size < 3) {
      chosenIndices.add(Math.floor(Math.random() * ABJAD_DATA.length));
    }

    const options = Array.from(chosenIndices).map((idx) => ABJAD_DATA[idx]);
    for (let i = options.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }

    picChoicesEl.innerHTML = '';
    options.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-3d quiz-choice-btn ${QUIZ_BTN_THEMES[idx % QUIZ_BTN_THEMES.length]} pop-in`;
      btn.setAttribute('aria-label', `${item.word} (${item.indo})`);

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.word;
      img.className = 'quiz-choice-img';
      btn.appendChild(img);

      btn.addEventListener('click', () => handlePicQuizChoice(btn, item));
      picChoicesEl.appendChild(btn);
    });

    clearTimeout(autoSpeakTimer);
    autoSpeakTimer = setTimeout(() => {
      speakText(picQuizTarget.word, picSpeakerBtnEl);
    }, 300);
  }

  function handlePicQuizChoice(btn, selectedItem) {
    if (isPicTransitioning) return;

    if (selectedItem.letter === picQuizTarget.letter) {
      isPicTransitioning = true;
      addStar();
      btn.classList.add('is-correct');
      picNextBtnEl.hidden = false;
      setPicFeedback(`Hebat! ${picQuizTarget.word} artinya ${picQuizTarget.indo} 🎉`, 'good');
      rabbitBubbleEl.textContent = `Hebat! Ini ${picQuizTarget.word} (${picQuizTarget.indo})! 🎉`;

      if (window.TamanAudio) window.TamanAudio.playCorrect();
      showPopup(
        true,
        '🎉',
        `Berhasil! Huruf ${picQuizTarget.letter}!`,
        `${picQuizTarget.letter} is for ${picQuizTarget.word} (${picQuizTarget.indo})`,
        4500
      );

      let finished = false;
      function afterSpeech() {
        if (finished) return;
        finished = true;
        popupEl.hidden = true;
        picNextBtnEl.focus();
      }

      const spoke = speakText(
        `Great job! ${picQuizTarget.letter}, ${picQuizTarget.word}`,
        picSpeakerBtnEl,
        afterSpeech
      );
      if (!spoke) {
        setTimeout(afterSpeech, 1300);
      } else {
        setTimeout(afterSpeech, 4500);
      }
    } else {
      btn.classList.remove('is-shaking');
      void btn.offsetWidth;
      btn.classList.add('is-shaking');
      setPicFeedback('Belum tepat. Coba pilih gambar lain ya!', 'bad');
      rabbitBubbleEl.textContent = `Cari gambar ${picQuizTarget.word} (${picQuizTarget.indo}) ya! 😊`;

      if (window.TamanAudio) window.TamanAudio.playWrong();
      showPopup(false, '😊', 'Belum Tepat!', `Ayo cari gambar ${picQuizTarget.word} (${picQuizTarget.indo})!`, 950);
    }
  }

  /* ------------------------------------------------------------------
     Mode 3 (Kuis 2): Tebak Kata (lengkapi huruf yang kosong)
     ------------------------------------------------------------------ */
  function setSpellFeedback(text, tone) {
    spellFeedbackEl.textContent = text;
    spellFeedbackEl.classList.toggle('is-good', tone === 'good');
    spellFeedbackEl.classList.toggle('is-bad', tone === 'bad');
  }

  function speakSpellWord() {
    const item = ABJAD_DATA[spellIndex];
    const ok = speakText(item.word, spellSpeakerBtnEl);
    if (!ok) {
      setSpellFeedback('Suara sedang mati. Tekan tombol 🔊 di atas untuk menyalakan.', '');
    }
  }

  function nextOpenIndex(from) {
    for (let i = from; i < spellQuiz.slots.length; i += 1) {
      if (spellQuiz.slots[i].type === 'letter' && !spellQuiz.slots[i].filled) {
        return i;
      }
    }
    return -1;
  }

  function pickRandomSpellIndex() {
    let next = Math.floor(Math.random() * ABJAD_DATA.length);
    if (ABJAD_DATA.length > 1 && next === spellIndex) {
      next = (next + 1 + Math.floor(Math.random() * (ABJAD_DATA.length - 1))) % ABJAD_DATA.length;
    }
    return next;
  }

  function nextSpellQuestion() {
    spellIndex = pickRandomSpellIndex();
    buildSpellQuiz();
    spellQuizCardEl.classList.remove('pop-in');
    void spellQuizCardEl.offsetWidth;
    spellQuizCardEl.classList.add('pop-in');
    clearTimeout(autoSpeakTimer);
    autoSpeakTimer = setTimeout(speakSpellWord, 300);
  }

  function buildSpellQuiz() {
    const item = ABJAD_DATA[spellIndex];
    spellQuiz = { slots: [], pos: -1, done: false };

    Array.from(item.word).forEach((ch) => {
      if (/[A-Za-z]/.test(ch)) {
        spellQuiz.slots.push({ type: 'letter', char: ch.toUpperCase(), filled: false });
      } else if (ch === ' ') {
        spellQuiz.slots.push({ type: 'space', char: ' ' });
      } else {
        spellQuiz.slots.push({ type: 'symbol', char: ch });
      }
    });

    spellQuiz.slots[0].filled = true;
    spellQuiz.pos = nextOpenIndex(0);

    spellLetterEl.textContent = item.letter;
    spellImgEl.src = item.image;
    spellImgEl.alt = `${item.word} (${item.indo})`;
    spellQuizCardEl.classList.remove('is-done');
    hintBtnEl.hidden = false;
    spellNextBtnEl.hidden = true;

    renderSpellSlots(0);
    setSpellFeedback('Dengarkan katanya, lalu ketik huruf yang kosong.', '');
  }

  function renderSpellSlots(newIndex) {
    spellSlotsEl.innerHTML = '';
    spellQuiz.slots.forEach((slot, idx) => {
      const el = document.createElement('span');

      if (slot.type === 'space') {
        el.className = 'slot-gap';
        el.setAttribute('aria-hidden', 'true');
      } else if (slot.type === 'symbol') {
        el.className = 'slot slot-symbol';
        el.textContent = slot.char;
      } else {
        el.className = 'slot';
        el.dataset.index = String(idx);
        if (slot.filled) {
          el.textContent = slot.char;
          el.classList.add(idx === 0 ? 'is-given' : 'is-filled');
        } else {
          el.setAttribute('aria-label', 'Huruf kosong');
          if (idx === spellQuiz.pos) el.classList.add('is-current');
        }
        if (idx === newIndex && idx !== 0) el.classList.add('is-new');
      }

      spellSlotsEl.appendChild(el);
    });
  }

  function handleSpellGuess(letter, isHint) {
    if (mode !== 'spell-quiz' || spellQuiz.done || spellQuiz.pos === -1) {
      return;
    }

    const item = ABJAD_DATA[spellIndex];
    const slot = spellQuiz.slots[spellQuiz.pos];

    if (letter.toUpperCase() === slot.char) {
      slot.filled = true;
      const filledIndex = spellQuiz.pos;
      spellQuiz.pos = nextOpenIndex(filledIndex + 1);
      renderSpellSlots(filledIndex);
      if (window.TamanAudio) window.TamanAudio.playPop();

      if (spellQuiz.pos === -1) {
        finishSpellQuiz(item);
      } else if (isHint) {
        setSpellFeedback(`Bantuan: huruf berikutnya adalah ${slot.char}.`, '');
      } else {
        setSpellFeedback('Benar! Lanjut ke huruf berikutnya.', 'good');
      }
    } else {
      const slotEl = spellSlotsEl.querySelector(`[data-index="${spellQuiz.pos}"]`);
      if (slotEl) {
        slotEl.classList.remove('is-wrong');
        void slotEl.offsetWidth;
        slotEl.classList.add('is-wrong');
        setTimeout(() => slotEl.classList.remove('is-wrong'), 450);
      }
      if (window.TamanAudio) window.TamanAudio.playWrong();
      setSpellFeedback('Belum tepat. Coba huruf lain ya!', 'bad');
    }
  }

  function finishSpellQuiz(item) {
    spellQuiz.done = true;
    addStar();
    spellQuizCardEl.classList.add('is-done');
    hintBtnEl.hidden = true;
    spellNextBtnEl.hidden = false;
    spellNextBtnEl.focus();
    setSpellFeedback(`Hebat! ${item.word} artinya ${item.indo} 🎉`, 'good');
    if (window.TamanAudio) window.TamanAudio.playCorrect();
    speakText(`Great job! ${item.letter}, ${item.word}`, spellSpeakerBtnEl);
    showPopup(
      true,
      '🎉',
      `Berhasil! Huruf ${item.letter}!`,
      `${item.word} artinya ${item.indo} (+1 Bintang ⭐)`,
      1500
    );
  }

  function buildSpellKeyboard() {
    spellKeyboardEl.innerHTML = '';
    ABJAD_DATA.forEach((item) => {
      const key = document.createElement('button');
      key.type = 'button';
      key.className = 'key-btn';
      key.textContent = item.letter;
      key.setAttribute('aria-label', `Ketik huruf ${item.letter}`);
      key.addEventListener('click', () => handleSpellGuess(item.letter, false));
      spellKeyboardEl.appendChild(key);
    });
  }

  /* ------------------------------------------------------------------
     Ganti Mode (Belajar | Pilih Gambar | Tebak Kata)
     ------------------------------------------------------------------ */
  function setMode(newMode) {
    mode = newMode;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    clearTimeout(autoSpeakTimer);

    const isLearn = mode === 'learn';
    const isPicQuiz = mode === 'pic-quiz';
    const isSpellQuiz = mode === 'spell-quiz';

    modeLearnBtnEl.classList.toggle('is-active', isLearn);
    modeLearnBtnEl.setAttribute('aria-selected', String(isLearn));
    modePicQuizBtnEl.classList.toggle('is-active', isPicQuiz);
    modePicQuizBtnEl.setAttribute('aria-selected', String(isPicQuiz));
    modeSpellQuizBtnEl.classList.toggle('is-active', isSpellQuiz);
    modeSpellQuizBtnEl.setAttribute('aria-selected', String(isSpellQuiz));

    flashcardEl.hidden = !isLearn;
    pictureQuizCardEl.hidden = !isPicQuiz;
    spellQuizCardEl.hidden = !isSpellQuiz;
    abjadNavEl.hidden = !isLearn;
    abjadScorePillEl.hidden = isLearn;

    if (isLearn) {
      rabbitBubbleEl.textContent = 'Klik speaker untuk mendengar!';
      const item = ABJAD_DATA[currentIndex];
      autoSpeakTimer = setTimeout(() => {
        speakText(`${item.letter} is for ${item.word}`, speakerBtnEl);
      }, 250);
    } else if (isPicQuiz) {
      nextPicQuizQuestion();
    } else if (isSpellQuiz) {
      rabbitBubbleEl.textContent = 'Dengarkan katanya, lalu ketik huruf yang kosong!';
      nextSpellQuestion();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildLettersBar();
    buildSpellKeyboard();
    renderLetter(0, false);

    // Bunyikan suara pertama kali saat halaman Belajar Abjad dibuka
    autoSpeakTimer = setTimeout(() => {
      const item = ABJAD_DATA[currentIndex];
      speakText(`${item.letter} is for ${item.word}`, speakerBtnEl);
    }, 300);

    speakerBtnEl.addEventListener('click', () => {
      const item = ABJAD_DATA[currentIndex];
      speakText(`${item.letter} is for ${item.word}`, speakerBtnEl);
    });

    picSpeakerBtnEl.addEventListener('click', () => {
      speakText(picQuizTarget.word, picSpeakerBtnEl);
    });

    spellSpeakerBtnEl.addEventListener('click', speakSpellWord);

    prevBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLetter(currentIndex - 1, true);
    });

    nextBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLetter(currentIndex + 1, true);
    });

    modeLearnBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      if (mode !== 'learn') setMode('learn');
    });

    modePicQuizBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      if (mode !== 'pic-quiz') setMode('pic-quiz');
    });

    modeSpellQuizBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      if (mode !== 'spell-quiz') setMode('spell-quiz');
    });

    hintBtnEl.addEventListener('click', () => {
      if (spellQuiz.pos !== -1) handleSpellGuess(spellQuiz.slots[spellQuiz.pos].char, true);
    });

    spellNextBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      nextSpellQuestion();
    });

    picNextBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      nextPicQuizQuestion();
    });

    popupEl.addEventListener('click', () => {
      if (!isPicTransitioning) {
        popupEl.hidden = true;
      }
    });

    // Keyboard fisik (laptop/PC) untuk mode Tebak Kata
    document.addEventListener('keydown', (e) => {
      if (mode !== 'spell-quiz' || e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[a-zA-Z]$/.test(e.key)) {
        handleSpellGuess(e.key, false);
      }
    });
  });
})();
