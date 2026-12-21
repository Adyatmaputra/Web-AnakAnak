# Tech Stack & Architecture — Taman Pintar

## 1. Core Stack (Zero-Build Multi-Page)
- **Markup:** HTML5 (Semantic HTML)
- **Styling:** **CSS Native murni modular** tanpa Tailwind CSS maupun build step (100% jalan offline & di GitHub Pages). Terdiri dari **`css/global.css`** (reset ringan, variabel `:root`, background taman, tombol 3D, `@keyframes`, modal, & utilitas bersama) ditambah **CSS khusus per halaman** (`css/index.css`, `css/matematika.css`, `css/abjad.css`, `css/mewarnai.css`) dengan **Flexbox & CSS Grid**, `clamp()`, dan `@media` queries.
- **Logic:** Vanilla JavaScript murni (ES6+), dimuat menggunakan `<script defer src="js/...">` (di `index.html`) atau `<script defer src="../js/...">` (di `html/*.html`).
- **Zero JS Frameworks:** Dilarang menggunakan React, Vue, Bootstrap, jQuery, atau library JS eksternal lainnya.

## 2. Browser APIs & Edge Case Handling
- **Web Audio API:** Menghasilkan efek suara sintetis ringan (`pop`, `correct`, `wrong`) tanpa ketergantungan file MP3 eksternal.
- **Web Speech API (`window.speechSynthesis`):** Pelafalan kosakata dua bahasa (`id-ID` & `en-US`) pada game **Belajar Abjad A–Z**, serta narator soal & pujian (`id-ID`) pada game **Matematika Seru!**.
  - **Fallback Wajib:** Jika browser tidak mendukung `speechSynthesis` atau voice `id-ID`/`en-US` tidak tersedia, bungkus dengan pengecekan aman sehingga aplikasi tetap berjalan mulus tanpa error di console.
- **HTML5 Canvas API & Pointer Events:** Menggambar, menghapus, **Undo (1 langkah)** dengan menyimpan snapshot `ImageData` / data kanvas sebelum goresan dimulai, serta mendukung mouse maupun layar sentuh (`pointerdown`, `pointermove`, `pointerup`, `touch-action: none`).
  - **Penanganan Resize / Rotasi Layar:** Gunakan ukuran resolusi internal kanvas yang tetap atau simpan-pulihkan snapshot gambar saat `resize`, serta petakan koordinat pointer memakai rasio `canvas.width / rect.width` dan `canvas.height / rect.height` agar koordinat kuas tetap akurat dan coretan tidak hilang saat layar berubah ukuran.
- **Matematika Seru State Guard:**
  - Generator pilihan jawaban wajib menjamin **3 angka unik** (tidak kembar) dan `>= 0`.
  - Tombol jawaban dikunci (`disabled`) selama animasi/feedback berjalan untuk mencegah spam klik dan skor ganda.
- **Belajar Abjad State Guard:**
  - Kunci input jawaban selama feedback/TTS berjalan untuk mencegah skor ganda.
  - Tunggu narator (`SpeechSynthesisUtterance.onend`) selesai sebelum berpindah ke soal berikutnya, lengkap dengan *fallback timeout* aman bila event `onend` tidak terpicu di browser tertentu.
  - Keyboard layar Kuis Tebak Kata adaptif per perangkat (**Desktop:** A–Z alfabetis + dukungan keyboard fisik; **Mobile:** layout QWERTY + tombol hapus `⌫`).
- **Web Storage API (`localStorage`):** Menyimpan preferensi audio (`muted`), **progres bintang terpadu** Matematika & Abjad (`stars`), level terakhir Matematika (`mathLevel`: `'count'`/`'add'`/`'sub'`/`'mix'`), dan preferensi bahasa Abjad (`lang`: `'id'`/`'en'`).

## 3. Struktur Folder (Multi-Page Architecture)
```text
taman-pintar/
├── docs/
│   ├── prd.md
│   ├── techstack.md
│   ├── design.md
│   └── rules.md
├── agent/
│   ├── agent.md
│   ├── plan.md
│   └── task.md
├── README.md           # Panduan proyek & alur Git kolaborasi tim
├── index.html          # Halaman Utama (Home)
├── html/
│   ├── matematika.html # Game Matematika Seru!
│   ├── abjad.html      # Game Belajar Abjad A-Z
│   └── mewarnai.html   # Game Mewarnai Gambar
├── assets/
│   └── images/
│       ├── dekorasi/       # Aset SVG Latar Taman Reusable (sun.svg, cloud.svg, hills.svg, flower.svg)
│       ├── maskot/         # Aset Maskot Taman Pintar (dino.png, lion.png, bunny.png, elephant.png)
│       ├── objek-math/     # Aset Objek Matematika (apple.png, orange.png, banana.png)
│       ├── sketsa/         # Aset Sketsa Mewarnai (cat.png, apple.png, car.png, dino.png)
│       └── abjad/
│           ├── indonesia/  # Aset objek Abjad A-Z Bahasa Indonesia
│           └── english/    # Aset objek Abjad A-Z Bahasa Inggris
├── css/
│   ├── global.css      # Stylesheet bersama (reset, :root, background taman, tombol 3D, modal, @keyframes, & helper responsif)
│   ├── index.css       # Gaya khusus halaman Home (index.html)
│   ├── matematika.css  # Gaya khusus halaman Matematika Seru! (html/matematika.html)
│   ├── abjad.css       # Gaya khusus halaman Belajar Abjad A-Z (html/abjad.html)
│   └── mewarnai.css    # Gaya khusus halaman Mewarnai Gambar & kanvas 2-layer (html/mewarnai.html)
└── js/
    ├── backdrop.js     # Merender dekorasi latar taman reusable (sun, cloud, hills, flower) di semua halaman
    ├── storage.js      # Helper localStorage (stars terpadu, mute state, level Matematika, & bahasa Abjad)
    ├── audio.js        # Web Audio API sound effects & tombol mute global
    ├── matematika.js   # 4 level bertahap (Hitung, +, − visual coret, Campur), narator suara soal, anti-spam klik, sesi 5 soal, & skor terpadu
    ├── abjad.js        # Data 26 huruf A-Z dua bahasa (ID & EN), toggle bahasa, mode Belajar + tombol Games (pop-up Pilih Gambar & Tebak Kata), sesi 5 soal, & Web Speech API dengan fallback aman
    └── mewarnai.js     # Logika canvas 2-layer, kuas, penghapus, Undo 1 langkah, & export PNG
```
