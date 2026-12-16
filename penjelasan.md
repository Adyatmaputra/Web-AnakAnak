# Penjelasan Kode — Taman Pintar (Phase 1 – Phase 5)

Dokumen ini berisi penjelasan rinci per file untuk seluruh kode aplikasi yang sudah selesai pada **Phase 1 sampai Phase 5** (Home, Belajar Abjad A–Z, Matematika Seru!, dan Mewarnai Gambar).

---

## 1. HTML

### `index.html` (Root)
Halaman utama (**Home**) yang menjadi gerbang menuju 3 mini-game. Dibangun dengan HTML5 semantik, Tailwind CSS (`css/output.css`), stylesheet bersama (`css/custom.css`), dan tanpa inline CSS/JS.

- **`<head>` (Baris 3–14):**
  - Mengatur encoding `UTF-8`, viewport responsif, dan judul halaman.
  - Memuat `css/output.css` (utility class Tailwind hasil build) dan `css/custom.css` (gaya 2D Flat Cartoon).
  - Memuat 3 skrip inti dengan atribut `defer` agar dieksekusi berurutan setelah HTML selesai di-parse:
    1. `js/backdrop.js`
    2. `js/storage.js`
    3. `js/audio.js`
- **Bagian 1 — Latar Belakang Dekorasi (`<div class="garden-bg" data-garden-backdrop aria-hidden="true">`):**
  - Wadah kosong dengan atribut `data-garden-backdrop` yang otomatis diisi oleh `js/backdrop.js` dengan SVG matahari, awan, bukit, dan bunga. `aria-hidden="true"` menandakan elemen ini murni dekorasi untuk screen reader.
- **Bagian 2 — Wadah Utama (`<div class="relative z-10 w-full max-w-6xl ...">`):**
  - **`<header>`:** Berisi tombol mute/unmute (`data-sound-toggle`) di pojok kanan atas berukuran minimal `56×56px` agar mudah disentuh anak, lengkap dengan `aria-label`, `aria-pressed`, dan `title`.
  - **`<section>` Banner Hero:** Kartu `.card-3d` berisi `<h1 class="logo-title">` dengan setiap huruf diberi warna pelangi (`.letter-red`, `.letter-orange`, `.letter-yellow`, `.letter-green`, `.letter-blue`, `.letter-purple`) dan subjudul ajakan bermain.
  - **`<main>` Grid Menu (`grid-cols-1 md:grid-cols-3`):** Menampilkan 1 kolom vertikal di HP dan 3 kolom sejajar di tablet/desktop. Berisi 3 kartu tautan `<a>` dengan `data-sfx="pop"` (memicu suara pop saat diklik):
    1. **Matematika Seru!** (`href="html/matematika.html"`, `.menu-card-math`, maskot `assets/images/maskot/lion.png`).
    2. **Belajar Abjad A–Z** (`href="html/abjad.html"`, `.menu-card-abjad`, maskot `assets/images/maskot/bunny.png`).
    3. **Mewarnai Gambar** (`href="html/mewarnai.html"`, `.menu-card-color`, maskot `assets/images/maskot/elephant.png`).
    - Elemen `<span>Mainkan!</span>` di dalam kartu diberi `pointer-events-none` karena seluruh kartu `<a>` sudah menjadi tombol klik besar.
  - **`<footer>`:** Menampilkan balon sapaan (`.dino-speech-pill`) dan gambar maskot `assets/images/maskot/dino.png` dengan animasi melambai (`.dino-wave-anim`).

---

### `html/abjad.html`
Halaman mini-game **Belajar Abjad A–Z** (berada di subfolder `html/`, sehingga memanggil `../css/`, `../js/`, dan `../assets/`). Mendukung **2 bahasa (`🇮🇩 Indonesia` & `🇬🇧 English`)**, **Mode Belajar**, dan **2 Mode Kuis** melalui pop-up pemilihan game.

