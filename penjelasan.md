# Panduan Belajar & Penjelasan Lengkap Kode — Taman Pintar

Dokumen ini disusun sebagai **panduan belajar menyeluruh** untuk memahami cara kerja seluruh proyek **Taman Pintar** — mulai dari arsitektur folder, struktur HTML, gaya CSS Native modular, hingga logika JavaScript dan Browser API di setiap file.

---

## Daftar Isi
1. [Gambaran Besar & Arsitektur Proyek](#1-gambaran-besar--arsitektur-proyek)
2. [Penjelasan HTML (4 Halaman)](#2-penjelasan-html-4-halaman)
3. [Penjelasan CSS Native Modular (5 File)](#3-penjelasan-css-native-modular-5-file)
4. [Penjelasan JavaScript (6 File)](#4-penjelasan-javascript-6-file)
5. [Ringkasan Konsep Web Sisi Klien (Bahan Belajar & Presentasi)](#5-ringkasan-konsep-web-sisi-klien-bahan-belajar--presentasi)

---

## 1. Gambaran Besar & Arsitektur Proyek

**Taman Pintar** dibangun dengan konsep **Zero-Build Multi-Page Application** memakai murni **HTML5 + CSS Native Modular + Vanilla JavaScript (ES6+)** tanpa framework (tanpa React/Vue/Tailwind/jQuery) dan tanpa proses build (`npm run build`).

### Prinsip Utama yang Diterapkan
1. **Strict Separation of Concerns (Pemisahan Tanggung Jawab):**
   - **HTML** hanya berisi struktur konten & semantik (tanpa `<style>`, tanpa `style="..."`, tanpa `onclick="..."`).
   - **CSS** mengatur seluruh tampilan, tata letak responsif, dan animasi.
   - **JavaScript** mengatur interaksi, logika game, suara, dan penyimpanan data.
2. **DRY (Don't Repeat Yourself):**
   - Kode yang dipakai di semua halaman dipisahkan ke file global:
     - `css/global.css` → gaya bersama (font, warna, tombol 3D, header, modal, animasi).
     - `js/backdrop.js` → merender latar taman (matahari, awan, bukit, bunga) otomatis di semua halaman.
     - `js/storage.js` → mengelola penyimpanan `localStorage` terpadu lintas halaman.
     - `js/audio.js` → menghasilkan efek suara & mengelola tombol mute global.
3. **Struktur Path Relatif (`index.html` di Root vs `html/*.html` di Subfolder):**
   - `index.html` berada di folder utama (*root*), sehingga memanggil file dengan jalur langsung: `css/global.css`, `js/audio.js`, `assets/images/...`.
   - 3 halaman game berada di dalam folder `html/` (`html/abjad.html`, `html/matematika.html`, `html/mewarnai.html`), sehingga harus naik 1 tingkat folder dulu memakai `../`: `../css/global.css`, `../js/audio.js`, `../index.html`.
4. **Kenapa Memakai `<script defer>`?**
   - Atribut `defer` membuat browser mengunduh file JS secara paralel sambil tetap membaca HTML, lalu **menjalankan JS secara berurutan tepat setelah HTML selesai di-parse** (sebelum event `DOMContentLoaded`).
   - Urutan skrip penting karena `audio.js` dan script game membutuhkan `window.TamanStorage` yang dibuat lebih dulu oleh `storage.js`.
5. **Kenapa Semua File JS Dibungkus `(function () { ... })();` (IIFE)?**
   - **IIFE (*Immediately Invoked Function Expression*)** menciptakan *scope* lokal tertutup agar variabel internal (seperti `dom`, `ctx`, `activeLang`) tidak mencemari ruang global `window` dan tidak saling bentrok antar file.
   - Hanya API yang memang ingin dibagikan ke file lain yang diekspor secara eksplisit: `window.TamanStorage` dan `window.TamanAudio`.

### Alur Hubungan Antar File
```text
index.html (Home) ─────────┐
html/abjad.html ───────────┼──▶ css/global.css + css/<halaman>.css
html/matematika.html ──────┤
html/mewarnai.html ────────┘
       │
       ├──▶ js/backdrop.js  (isi dekorasi SVG ke [data-garden-backdrop])
       ├──▶ js/storage.js   (ekspor window.TamanStorage & sinkron [data-total-stars])
       ├──▶ js/audio.js     (ekspor window.TamanAudio & ikat [data-sound-toggle], [data-sfx])
       └──▶ js/<game>.js    (logika khusus halaman game)
```

---

## 2. Penjelasan HTML (4 Halaman)

Di proyek ini, HTML dan JavaScript saling terhubung lewat **2 mekanisme**:
- **`id="..."`** → dipakai untuk elemen spesifik di 1 halaman (diambil dengan `document.getElementById`).
- **`data-*` attribute** → dipakai untuk fitur global/reusable atau menyimpan data kecil pada tombol (misal `data-sound-toggle`, `data-total-stars`, `data-sfx="pop"`, `data-math-level="add"`, `data-color="#FF3B30"`).

### A. `index.html` (Halaman Utama / Home)
- **CSS & JS yang dimuat:** `css/global.css`, `css/index.css` + `js/backdrop.js`, `js/storage.js`, `js/audio.js`.
- **Struktur Bagian:**
  1. **Dekorasi Latar (`<div class="garden-bg" data-garden-backdrop aria-hidden="true">`)** — Kosong di HTML, lalu otomatis diisi SVG matahari, awan, bukit, dan bunga oleh `js/backdrop.js`. Atribut `aria-hidden="true"` memberi tahu *screen reader* bahwa ini hanya hiasan.
  2. **Topbar (`<header class="home-topbar">`)**:
     - Badge total bintang terpadu (`#home-total-stars` dengan `data-total-stars` & `aria-live="polite"`), angkanya otomatis diisi oleh `js/storage.js`.
     - Tombol Mute/Unmute global (`data-sound-toggle`), dikontrol oleh `js/audio.js`.
  3. **Hero Banner (`<section class="hero-section">`)** — Logo `TAMAN PINTAR` dipecah per huruf dalam `<span>` berwarna (`.letter-red` s/d `.letter-purple`) agar tampil pelangi, sementara `aria-label="Taman Pintar"` pada `<h1>` menjaga agar *screen reader* membacanya sebagai kalimat utuh.
  4. **Grid 3 Kartu Menu (`<main class="menu-grid">`)** — 3 elemen `<a>` semantik (`html/matematika.html`, `html/abjad.html`, `html/mewarnai.html`) dengan `data-sfx="pop"` agar berbunyi *pop* saat diklik. Di dalamnya ada maskot PNG (`lion.png`, `bunny.png`, `elephant.png`) dan CTA palsu `<span class="btn-3d ...">Mainkan!</span>` (bukan `<button>` di dalam `<a>` karena HTML melarang tombol bersarang di dalam link).
  5. **Footer Dino (`<footer class="home-footer">`)** — Balon sapaan `.dino-speech-pill` dan gambar `dino.png` beranimasi `.dino-wave-anim`.

### B. `html/abjad.html` (Mini-Game Belajar Abjad A–Z)
- **CSS & JS yang dimuat:** `../css/global.css`, `../css/abjad.css` + `backdrop.js`, `storage.js`, `audio.js`, `abjad.js`.
- **Struktur Bagian:**
  1. **Header Konsisten (`.game-header`)** — Kiri: tombol `🏠 Home` (`../index.html`), Tengah: judul `.header-title-abjad`, Kanan: badge bintang terpadu (`#quiz-star-count`, `data-total-stars`) & tombol mute.
  2. **Bar Kontrol (`.abjad-controls`)** — 2 grup *segmented toggle*:
     - Mode aktivitas (`role="tablist"`): `#tab-learn-btn` (`📖 Belajar`) & `#tab-games-btn` (`🎮 Games`).
     - Bahasa (`role="group"`): `#lang-id-btn` (`data-lang="id"`) & `#lang-en-btn` (`data-lang="en"`).
  3. **3 Tampilan Utama dalam `<main class="abjad-main">` (bergantian tampil/sembunyi via class `.hidden`):**
     - **Tampilan A (`#learn-view`) — Mode Belajar:** Maskot Kelinci + Flashcard (`#learn-letter-badge`, `#learn-speaker-btn`, `#learn-object-img`, fallback `#learn-object-emoji`, `#learn-word-primary`, `#learn-word-secondary`) + bar navigasi bawah (`#learn-prev-btn`, `#letters-strip` yang diisi 26 tombol oleh JS, `#learn-next-btn`).
     - **Tampilan B (`#image-quiz-view`) — Kuis 1 Pilih Gambar:** Progres `1–5` (`#img-quiz-progress-text`, `#img-quiz-progress-stars`), kotak kata (`#img-quiz-prompt-word`), wadah 3 tombol gambar (`#img-quiz-options`), feedback (`#img-quiz-feedback`), dan tombol `#img-quiz-next-btn`.
     - **Tampilan C (`#word-quiz-view`) — Kuis 2 Tebak Kata:** Gambar acak (`#word-quiz-img`), petunjuk (`#word-quiz-hint-text`), wadah kotak huruf (`#word-quiz-slots`), 2 wadah keyboard layar (`#word-kb-desktop` & `#word-kb-mobile`), serta tombol `#word-quiz-help-btn` (`💡 Bantuan`) dan `#word-quiz-next-btn`.
  4. **2 Pop-up Modal (`role="dialog" aria-modal="true"`):**
     - `#game-picker-modal`: Dibuka oleh tombol `🎮 Games`, berisi tombol tutup `#close-game-picker-btn` (`✕`) serta 2 kartu pilihan (`#start-image-quiz-btn` & `#start-word-quiz-btn`).
     - `#celebration-modal`: Muncul setiap 5 soal kuis benar, berisi tombol `#play-again-btn` dan `#choose-other-game-btn`.

### C. `html/matematika.html` (Mini-Game Matematika Seru!)
- **CSS & JS yang dimuat:** `../css/global.css`, `../css/matematika.css` + `backdrop.js`, `storage.js`, `audio.js`, `matematika.js`.
- **Struktur Bagian:**
  1. **Header Konsisten (`.game-header`)** — Tombol Home, judul `.header-title-math`, badge bintang terpadu (`#math-total-stars`, `data-total-stars`), dan tombol mute.
  2. **Bar Pilih Level (`<nav class="math-level-bar">`)** — 4 tombol dengan atribut `data-math-level`: `count` (`L1: Hitung`), `add` (`L2: Tambah`), `sub` (`L3: Kurang`), dan `mix` (`L4: Campur`).
  3. **Baris Papan Soal (`.math-board-row`)**:
     - Kiri: Maskot Singa + balon semangat dinamis (`#lion-bubble-text`).
     - Kanan (`#math-question-card`): Progres `Soal 1 dari 5`, baris persamaan visual (`#fruit-box-left`, `#math-operator-sign`, `#fruit-box-right`, `#math-answer-box` berisi `?`), pil persamaan angka (`#math-numeric-equation`) + tombol speaker narator (`#math-speaker-btn`), dan teks umpan balik (`#math-feedback-text`).
  4. **3 Tombol Jawaban Jumbo (`#math-choices-row`)** — Wadah kosong yang diisi 3 tombol warna-warni unik oleh `js/matematika.js`.
  5. **Modal Perayaan 5 Soal (`#math-celebration-modal`)** — Berisi tombol `#math-next-level-btn` (otomatis tersembunyi di Level 4), `#math-play-again-btn`, dan link kembali ke `../index.html`.

### D. `html/mewarnai.html` (Mini-Game Mewarnai Gambar)
- **CSS & JS yang dimuat:** `../css/global.css`, `../css/mewarnai.css` + `backdrop.js`, `storage.js`, `audio.js`, `mewarnai.js`.
- **Struktur Bagian:**
  1. **Header Konsisten (`.game-header`)** — Tombol Home, judul `.header-title-color`, serta aksi kanan: `#reset-canvas-btn` (`🗑️ Reset`), `#save-png-btn` (`💾 Simpan PNG`), dan tombol mute.
  2. **Studio Grid (`<main class="studio-grid">`)** — 3 panel utama:
     - **Panel Kiri (`#sketch-list`)**: 4 tombol sketsa (`cat.png`, `apple.png`, `car.png`, `dino.png`) yang menyimpan path & nama file di `data-sketch-src` dan `data-sketch-name`.
     - **Panel Tengah (`.coloring-canvas-frame`)**: Inti dari **Teknik 2 Layer**:
       - Layer bawah: `<canvas id="draw-canvas" width="800" height="800">` (tempat warna kuas digambar).
       - Layer atas: `<img id="sketch-overlay">` (garis hitam sketsa di atas kanvas).
       - Di bawahnya ada `#studio-status-text` untuk notifikasi singkat (Undo, Reset, Simpan PNG).
     - **Panel Kanan**: Tombol `#brush-tool-btn`, `#eraser-tool-btn`, `#undo-tool-btn` (awalnya `disabled`), 3 tombol ukuran kuas (`data-brush-size="12"`, `"24"`, `"42"`), dan maskot Gajah.
  3. **Palet Warna Bawah (`#color-palette`)** — 8 tombol bulat warna (`.swatch-red` s/d `.swatch-brown`) yang membawa kode hex di atribut `data-color`.

---

## 3. Penjelasan CSS Native Modular (5 File)

Seluruh styling menggunakan **pendekatan Mobile-First**: gaya dasar ditulis untuk layar kecil (HP) terlebih dahulu, lalu diperluas untuk Tablet (`@media (min-width: 640px)` / `768px`) dan Desktop (`@media (min-width: 1024px)`).

### A. `css/global.css` (Dipakai di Semua 4 Halaman)
1. **Import Font & Token Desain `:root` (CSS Variables):**
   - Mengimpor Google Fonts `Fredoka` (tebal & bulat untuk judul/tombol) dan `Nunito` (mudah dibaca untuk teks pendukung).
   - Variabel `:root` (23 variabel aktif, 0 tidak terpakai) menyimpan nilai berulang seperti `--border-dark: #222222`, `--shadow-solid: 0 6px 0 #222222`, warna kartu (`--color-red`, `--color-blue`, dst.), dan `--font-display`. Jika ingin mengubah tema warna seluruh website, cukup ubah di `:root`.
2. **Reset Ringan & Layout Dasar:**
   - `*, *::before, *::after { box-sizing: border-box; }` agar `padding` dan `border` tidak membuat lebar elemen meluber.
   - `.hidden { display: none !important; }` dipakai JS untuk menampilkan/menyembunyikan modal & mode.
   - `.garden-body` memakai `min-height: 100dvh` (`dvh` = *dynamic viewport height*, aman terhadap address bar HP) dengan gradasi langit biru (`linear-gradient`).
   - `.page-shell` membatasi lebar konten maksimal `1152px` di tengah layar (`margin: 0 auto`) dengan `z-index: 10` agar berada di atas dekorasi latar.
3. **Dekorasi Latar Taman (`.garden-bg`):**
   - Memakai `position: fixed; inset: 0; z-index: 0; pointer-events: none;` sehingga latar taman diam di belakang dan **tidak menghalangi klik/sentuhan** pada tombol di atasnya.
   - Posisi matahari, awan, bukit, dan bunga memakai fungsi CSS **`clamp(min, ideal, max)`** agar ukurannya melar/mengecil mulus di semua ukuran layar.
4. **Rahasia Efek Tombol 3D Kartun (`.btn-3d`):**
   - **Normal:** `border: 4px solid #222222` + `box-shadow: 0 6px 0 #222222` (bayangan solid tanpa blur memberi kesan tebal 3D).
   - **Hover (`:hover:not(:disabled)`):** `transform: translateY(-2px)` + shadow memanjang `0 8px 0` (terlihat terangkat).
   - **Ditekan (`:active:not(:disabled)`):** `transform: translateY(4px)` + shadow memendek `0 2px 0` (terasa seperti tombol fisik yang tertekan ke bawah).
   - **Variasi warna:** 7 modifier (`.btn-yellow`, `.btn-orange`, `.btn-blue`, `.btn-green`, `.btn-red`, `.btn-purple`, `.btn-pink`).
5. **Header Responsif (`.game-header`):**
   - Di HP: `grid-template-columns: repeat(2, 1fr)` → Home di kiri atas, Bintang/Mute di kanan atas, Judul turun ke baris kedua (`grid-column: span 2; order: 3`).
   - Di Tablet/Desktop (`>= 640px`): berubah jadi `repeat(3, 1fr)` dalam 1 baris sejajar (`order: 2` untuk judul di tengah).
6. **Modal & Konfeti:**
   - `.modal-backdrop` memakai `position: fixed; inset: 0; z-index: 50;` dengan latar gelap transparan (`rgba(15, 23, 42, 0.55)`) + `backdrop-filter: blur(3px)`.
   - `.confetti-piece` jatuh dari `top: -16px` hingga `95vh` sambil berputar `540deg` lewat animasi `confettiFall`.
7. **7 Animasi `@keyframes`:**
   - `sunFloat` (matahari mengambang), `cloudDrift` (awan bergeser bolak-balik), `dinoWave` (maskot dino melambai), `bounceGentle` (maskot memantul halus), `popIn` (kartu/modal muncul membesar), `shake` (getar halus saat jawaban salah), dan `confettiFall` (konfeti jatuh).

### B. `css/index.css` (Khusus `index.html`)
- **Logo Pelangi:** `.logo-title` membesar bertahap (`2.25rem` HP → `3rem` Tablet → `3.75rem` Desktop).
- **Grid 3 Kartu Menu (`.menu-grid`):** `1fr` (menumpuk vertikal) di HP, berubah menjadi `repeat(3, minmax(0, 1fr))` di `>= 768px`.
- **Interaksi Kartu (`.menu-card`):** Saat hover, kartu naik `-5px`, shadow memanjang, dan gambar maskot di dalamnya membesar + miring sedikit (`.menu-card:hover .menu-card-mascot-img { transform: scale(1.07) rotate(-3deg); }`).
- **Footer Dino (`.home-footer`):** Di HP memakai `flex-direction: column-reverse` (Dino di atas balon teks), lalu di `>= 640px` berubah jadi `flex-direction: row` (sejajar).

### C. `css/abjad.css` (Khusus `html/abjad.html`)
- **Segmented Toggle (`.segmented-pill` & `.segmented-btn`):** Pil putih bulat (`border-radius: 9999px`) dengan state aktif warna kontras (`.is-active-blue`, `.is-active-purple`, `.is-active-pink`).
- **3 Kartu Berbeda Warna Border:** Mode Belajar (`#4ea8de` biru), Kuis Pilih Gambar (`#8b5cf6` ungu), Kuis Tebak Kata (`#fb923c` oranye) agar anak langsung sadar sedang berada di mode apa.
- **Bar 26 Chip Huruf (`.letters-strip`):** Menggunakan CSS Grid yang beradaptasi terhadap lebar layar:
  - HP: `5 kolom` → Tablet (`>= 640px`): `9 kolom` → Desktop (`>= 1024px`): `13 kolom` (pas 2 baris × 13 = 26 huruf!).
- **Keyboard Adaptif Tanpa JS Deteksi Layar:**
  - `< 768px`: `.word-kb-mobile-wrap` (`display: block` — QWERTY + `⌫`), `.word-kb-desktop-wrap` (`display: none`).
  - `>= 768px`: dibalik lewat `@media (min-width: 768px)` — Desktop menampilkan 2 baris × 13 huruf A–Z (`grid-template-columns: repeat(13, minmax(0, 1fr))`).
- **Kotak Huruf (`.word-letter-slot`):** Hijau (`.is-filled`) jika sudah diisi, kuning membesar (`.is-active`) untuk huruf yang sedang ditunggu.

### D. `css/matematika.css` (Khusus `html/matematika.html`)
- **Bar 4 Level (`.math-level-bar`):** `2 kolom` di HP (`2×2`) → `4 kolom` sejajar di `>= 640px`, dengan warna aktif unik per level (`is-active-count` hijau, `is-active-add` biru, `is-active-sub` oranye, `is-active-mix` ungu).
- **Visual Pengurangan Ramah Anak (`.math-fruit-slot.is-taken`):**
  - Buah yang "diambil" dibuat redup (`opacity: 0.38; filter: grayscale(35%)`).
  - Pseudo-element `::after` menempelkan simbol `✕` merah tepat di tengah buah (`position: absolute; inset: 0; pointer-events: none;`) tanpa mengubah struktur HTML buah.
- **Kotak Jawaban (`.math-answer-box`):** Kuning saat `?`, berubah hijau membesar (`.is-solved`) saat jawaban benar dipilih.
- **3 Tombol Pilihan (`.math-choices-grid`):** Selalu 3 kolom sejajar (`repeat(3, minmax(0, 1fr))`) dengan tinggi besar (`74px` HP → `86px` Desktop) agar sangat mudah ditekan balita.

### E. `css/mewarnai.css` (Khusus `html/mewarnai.html`)
- **Studio 3-Kolom (`.studio-grid`):** Vertikal `1fr` di HP/Tablet, berubah menjadi 3 kolom `200px minmax(0, 1fr) 225px` di Desktop (`>= 1024px`) — panel sketsa kiri `200px`, kanvas fleksibel di tengah, panel alat kanan `225px`.
- **Rahasia Teknik Kanvas 2-Layer:**
  - `.coloring-canvas-frame` memakai `position: relative; width: min(100%, 64dvh, 540px); aspect-ratio: 1 / 1;` sehingga kanvas selalu berbentuk kotak persegi proporsional dan muat di layar tanpa scroll berlebih.
  - `.coloring-canvas` (layer bawah) wajib punya **`touch-action: none`** agar saat anak mengusap layar HP untuk mewarnai, browser **tidak ikut menggulir (scroll) halaman**.
  - `.sketch-overlay` (layer atas) memakai:
    - `position: absolute; inset: 0;` → menempel pas di atas kanvas.
    - **`mix-blend-mode: multiply`** → bagian putih pada sketsa menjadi transparan (warna di bawahnya tembus), sedangkan garis hitam pekat tetap hitam di atas warna!
    - **`pointer-events: none`** → sentuhan jari menembus gambar sketsa langsung ke `<canvas>` di bawahnya.
- **Mode Landscape HP:** `@media (max-height: 500px) and (orientation: landscape)` mengecilkan bingkai kanvas menjadi `min(100%, 72dvh, 420px)` agar tetap nyaman saat HP dimiringkan.

---

## 4. Penjelasan JavaScript (6 File)

### A. `js/backdrop.js` — Komponen Dekorasi Taman Reusable
- **Fungsi Utama:**
  - Deteksi lokasi folder otomatis lewat `window.location.pathname.includes('/html/')` untuk menentukan `DECOR_BASE_PATH` (`'../assets/images/dekorasi'` vs `'assets/images/dekorasi'`).
  - `createDecorImage(fileName, className)` — Membuat elemen `<img>` dengan `alt = ''` (hiasan) dan `decoding = 'async'`.
  - `mountGardenBackdrop()` — Mencari `[data-garden-backdrop]`, memastikan belum terisi (`childElementCount > 0`), lalu merakit semua elemen ke dalam **`DocumentFragment`** (lebih cepat karena hanya 1× menyisipkan ke DOM, bukan 6× reflow): `sun.svg`, 2× `cloud.svg`, dan `.garden-hills` berisi `hills.svg` + 2× `flower.svg`.

### B. `js/storage.js` — Helper `localStorage` Terpadu (`window.TamanStorage`)
- **4 Kunci `localStorage`:**
  1. `tamanPintar_muted` → status mute audio (`'true'` / `'false'`).
  2. `tamanPintar_stars` → total bintang terpadu dari **Matematika Seru!** + **Kuis Abjad** (ditampilkan di Home, Matematika, dan Abjad).
  3. `tamanPintar_lang` → preferensi bahasa Abjad (`'id'` / `'en'`, default `'id'`).
  4. `tamanPintar_mathLevel` → level terakhir Matematika (`'count'` / `'add'` / `'sub'` / `'mix'`, default `'count'`).
- **Kenapa semua fungsi dibungkus `try { ... } catch`?**
  - Pada mode *Private/Incognito* atau browser dengan pengaturan ketat, akses `window.localStorage` bisa melempar error (`SecurityError`). Dengan `try/catch`, aplikasi tetap jalan normal dengan nilai default tanpa crash.
- **Sinkronisasi Otomatis Bintang (`syncStarBadges`):**
  - Setiap halaman selesai dimuat (`DOMContentLoaded`) atau saat `setStars()` / `addStars(1)` dipanggil, `syncStarBadges()` langsung memperbarui teks seluruh elemen `[data-total-stars]` di halaman.
  - `setStars(count)` juga melakukan sanitasi `Math.max(0, Math.floor(Number(count) || 0))` agar bintang selalu bilangan bulat `>= 0`.

### C. `js/audio.js` — Sintesis Suara Web Audio API (`window.TamanAudio`)
- **Cara Kerja Tanpa File MP3:**
  - Menggunakan **Web Audio API** (`AudioContext` + `OscillatorNode` pembangkit gelombang suara + `GainNode` pengatur volume).
  - Browser modern memblokir audio otomatis sebelum ada interaksi user, sehingga `getAudioContext()` dibuat secara *lazy* (baru dibuat saat tombol pertama diklik) dan memanggil `audioContext.resume()` jika statusnya `'suspended'`.
- **Daftar Efek Suara:**
  - `playTone(frequency, duration, waveType, startOffset, volume)` — Helper dasar memainkan 1 nada dengan *fade-in* & *fade-out* eksponensial (`exponentialRampToValueAtTime`) supaya tidak muncul bunyi "klik/kresek" tajam.
  - `playPop()` — Gelombang `sine` meluncur cepat dari `420 Hz → 680 Hz` selama `0.08 detik` (efek tombol pop ceria).
  - `playCorrect()` — 4 nada akor naik berurutan (`C5 523Hz → E5 659Hz → G5 784Hz → C6 1046Hz`, gelombang `triangle`).
  - `playWrong()` — 2 nada lembut turun (`260 Hz → 210 Hz`, gelombang `sine`) agar tidak menakuti anak.
  - `playSparkle()` — 3 nada tinggi berkilau (`659Hz → 880Hz → 1175Hz`) untuk memilih sketsa & merayakan akhir sesi.
- **Kontrol Global:**
  - `setMuted(muted)` — Menyimpan status ke `TamanStorage`, langsung memanggil `window.speechSynthesis.cancel()` bila dimute (menghentikan narator yang sedang bicara), dan memperbarui ikon `🔊` / `🔇` lewat `updateSoundButtons()`.
  - `initAudioControls()` — Otomatis memasang `click` listener pada semua tombol `[data-sound-toggle]` dan elemen `[data-sfx="pop"]`.

### D. `js/matematika.js` — Logika Matematika Seru! (4 Level + Narator + Sesi 5 Soal)
- **Konfigurasi & State Penting:**
  - `MATH_LEVELS`: objek berisi metadata 4 level (`count`, `add`, `sub`, `mix`) termasuk `nextId` & `nextLabel` untuk tombol *Lanjut Level Berikutnya*.
  - `FRUIT_ITEMS`: 3 buah acak (`apple.png`, `orange.png`, `banana.png`).
  - State sesi: `activeLevelId`, `currentQuestion`, `lastQuestionKey` (mencegah soal yang sama persis muncul 2× berturut-turut), `sessionCorrectCount` (`0..5`), `isAnswerLocked` (pengaman anti-spam klik), `nextQuestionTimer`.
- **Fungsi Logika Murni (Bagian 1 — dipisah dari manipulasi DOM):**
  - `randomInt(min, max)` — Bilangan bulat acak inklusif.
  - `shuffleArray(items)` — Algoritma **Fisher-Yates** non-mutatif (menyalin array dulu dengan `.slice()` sebelum diacak).
  - `generateUniqueChoices(correctAnswer, minChoice)` — Menggunakan struktur data **`Set`** untuk menjamin **3 angka pilihan selalu unik** (tidak kembar) dan **`>= minChoice`** (tidak pernah negatif), mengambil 2 pengecoh dekat dari offset acak `[-3, -2, -1, 1, 2, 3, 4]`.
  - `generateMathQuestion(levelId)` — Menghasilkan soal sesuai level:
    - `count` (L1): `1–10` buah dalam 1 kotak (`answer = num1`).
    - `add` (L2): `1–5 + 1–5` (`answer = num1 + num2`).
    - `sub` (L3): `num1` (`2–10`) dikurangi `num2` (`1..num1`) → hasil selalu `>= 0` (tidak pernah minus!).
    - `mix` (L4): 50% tambah, 50% kurang tanpa minus.
  - `buildQuestionSpeech(question)` — Menyusun kalimat narasi ramah anak (contoh: *"Ada 5 apel, diambil 2 apel, tinggal berapa ya?"*).
- **Narator Suara Aman (Bagian 2):**
  - `pickIndonesianVoice()` — Mencari voice `id-ID` di browser.
  - `speakMathText(text, options)` — Memakai `SpeechSynthesisUtterance` (`lang: 'id-ID'`, `rate: 0.92`, `pitch: 1.06`). Dilengkapi pengaman `completeOnce()` + **fallback timeout**: jika browser tidak mendukung `speechSynthesis`, audio sedang mute, atau event `onend` gagal terpicu di browser tertentu, game tetap lanjut ke soal berikutnya tanpa macet!
- **Tampilan & Interaksi (Bagian 3–5):**
  - `triggerAnimation(element, className)` — Menghapus class, memanggil `void element.offsetWidth` (**trik *force reflow*** agar browser me-reset animasi CSS), lalu menambahkan class lagi supaya animasi `shake`/`pop-in` bisa diputar ulang.
  - `renderFruitGroup(container, fruit, count, takenCount)` — Merender gambar buah; jika `takenCount > 0` (pengurangan), `takenCount` buah terakhir diberi class `.is-taken` sehingga otomatis redup dan muncul tanda `✕`.
  - `handleChoiceClick(clickedBtn, chosenValue)`:
    - **Jika Benar:** Langsung set `isAnswerLocked = true` dan `setChoicesDisabled(true)` (**anti-spam klik** agar anak tidak bisa klik berkali-kali untuk menggandakan bintang), tambah +1 bintang ke `TamanStorage`, tampilkan angka di kotak `?`, putar `playCorrect()` + `spawnConfetti()`, bacakan pujian, lalu setelah narator selesai cek apakah `sessionCorrectCount >= 5` → buka `showCelebrationModal()` atau `loadNextQuestion()`.
    - **Jika Salah:** Putar `playWrong()`, goyangkan tombol (`is-shaking`), tampilkan ajakan lembut tanpa memarahi anak, dan tombol tetap bisa dicoba lagi.

### E. `js/abjad.js` — Logika Belajar Abjad A–Z (2 Bahasa + Belajar + 2 Kuis)
- **Data & State Penting:**
  - `ABJAD_DATA`: Objek dengan 2 array (`id` dan `en`), masing-masing berisi **26 objek huruf A–Z** (`letter`, `word`, `hint`, `image` menuju `assets/images/abjad/indonesia/` & `english/`, dan `emoji` sebagai fallback terakhir).
  - `MOBILE_QWERTY_ROWS`: Susunan 3 baris tombol QWERTY + `'BACKSPACE'` khusus layar HP.
  - State: `activeLang` (`'id'`/`'en'`), `activeView` (`'learn'`/`'image-quiz'`/`'word-quiz'`), `currentLearnIndex` (`0..25`), `usedQuizIndices` (agar 5 soal dalam 1 sesi tidak mengulang huruf yang sama), `isQuizLocked`, `isQuestionAnswered` (penjaga tombol `Lanjut →`), `activeWordTarget`, `activeWordTypedCount`.
- **Mekanisme Penting yang Menarik Dipelajari:**
  1. **Fallback Gambar Bertingkat (`applyItemImage`):** Mencoba memuat PNG utama; jika gagal (`imgEl.onerror`), otomatis menyembunyikan `<img>` dan menampilkan `emoji` agar tidak pernah muncul ikon gambar pecah.
  2. **Sinkronisasi Bahasa Penuh (`setLanguage`):** Saat toggle `🇮🇩 Indonesia` ↔ `🇬🇧 English` ditekan, bahasa disimpan ke `TamanStorage`, teks/preview di pop-up Games langsung diperbarui (`updateLanguageUI`), dan:
     - Jika sedang di Mode Belajar → langsung re-render & lafalkan flashcard huruf aktif dalam bahasa baru.
     - Jika sedang di Kuis 1 / Kuis 2 → langsung memulai ulang sesi kuis dengan kosakata & narator bahasa baru (`id-ID` atau `en-US`).
  3. **Mode Belajar (`buildLettersBar`, `renderLearnLetter`):**
     - Navigasi melingkar menggunakan modulo aman `(index + list.length) % list.length` — artinya menekan ◀ dari huruf `A` langsung melompat ke `Z`, dan ▶ dari `Z` kembali ke `A`.
     - Menampilkan kalimat utama (`A untuk Apel` / `A is for Apple`) beserta padanan bahasanya (`(Apple)` / `(Apel)`).
  4. **Kuis 1 — Pilih Gambar (`loadNextImageQuizQuestion`, `handleImageOptionClick`):**
     - Memilih 1 huruf target (`pickRandomQuizItem`) + 2 pengecoh acak berbeda (`list.filter(...)`) lalu mengacak urutan 3 kartu gambar bersih (tanpa teks di bawah gambar).
     - Saat benar: +1 bintang tersimpan ke `TamanStorage` (terpadu dengan Home & Matematika), bunyi ceria, konfeti, narator memuji (*"Hebat!"* / *"Great job!"*), lalu otomatis lanjut atau buka modal perayaan di soal ke-5.
  5. **Kuis 2 — Tebak Kata (`extractLettersOnly`, `buildAdaptiveKeyboards`, `handleWordKeyInput`, `handleWordHelp`, `handleWordBackspace`):**
     - `extractLettersOnly(rawWord)` menghapus spasi/tanda hubung (`"Ice Cream"` → `"ICECREAM"`, `"Yo-yo"` → `"YOYO"`) sehingga anak cukup mengetik huruf A–Z.
     - Huruf pertama (`activeWordTypedCount = 1`) selalu terbuka sebagai petunjuk.
     - Validasi huruf **per posisi**: jika huruf yang ditekan sama dengan `activeWordTarget[activeWordTypedCount]`, slot terisi hijau; jika salah, slot aktif bergetar halus (`is-shaking`).
     - Tombol **💡 Bantuan** (`handleWordHelp`) membuka 1 huruf berikutnya; tombol **⌫** (`handleWordBackspace`) menghapus 1 huruf tanpa menghapus huruf petunjuk pertama.
  6. **Penjagaan Tombol `Lanjut →` (`!isQuestionAnswered`):**
     - Di Kuis 1 maupun Kuis 2, jika anak menekan `Lanjut →` sebelum menjawab benar, tombol bergetar halus dan menampilkan pengingat ramah (*"Jawab dulu..."*) sehingga soal tidak bisa dilewati begitu saja.
  7. **Dukungan Keyboard Fisik (`handlePhysicalKeyboard`):**
     - `Escape` → menutup Pop-up Pilih Permainan.
     - `ArrowLeft` / `ArrowRight` → pindah huruf di Mode Belajar.
     - `A–Z` & `Backspace` → mengetik/menghapus di Kuis Tebak Kata (otomatis nonaktif saat modal terbuka).

### F. `js/mewarnai.js` — Logika Studio Mewarnai 2-Layer (HTML5 Canvas)
- **Konstanta & State Penting:**
  - `CANVAS_SIZE = 800` (resolusi internal kanvas **tetap `800×800` piksel** tidak peduli ukuran layar HP/Desktop → inilah alasan mengapa coretan **tidak pernah hilang** saat layar di-resize atau dirotasi!).
  - `ctx = dom.canvas.getContext('2d', { willReadFrequently: true })` → opsi `willReadFrequently: true` mengoptimalkan performa `getImageData()` saat fitur Undo dipanggil berulang kali.
  - State: `activeTool` (`'brush'`/`'eraser'`), `activeColor`, `activeBrushSize` (`12`/`24`/`42`), `activeSketchName`, `isDrawing`, `activePointerId`, `lastPoint`, `undoSnapshot`.
- **Konsep Kunci yang Wajib Dipahami:**
  1. **Pemetaan Koordinat Aman Resize (`getCanvasCoordinates`):**
     - Ukuran tampilan kanvas di layar (`rect.width` × `rect.height`) bisa berubah (misal `320px` di HP, `540px` di Desktop), sedangkan resolusi internal kanvas selalu `800×800`.
     - Rumus konversinya:
       ```js
       const scaleX = dom.canvas.width / rect.width;
       const scaleY = dom.canvas.height / rect.height;
       x = (event.clientX - rect.left) * scaleX;
       y = (event.clientY - rect.top) * scaleY;
       ```
     - Dengan rasio skala ini, ujung kuas selalu tepat di bawah jari/kursor pada semua ukuran dan rotasi layar.
  2. **Pointer Events Terpadu (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`):**
     - Satu set event bekerja otomatis untuk **mouse, layar sentuh (HP/tablet), dan stylus** tanpa perlu menulis `mouse*` dan `touch*` terpisah.
     - `setPointerCapture(event.pointerId)` mengunci pelacakan goresan ke 1 jari aktif (`activePointerId`) meski jari sempat keluar sedikit dari tepi kanvas.
     - Saat `pointerdown`, digambar titik bulat (`ctx.arc`) agar **ketukan tunggal (tap)** tanpa menggeser jari tetap meninggalkan warna; saat `pointermove`, digambar garis mulus dengan `lineCap = 'round'` & `lineJoin = 'round'`.
  3. **Mode Penghapus Tanpa Merusak Sketsa (`getStrokeStyle`):**
     - Penghapus sebenarnya hanya menggambar warna putih (`#FFFFFF`) berukuran `1.35×` ukuran kuas di `<canvas>` lapisan bawah. Karena garis sketsa ada di `<img>` lapisan atas (`mix-blend-mode: multiply`), garis hitam sketsa **tidak akan pernah terhapus**!
  4. **Fitur Undo 1 Langkah (`saveUndoSnapshot`, `handleUndo`):**
     - Tepat sebelum goresan dimulai (`pointerdown`) atau sebelum `Reset`, seluruh piksel kanvas difoto menggunakan `ctx.getImageData(0, 0, 800, 800)` dan disimpan ke `undoSnapshot`.
     - Saat tombol **↩️ Undo** ditekan, piksel lama dikembalikan lewat `ctx.putImageData(undoSnapshot, 0, 0)`, lalu `undoSnapshot` dikosongkan (`null`) dan tombol kembali `disabled`.
  5. **Ekspor Gabungan Kanvas + Sketsa ke PNG (`handleSavePng`):**
     - Karena warna ada di `<canvas>` dan garis sketsa ada di `<img>` terpisah, keduanya digabung dulu di sebuah **kanvas sementara di memori (*offscreen canvas*)** berukuran `800×800`:
       1. Gambar latar putih + isi `dom.canvas`.
       2. Hitung rasio `contain` agar sketsa tidak gepeng.
       3. Aktifkan `exportCtx.globalCompositeOperation = 'multiply'` lalu gambar `dom.sketchOverlay` di atasnya.
       4. Ubah ke Data URL (`exportCanvas.toDataURL('image/png')`) dan picu unduhan otomatis lewat elemen `<a download="taman-pintar-<sketsa>.png">` sementara (`triggerPngDownload`).
     - Dilengkapi blok `try/catch` *fallback* jika browser pada protokol `file:///` membatasi ekspor gambar lokal (*tainted canvas*).

---

## 5. Ringkasan Konsep Web Sisi Klien (Bahan Belajar & Presentasi)

### Peta Konsep Kuliah di Proyek Ini

| Konsep Pemrograman Web Sisi Klien | Lokasi di Proyek | Contoh Penerapan Nyata |
| :--- | :--- | :--- |
| **Semantic HTML5 & Aksesibilitas (ARIA)** | Semua file `.html` | `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `aria-live="polite"`, `aria-pressed`, `role="dialog"`. |
| **CSS Custom Properties (`:root`)** | `css/global.css` | 23 token warna, shadow, border, & font yang dipakai ulang di 5 file CSS. |
| **Responsive Web Design (Mobile-First)** | Semua file `css/*.css` | Flexbox, CSS Grid (`repeat()`), `clamp()`, `min()`, `dvh`, `aspect-ratio`, & `@media`. |
| **CSS Blending & Pointer Control** | `css/mewarnai.css` | `mix-blend-mode: multiply`, `pointer-events: none`, dan `touch-action: none`. |
| **DOM Manipulation & `DocumentFragment`** | `js/backdrop.js`, `js/abjad.js`, `js/matematika.js` | Membuat tombol pilihan, chip huruf, konfeti, dan dekorasi taman secara dinamis. |
| **Event Handling & State Management** | Semua file `js/*.js` | `addEventListener`, `keydown` (keyboard fisik), Pointer Events, penguncian anti-spam klik. |
| **Web Storage API (`localStorage`)** | `js/storage.js` | Menyimpan total bintang terpadu, mute audio, bahasa aktif, dan level Matematika. |
| **Web Audio API** | `js/audio.js` | Sintesis efek suara (`pop`, `correct`, `wrong`, `sparkle`) tanpa file MP3. |
| **Web Speech API (`speechSynthesis`)** | `js/abjad.js`, `js/matematika.js` | Narator soal Matematika (`id-ID`) & pelafalan Abjad 2 bahasa (`id-ID` / `en-US`) dengan fallback aman. |
| **HTML5 Canvas 2D API** | `js/mewarnai.js` | Menggambar garis/titik, snapshot `ImageData` (Undo), & komposisi *offscreen* PNG export. |

### Contoh Pertanyaan Presentasi / Ujian & Jawabannya

1. **Kenapa tidak pakai Tailwind / React / Bootstrap?**
   - Agar proyek 100% *zero-build*, ringan, langsung jalan offline maupun di GitHub Pages tanpa instalasi dependensi, dan membuktikan penguasaan fundamental HTML5, CSS Native modular, dan Vanilla JS.
2. **Bagaimana cara garis sketsa di game Mewarnai tidak tertimpa saat anak mewarnai atau menghapus?**
   - Memakai **Teknik 2 Layer**: `<canvas>` berada di bawah untuk warna/penghapus, sedangkan `<img>` garis sketsa berada di atas dengan `mix-blend-mode: multiply` (putih jadi tembus, hitam tetap terlihat) dan `pointer-events: none` (klik/sentuhan tembus ke kanvas).
3. **Kenapa coretan di kanvas tidak hilang saat HP diputar (rotasi) atau browser di-resize?**
   - Resolusi internal kanvas dikunci tetap di `800×800` piksel (tidak pernah di-reset saat `resize`), hanya ukuran tampilan CSS-nya yang responsif; koordinat sentuhan dipetakan memakai rasio `canvas.width / rect.width` dan `canvas.height / rect.height`.
4. **Bagaimana cara mencegah anak mendapat bintang ganda saat menekan jawaban benar berkali-kali?**
   - Begitu jawaban benar diklik, state `isAnswerLocked` / `isQuizLocked` langsung diset `true` dan seluruh tombol pilihan di-`disabled` sebelum animasi dan narator selesai.
5. **Bagaimana bintang dari Matematika dan Abjad bisa muncul di Halaman Home?**
   - Keduanya memanggil `window.TamanStorage.addStars(1)` yang menyimpan ke kunci `localStorage` yang sama (`tamanPintar_stars`). Saat halaman mana pun dibuka, `js/storage.js` otomatis mengisi semua elemen `[data-total-stars]` dari kunci tersebut.
6. **Bagaimana jika browser tidak mendukung Web Speech API atau sedang mode Mute?**
   - Fungsi `speakText()` dan `speakMathText()` mengecek `'speechSynthesis' in window` serta status `TamanAudio.isMuted()`, dan memasang *fallback timeout* sehingga alur perpindahan soal tetap berjalan mulus tanpa error di console.