- **`<head>` (Baris 3–15):**
  - Memuat `../css/output.css` dan `../css/custom.css`.
  - Memuat 4 skrip dengan `defer`: `../js/backdrop.js`, `../js/storage.js`, `../js/audio.js`, dan `../js/abjad.js`.
- **Bagian 1 — Latar Belakang (`[data-garden-backdrop]`):** Diisi otomatis oleh `js/backdrop.js` (otomatis mendeteksi subfolder `html/`).
- **Bagian 2 — Header Konsisten (`<header>`):**
  - Kiri: Tombol `🏠 Home` (`href="../index.html"`, `data-sfx="pop"`).
  - Tengah: Badge judul `Belajar Abjad A–Z`.
  - Kanan: Penghitung bintang sesi kuis (`#quiz-star-badge`, tampil saat mode kuis aktif) dan tombol mute global (`[data-sound-toggle]`).
- **Bagian 3 — Bar Kontrol Mode & Bahasa:**
  - **Segmented Switch Aktivitas:** 2 tombol utama **`📖 Belajar`** (`#tab-learn-btn`) dan **`🎮 Games`** (`#tab-games-btn`).
  - **Segmented Switch Bahasa:** **`🇮🇩 Indonesia`** (`#lang-id-btn`) dan **`🇬🇧 English`** (`#lang-en-btn`).
- **Bagian 4 — Konten Utama (`<main>`):**
  1. **Tampilan A — Mode Belajar (`#learn-view`):**
     - Maskot kelinci (`../assets/images/maskot/bunny.png`) + balon ajakan (`#bunny-bubble-text`).
     - Kartu flashcard (`#learn-flashcard`, `.abjad-card-learn`) berisi kotak huruf besar (`#learn-letter-badge`, misal `Aa`), tombol speaker kuning (`#learn-speaker-btn`), gambar objek (`#learn-object-img`) dengan fallback emoji (`#learn-object-emoji`), teks utama (`#learn-word-primary`), serta padanan bahasa kedua (`#learn-word-secondary`, misal `(Apple)` / `(Apel)`).
     - Bar navigasi bawah berisi panah kiri (`#learn-prev-btn`), wadah 26 chip pelangi (`#letters-strip`), dan panah kanan (`#learn-next-btn`).
  2. **Tampilan B — Kuis 1: Pilih Gambar (`#image-quiz-view`):**
     - Header soal dengan huruf (`#img-quiz-letter`), progres 5 soal (`#img-quiz-progress-text` & `#img-quiz-progress-stars`), dan tombol speaker (`#img-quiz-speaker-btn`).
     - Pertanyaan kata (`#img-quiz-prompt-word`), pesan umpan balik (`#img-quiz-feedback`), grid 3 pilihan gambar bersih tanpa label (`#img-quiz-options`), serta tombol **`Lanjut →`** (`#img-quiz-next-btn`).
  3. **Tampilan C — Kuis 2: Tebak Kata (`#word-quiz-view`):**
     - Header soal (`#word-quiz-letter`, progres `1–5`, tombol speaker `#word-quiz-speaker-btn`).
     - Gambar soal (`#word-quiz-img`), petunjuk jumlah huruf / arti (`#word-quiz-hint-text`), deretan kotak huruf (`#word-quiz-slots`), dan umpan balik (`#word-quiz-feedback`).
     - **Keyboard Layar Adaptif:** Desktop memakai 26 huruf alfabetis A–Z (`#word-kb-desktop`, tampil di `md:` ke atas), sedangkan Mobile memakai 3 baris QWERTY + tombol hapus `⌫` (`#word-kb-mobile`, tampil di `< md`).
     - Tombol aksi **`💡 Bantuan`** (`#word-quiz-help-btn`) dan **`Lanjut →`** (`#word-quiz-next-btn`).
- **Pop-up 1 — Modal Pilih Permainan (`#game-picker-modal`):**
  - Dibuka saat menekan `🎮 Games`. Menampilkan badge bahasa aktif (`#game-picker-lang-badge`), tombol tutup `✕` (`#close-game-picker-btn`), serta 2 kartu pilihan besar (**🎯 Pilih Gambar** `#start-image-quiz-btn` dan **✏️ Tebak Kata** `#start-word-quiz-btn`).
- **Pop-up 2 — Modal Perayaan 5 Soal (`#celebration-modal`):**
  - Muncul setelah **5 soal benar**, menampilkan total bintang (`#celebration-summary`), tombol **`🔄 Main Lagi`** (`#play-again-btn`), dan **`🎮 Pilih Game Lain`** (`#choose-other-game-btn`).

---

### `html/matematika.html`
Halaman mini-game **Matematika Seru!** (berada di subfolder `html/`). Melatih penjumlahan (`+`) dan pengurangan (`−`) angka `1–10` tanpa hasil minus dengan visual 3 buah acak (Apel, Jeruk, Pisang).

- **`<head>` (Baris 3–15):** Memuat `../css/output.css`, `../css/custom.css`, serta 4 skrip `defer` (`../js/backdrop.js`, `../js/storage.js`, `../js/audio.js`, `../js/matematika.js`).
- **Header Konsisten (`<header>`):**
  - Kiri: Tombol `🏠 Home` (`href="../index.html"`, `data-sfx="pop"`).
  - Tengah: Badge judul `Matematika Seru!` bernuansa krem/oranye.
  - Kanan: Badge total bintang tersimpan di `localStorage` (`#math-total-stars`) dan tombol mute global (`[data-sound-toggle]`).
- **Area Papan Soal & Maskot (`<main>`):**
  - Maskot Singa (`../assets/images/maskot/lion.png`) + balon semangat dinamis (`#lion-bubble-text`).
  - Kartu papan soal berbingkai oranye (`#math-question-card`, `.math-question-card`) berisi indikator progres sesi 5 soal (`#math-progress-text` & `#math-progress-stars`), kotak buah kiri (`#fruit-group-left`, `#fruit-label-left`), operator (`#math-operator-sign`), kotak buah kanan (`#fruit-group-right`, `#fruit-label-right`), kotak jawaban kuning (`#math-answer-box`), pil persamaan angka (`#math-numeric-equation`), dan teks umpan balik (`#math-feedback-text`).
- **3 Tombol Jawaban Jumbo (`#math-choices-row`):** Grid 3 kolom (Oranye, Hijau, Ungu) yang diisi dinamis oleh `js/matematika.js`.
- **Modal Perayaan 5 Soal (`#math-celebration-modal`):** Muncul setiap **5 soal benar**, menampilkan maskot Singa, 5 bintang, total bintang tersimpan (`#math-celebration-summary`), tombol **`🔄 Main Lagi`** (`#math-play-again-btn`), dan **`🏠 Kembali ke Home`** (`href="../index.html"`).

---

### `html/mewarnai.html`
Halaman mini-game **Mewarnai Gambar** (berada di subfolder `html/`). Menggunakan tata letak studio 3-kolom di desktop dan vertikal rapi di mobile dengan **Kanvas 2-Layer**.

- **`<head>` (Baris 3–15):** Memuat `../css/output.css`, `../css/custom.css`, serta 4 skrip `defer` (`../js/backdrop.js`, `../js/storage.js`, `../js/audio.js`, `../js/mewarnai.js`).
- **Header Konsisten (`<header>`):**
  - Kiri: Tombol `🏠 Home` (`href="../index.html"`, `data-sfx="pop"`).
  - Tengah: Badge judul `Mewarnai Gambar` bernuansa hijau lembut.
  - Kanan: Tombol **`🗑️ Reset`** (`#reset-canvas-btn`), **`💾 Simpan PNG`** (`#save-png-btn`), dan tombol mute global (`[data-sound-toggle]`).
- **Ruang Studio 3-Kolom (`<main>`):**
  - **Panel Kiri (`#sketch-list`):** 4 pilihan sketsa line-art transparan (`cat.png`, `apple.png`, `car.png`, `dino.png` di `../assets/images/sketsa/`).
  - **Panel Tengah (`.coloring-canvas-frame`):**
    - Layer 1 (bawah): `<canvas id="draw-canvas" width="800" height="800" class="coloring-canvas">` dengan resolusi internal tetap agar aman saat layar di-resize/rotasi dan `touch-action: none`.
    - Layer 2 (atas): `<img id="sketch-overlay" class="sketch-overlay">` dengan `mix-blend-mode: multiply` dan `pointer-events: none` sehingga garis sketsa hitam-putih tidak pernah tertimpa warna kuas.
    - Teks notifikasi singkat (`#studio-status-text`) di bawah kanvas.
  - **Panel Kanan:** Tombol mode **`🖌️ Kuas`** (`#brush-tool-btn`), **`🧽 Penghapus`** (`#eraser-tool-btn`), **`↩️ Undo`** (`#undo-tool-btn`, 1 langkah), 3 pilihan ukuran kuas (`#brush-size-list`: `12`, `24`, `42`), serta maskot Gajah (`../assets/images/maskot/elephant.png`).
- **Palet Warna Bawah (`#color-palette`):** 8 tombol warna bulat besar (`.swatch-red`, `.swatch-orange`, `.swatch-yellow`, `.swatch-green`, `.swatch-blue`, `.swatch-purple`, `.swatch-pink`, `.swatch-brown`) tanpa inline style.

---

## 2. JavaScript

### `js/storage.js`
Wrapper aman untuk `localStorage` yang dibungkus dalam **IIFE** `(function () { ... })()` dan mengekspos API global `window.TamanStorage`. Semua operasi `localStorage` dibungkus `try/catch` agar aplikasi tidak error jika browser memblokir penyimpanan (misal mode privat).

- **Konstanta Kunci:**
  - `STORAGE_KEY_MUTED = 'tamanPintar_muted'`
  - `STORAGE_KEY_STARS = 'tamanPintar_stars'`
  - `STORAGE_KEY_LANG = 'tamanPintar_lang'`
  - `SUPPORTED_LANGS = ['id', 'en']`
- **Fungsi-fungsi:**
  - `getMuted()` / `setMuted(isMuted)`: Membaca & menyimpan status mute (`'true'`/`'false'`).
  - `getStars()` / `setStars(count)` / `addStars(amount)`: Membaca, menormalkan (minimal `0`), dan menambah total bintang Matematika.
  - `getLang()` / `setLang(lang)`: Membaca & menyimpan preferensi bahasa Abjad (`'id'` atau `'en'`, default `'id'`).

---

### `js/audio.js`
Pengelola efek suara sintetis berbasis **Web Audio API** dan sinkronisasi tombol mute global, dibungkus IIFE dan diekspor ke `window.TamanAudio`.

- **State Internal:** `FALLBACK_MUTE_KEY = 'tamanPintar_muted'` dan `audioContext = null` (diinisialisasi *lazy* saat interaksi pengguna).
- **Fungsi-fungsi:**
  - `getAudioContext()`: Menginisialisasi `AudioContext` dan memanggil `resume()` bila berstatus `'suspended'`.
  - `isMuted()` / `setMuted(muted)`: Mengecek dan memperbarui status mute, sekaligus memanggil `window.speechSynthesis.cancel()` saat suara dimatikan.
  - `playTone(frequency, duration, waveType, startOffset, volume)`: Pembentuk nada inti menggunakan `OscillatorNode` + `GainNode` dengan *fade-in* dan *fade-out* eksponensial.
  - `playPop()`, `playCorrect()`, `playWrong()`, `playSparkle()`: Efek suara tombol pop, nada naik ceria (`C5-E5-G5-C6`), nada salah lembut (`260 Hz` → `210 Hz`), dan chime kilau.
  - `updateSoundButtons()`, `toggleMute()`, `initAudioControls()`: Menyinkronkan tombol `[data-sound-toggle]` dan elemen klik `[data-sfx="pop"]` saat `DOMContentLoaded`.

---

### `js/backdrop.js`
Komponen reusable untuk merender dekorasi latar taman di seluruh halaman, dibungkus IIFE.

- **Deteksi Path Otomatis:**
  - Mengecek `window.location.pathname.includes('/html/')`: jika halaman berada di subfolder `html/` (seperti `html/abjad.html`), `DECOR_BASE_PATH` memakai `'../assets/images/dekorasi'`; jika di root (`index.html`), memakai `'assets/images/dekorasi'`.
- **Fungsi-fungsi:**
  - `createDecorImage(fileName, className)`: Membuat elemen `<img>` dekoratif (`alt = ''`, `decoding = 'async'`).
  - `mountGardenBackdrop()`: Mengisi `[data-garden-backdrop]` menggunakan `DocumentFragment` berisi `sun.svg`, 2 `cloud.svg`, serta `.garden-hills` (`hills.svg` + 2 `flower.svg`).

---

### `js/abjad.js`
Seluruh logika interaktif **Belajar Abjad A–Z**, dibungkus IIFE dengan pemisahan state, helper, per-fitur, dan event binding:

- **Konstanta & Data:**
  - `MAX_QUIZ_QUESTIONS = 5`: Batas maksimal 5 soal per sesi kuis (selaras dengan Matematika).
  - `ID_IMG_BASE` (`../assets/images/abjad/indonesia`) dan `EN_IMG_BASE` (`../assets/images/abjad/english`).
  - `ABJAD_DATA`: Objek dengan 2 array (`id` dan `en`), masing-masing berisi **26 entri A–Z** (`letter`, `word`, `hint` padanan bahasa, `image`, `emoji` fallback).
  - `MOBILE_QWERTY_ROWS`: Susunan tombol QWERTY + `'BACKSPACE'` untuk keyboard mobile.
- **State Aplikasi:**
  - `activeLang` (`'id'`/`'en'`), `activeView` (`'learn'`/`'image-quiz'`/`'word-quiz'`), `currentLearnIndex` (`0..25`), `sessionStars`, `sessionCorrectCount`, `isQuizLocked` (anti-spam klik), `isQuestionAnswered` (pengaman tombol `Lanjut →`), `usedQuizIndices` (mencegah soal berulang dalam 1 sesi), `activeQuizItem`, `activeWordTarget`, `activeWordTypedCount`, dan `pendingTransitionTimer`.
- **Kelompok Fungsi:**
  1. **Helper Umum:**
     - `getActiveList()`: Mengambil array 26 huruf sesuai `activeLang`.
     - `applyItemImage(imgEl, emojiEl, item)`: Memasang gambar PNG dengan fallback otomatis ke `emoji` bila file gambar belum tersedia.
     - `shuffleArray(items)`: Mengacak array dengan algoritma Fisher-Yates.
     - `triggerAnimation(element, className)` & `spawnConfetti()`: Memicu animasi `pop-in` / `is-shaking` dan membuat 18 keping konfeti sementara.
     - `pickSpeechVoice(langCode)`, `speakText(text, options)`, `buildFlashcardPhrase(item)`, `getPraisePhrase()`, `clearPendingSpeechAndTimers()`: Menjalankan **Web Speech API** (`id-ID` atau `en-US`) dengan fallback timeout pengaman agar alur kuis tidak macet bila event `onend` tidak terpanggil atau `speechSynthesis` tidak tersedia.
  2. **Navigasi Mode, Bahasa, & Pop-up:**
     - `updateModeChrome()` & `updateLanguageUI()`: Mengatur tampilan aktif tab `Belajar`/`Games`, badge bintang, switch `ID`/`EN`, serta deskripsi & gambar pratinjau di pop-up Games.
     - `setLanguage(nextLang)`: Menyimpan bahasa ke `TamanStorage.setLang()`, memperbarui UI, lalu me-render ulang flashcard (bila di Mode Belajar) atau me-refresh sesi kuis aktif (bila di Kuis 1 / Kuis 2).
     - `openGamePickerModal()`, `closeGamePickerModal()`, `switchToLearnMode()`.
  3. **Mode Belajar:**
     - `buildLettersBar()`: Membuat 26 tombol chip pelangi A–Z.
     - `renderLearnLetter(index, shouldPop, shouldSpeak)`: Menampilkan huruf, gambar, frasa utama + padanan `hint`, menandai chip aktif, dan membacakan suaranya.
  4. **Manajemen Sesi Kuis (5 Soal):**
     - `pickRandomQuizItem()`, `renderQuizProgress()`, `startQuizSession(mode)`, `showCelebrationModal()`.
  5. **Kuis 1 — Pilih Gambar:**
     - `loadNextImageQuizQuestion()`: Mengambil 1 soal target + 2 pengecoh acak, merender 3 kartu gambar bersih tanpa teks.
     - `handleImageOptionClick(clickedBtn, chosenItem)`: Mengunci pilihan saat benar (`isQuizLocked = true`, `isQuestionAnswered = true`), menambah skor, membacakan pujian, lalu lanjut soal berikutnya atau membuka modal 5 soal; menggetarkan kartu (`is-shaking`) bila salah.
  6. **Kuis 2 — Tebak Kata:**
     - `extractLettersOnly(rawWord)`: Menormalisasi kata target menjadi huruf kapital `A-Z` tanpa spasi/tanda hubung.
     - `buildAdaptiveKeyboards()`: Membangun keyboard alfabetis Desktop (26 tombol) dan QWERTY Mobile (`+ ⌫`).
     - `renderWordSlots()`, `loadNextWordQuizQuestion()`, `handleWordKeyInput(letter)`, `handleWordBackspace()`, `handleWordHelp()`, `completeCurrentWordQuestion()`.
     - `handlePhysicalKeyboard(event)`: Mendukung input keyboard fisik `A–Z` & `Backspace` (di Kuis 2), `ArrowLeft`/`ArrowRight` (di Mode Belajar), dan `Escape` (tutup pop-up).
  7. **Inisialisasi:**
     - `cacheDomElements()`, `bindEvents()` (termasuk penjagaan `!isQuestionAnswered` pada tombol `Lanjut →` di Kuis 1 & 2 agar soal tidak bisa dilewati sebelum dijawab benar), dan `initAbjadPage()` pada `DOMContentLoaded`.

---

### `js/matematika.js`
Seluruh logika interaktif **Matematika Seru!**, dibungkus IIFE dengan pemisahan ketat antara fungsi logika murni dan manipulasi DOM:

- **Konstanta & Aset:** `MAX_SESSION_QUESTIONS = 5`, `MIN_NUMBER = 1`, `MAX_NUMBER = 10`, `CHOICE_BTN_CLASSES` (`btn-orange`, `btn-green`, `btn-purple`), dan `FRUIT_ITEMS` (3 buah acak: `apple.png`, `orange.png`, `banana.png` di `../assets/images/objek-math/`).
- **Kelompok Fungsi:**
  1. **Logika Murni:**
     - `randomInt(min, max)` & `shuffleArray(items)` (Fisher-Yates).
     - `generateUniqueChoices(correctAnswer)`: Menjamin **3 pilihan angka unik** (`Set` berukuran 3) dan seluruhnya bernilai `>= 0`.
     - `generateMathQuestion()`: Mengacak operator `+` / `-` dari awal dengan angka `1–10`, menjamin `num1 >= num2` pada pengurangan agar hasil tidak pernah minus, dan menghindari pengulangan soal identik berturut-turut.
  2. **Helper Visual & Skor:** `triggerAnimation()`, `spawnConfetti()`, `syncTotalStarsUI()` (membaca `TamanStorage.getStars()`), dan `renderSessionProgress()` (`Soal 1–5 dari 5`).
  3. **Render DOM:** `renderFruitGroup()` (otomatis memperkecil ukuran ikon buah bila jumlah > 6 agar selalu muat rapi), `renderQuestion()`, dan `loadNextQuestion()`.
  4. **Interaksi & Anti-Spam:** `setChoicesDisabled()`, `handleChoiceClick()` (mengunci seluruh tombol segera via `isAnswerLocked = true`, menambah `+1` bintang ke `TamanStorage.addStars(1)`, memicu konfeti + `playCorrect()`, lalu lanjut otomatis atau membuka modal 5 soal; getar halus `is-shaking` + `playWrong()` bila salah), `showCelebrationModal()`, dan `restartSession()`.
  5. **Inisialisasi:** `cacheDomElements()` dan `initMathPage()` pada `DOMContentLoaded`.

---

### `js/mewarnai.js`
Seluruh logika interaktif **Studio Mewarnai Gambar 2-Layer**, dibungkus IIFE:

- **Konstanta & State:** `CANVAS_SIZE = 800`, `BACKGROUND_COLOR = '#FFFFFF'`, `activeTool` (`'brush'`/`'eraser'`), `activeColor`, `activeBrushSize`, `activeSketchName`, `isDrawing`, `activePointerId` (mencegah konflik multi-sentuh), `lastPoint`, dan `undoSnapshot` (`ImageData` untuk Undo 1 langkah).
- **Kelompok Fungsi:**
  1. **Helper Kanvas & Koordinat:**
     - `fillCanvasWhite()`: Mengisi kanvas lapisan bawah dengan putih bersih.
     - `saveUndoSnapshot()` & `syncUndoButton()`: Menyimpan `ctx.getImageData()` sebelum setiap goresan baru atau Reset untuk Undo 1 langkah.
     - `getCanvasCoordinates(event)`: Memetakan posisi pointer ke resolusi `800×800` memakai rasio `canvas.width / rect.width` dan `canvas.height / rect.height` sehingga tetap presisi walau layar diubah ukurannya atau diputar.
     - `getStrokeStyle()`: Mengembalikan warna/lebar kuas atau penghapus putih.
  2. **Pointer Events (`mouse`, `touch`, `stylus`):**
     - `handlePointerDown()`: Menyimpan snapshot Undo, menangkap pointer (`setPointerCapture`), dan menggambar titik awal (agar ketukan tunggal tetap mewarnai).
     - `handlePointerMove()`: Melanjutkan garis mulus (`lineCap = 'round'`, `lineJoin = 'round'`).
     - `handlePointerUp()`: Mengakhiri goresan dan melepaskan pointer capture.
  3. **Kontrol Studio:** `setActiveTool()`, `selectColorSwatch()` (otomatis kembali ke Kuas saat memilih warna), `selectBrushSize()`, `selectSketch()`, `handleUndo()` (memulihkan `ctx.putImageData()`), dan `handleResetCanvas()`.
  4. **Ekspor PNG (`handleSavePng()`):** Menggabungkan latar putih, kanvas warna, dan overlay sketsa (`globalCompositeOperation = 'multiply'`, rasio `contain`) ke kanvas offscreen `800×800`, lalu mengunduhnya sebagai `taman-pintar-<nama>.png` lengkap dengan fallback aman bila mode `file:///` membatasi kanvas.
  5. **Inisialisasi:** `cacheDomElements()`, `bindEvents()`, dan `initColoringStudio()` pada `DOMContentLoaded`.

---

## 3. CSS

### `css/input.css`
File sumber (entry point) untuk Tailwind CSS v4. Berisi `@import "tailwindcss";` yang dibaca oleh Tailwind CLI untuk menghasilkan file CSS statis.

### `css/output.css`
Hasil build/compile statis dari `css/input.css` (diminifikasi oleh `@tailwindcss/cli`). Berisi seluruh utility class Tailwind yang terdeteksi dipakai di HTML/JS proyek (seperti `grid-cols-1`, `md:grid-cols-3`, `grid-cols-13`, `border-3`, `border-5`, `min-w-[56px]`, dll.) sehingga aplikasi dapat berjalan tanpa CDN.

### `css/custom.css`
Stylesheet kustom bersama bertema **2D Flat Cartoon** untuk seluruh halaman:

1. **Google Fonts & Token Desain (`:root`):** Mengimpor `Fredoka` & `Nunito`, serta mendefinisikan variabel CSS outline (`--border-dark: #222222`), bayangan 3D solid, dan palet warna.
2. **Gaya Dasar & Latar Taman (`.garden-body`, `.garden-bg`, `.garden-sun`, `.garden-cloud-*`, `.garden-hills`, `.garden-flower-*`):** Mengatur gradasi langit biru mulus (`100dvh`), posisi elemen dekorasi SVG, dan animasi matahari/awan.
3. **Komponen Tombol & Kartu 3D (`.btn-3d`, `.btn-yellow/orange/blue/green/red/purple/pink`, `.card-3d`):** Border hitam `4px`, bayangan solid, efek `:hover`, efek tertekan `:active`, `:disabled`, dan `:focus-visible`.
4. **Komponen Halaman Utama (`.logo-title`, `.letter-*`, `.menu-card`, `.menu-card-math/abjad/color`, `.menu-card-mascot-ring`, `.dino-speech-pill`, `.dino-wave-anim`):** Tipografi pelangi, kartu menu Home, dan animasi Dino.
5. **Helper Kanvas Mewarnai 2-Layer (`.canvas-wrapper`, `.coloring-canvas`, `.sketch-overlay`):** `touch-action: none` dan `mix-blend-mode: multiply` untuk Phase 5.
6. **Helper Modal & Konfeti (`.modal-backdrop`, `.confetti-piece`):** Lapisan backdrop blur dan potongan konfeti.
7. **Animasi `@keyframes` Bersama:** `sunFloat`, `cloudDrift`, `dinoWave`, `bounceGentle`, `popIn`, `shake`, `confettiFall`, beserta `.is-shaking`, `.pop-in`, `.bounce-gentle`.
8. **Komponen Halaman Belajar Abjad A–Z:** `.segmented-pill`, `.segmented-btn` (`.is-active-blue/purple/pink`), `.abjad-card-learn`, `.abjad-card-image-quiz`, `.abjad-card-word-quiz`, `.letter-badge-box`, `.letter-chip`, `.quiz-image-option`, `.word-letter-slot`, `.kb-key`, `.game-picker-card-purple/pink`, dan `.speaker-speaking`.
9. **Komponen Halaman Matematika Seru!:** `.math-question-card`, `.math-fruit-box`, `.math-answer-box` (`.is-solved`), `.math-equation-pill`, dan `.math-choice-correct`.
10. **Komponen Studio Mewarnai Gambar:** `.coloring-canvas-frame`, `.sketch-choice-btn`, `.brush-size-btn`, `.color-swatch-btn`, serta 8 class warna `.swatch-red` hingga `.swatch-brown`.

---

## 4. Package & Konfigurasi

### `package.json` & `package-lock.json`
File konfigurasi Node.js / npm untuk mengelola tool build CSS di lingkungan pengembangan (tidak dipakai langsung di browser saat runtime):

- **`devDependencies`:** `tailwindcss` (`^4.3.5`) dan `@tailwindcss/cli` (`^4.3.5`).
- **`scripts`:**
  - `npm run dev:css`: Menjalankan Tailwind CLI dalam mode `--watch`.
  - `npm run build:css`: Menjalankan Tailwind CLI dengan flag `--minify` untuk menghasilkan `css/output.css`.
- **`package-lock.json`:** Mengunci versi persis seluruh dependensi npm agar konsisten di semua perangkat tim.
