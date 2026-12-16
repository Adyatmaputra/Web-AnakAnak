# Task Checklist — Taman Pintar

## Phase 1: Figma Design (via Figma MCP — Student Plan 200 MCP/Hari)
- **Target File:** `https://www.figma.com/design/U2kbEpfDRWqP9rvpzaQM7q` (File Key: `U2kbEpfDRWqP9rvpzaQM7q`, Server: `figma_figma`)
- [x] Buat sesi (`create_session`) & setup **3 Pages** (`01 — Wireframes (Desktop & Mobile Web)`, `02 — UI Design (Desktop & Mobile Web)`, `03 — User Flow & Screen Flows (Per Segmen)`) dengan struktur Layers & Section rapi
- [x] Setup & hubungkan (*bind*) Local Styles aktif di Figma: 22 Color Styles, 9 Text Styles (`Fredoka` & `Nunito`), & 2 Effect Styles (`Shadow / 3D Solid` & `Shadow / 3D Compact`) ke seluruh layar Page 2 & Page 3 (0 style tidak terpakai)
- [x] Buat `01 — Wireframes` low-fidelity untuk Desktop (`WF-D0`, `WF-D1`, `WF-D1b`, `WF-D2`, `WF-D2a` Pop-up Pilih Permainan, `WF-D2b`, `WF-D2c`, `WF-D2d`, `WF-D3`) & Mobile (`WF-M0`, `WF-M1`, `WF-M1b`, `WF-M2`, `WF-M2a` Pop-up Pilih Permainan, `WF-M2b`, `WF-M2c`, `WF-M2d`, `WF-M3`) dengan Section/Header pemisah Desktop & Mobile, toggle 2 bahasa (`ID | EN`), 2 tombol utama Abjad (`Belajar` & `Games`), & tombol `Pilih Game Lain` di modal 5 soal
- [x] Buat `02 — UI Design` fokus layar Desktop Web (`1440×900`: `D0`–`D3`, `D1b`, `D2a`, `D2b`, `D2c`, `D2d`) & Mobile Web (`390×844`: `M0`–`M3`, `M1b`, `M2a`, `M2b`, `M2c`, `M2d`) lengkap dengan toggle 2 bahasa (`ID | EN`), 2 tombol utama Abjad (`Belajar` & `Games`), Pop-up Pilih Permainan (`D2a`/`M2a`), & tombol `Pilih Game Lain` di modal 5 soal
- [x] Buat `03 — User Flow & Screen Flows (Per Segmen)` sesuai referensi visual untuk **Mobile Web (Segmen 1–4)** dan **Desktop Web (Segmen 5–8)** termasuk 2 jalur paralel konsisten Abjad (Pilih Gambar & Tebak Kata masing-masing punya Feedback `+1⭐` & loop `Salah ➔ Shake`) dengan Pop-up Pilih Permainan (`D2a`/`M2a`) & Toggle Bahasa
- [x] Verifikasi visual tiap page & segmen via `get_screenshot` & finalisasi daftar aset gambar / sketsa line-art

## Phase 2: Foundation & Home (Rombak Ulang)
- [x] Bersihkan file CSS lama (`global.css`, `home.css`, `matematika.css`, `abjad.css`, `mewarnai.css`) dan sesuaikan file aset yang dikunci di `assets/images/`:
  - Maskot (`assets/images/maskot/`): `dino.png`, `lion.png`, `bunny.png`, `elephant.png`
  - Objek Matematika (`assets/images/objek-math/`): `apple.png` (Apel), `orange.png` (Jeruk), `banana.png` (Pisang)
  - Sketsa Mewarnai (`assets/images/sketsa/`): `cat.png`, `apple.png`, `car.png`, `dino.png`
  - Objek Abjad A–Z terpisah per bahasa:
    - `assets/images/abjad/indonesia/` (kosakata Bahasa Indonesia: `<huruf> - <kata>.png` / fallback SVG)
    - `assets/images/abjad/english/` (kosakata Bahasa Inggris: `<huruf> - <kata>.png` / fallback SVG)
- [x] Buat `css/custom.css` (background taman, tombol 3D, `@keyframes` animasi `shake`/konfeti, `mix-blend-mode: multiply`, `touch-action: none`)
- [x] Buat `js/storage.js` (get/set `muted`, `stars`, & preferensi bahasa `lang`)
- [x] Buat `js/audio.js` (Web Audio API: pop, correct, wrong + tombol mute)
- [x] Buat `index.html` dengan Tailwind CSS (`css/output.css`) + `css/custom.css` + `<script defer>` (responsif Desktop & Mobile)
- [x] Polish halaman depan (`index.html` & `css/custom.css`) agar bukit rumput melengkung mulus seperti Figma `D0 — Home` (tanpa kotak hijau/potongan vertikal), tambah bunga dekorasi, matahari bersinar, awan mulus, & rapikan footer Dino

## Phase 3: Belajar Abjad A–Z
- [x] Buat `abjad.html` dengan Tailwind CSS (`css/output.css`) + `css/custom.css` + `<script defer src="js/abjad.js">`
- [x] Tambahkan toggle bahasa **`🇮🇩 Indonesia` / `🇬🇧 English`** dan buat data 26 huruf A–Z dua bahasa di `js/abjad.js` yang mengarah ke folder masing-masing (`assets/images/abjad/indonesia/` dan `assets/images/abjad/english/`)
- [x] Implementasi Web Speech API (`id-ID` & `en-US`) dengan fallback aman jika tidak didukung/tidak tersedia
- [x] Buat 2 tombol utama (**`📖 Belajar`** & **`🎮 Games`**) + pop-up/modal pilih permainan (**🎯 Pilih Gambar** & **✏️ Tebak Kata**, lengkap dengan tombol tutup `✕`)
- [x] Implementasi navigasi bar huruf & panah kiri/kanan pada mode Belajar
- [x] Implementasi **Kuis 1 (Pilih Gambar)**: tampilkan huruf & kata sesuai bahasa aktif, pilih 1 dari 3 gambar bersih, +1 bintang, suara *"Hebat!"* / *"Great job!"* & pop-up berhasil
- [x] Implementasi **Kuis 2 (Tebak Kata)**: soal gambar acak dengan huruf awal petunjuk sesuai bahasa aktif, keyboard adaptif (**Desktop:** A–Z alfabetis + fisik; **Mobile:** QWERTY + `⌫`), tombol Bantuan, & tombol Lanjut
- [x] Pastikan pergantian toggle bahasa (`🇮🇩 Indonesia` ↔ `🇬🇧 English`) langsung menyinkronkan Mode Belajar, pop-up & soal Games (Pilih Gambar / Tebak Kata), serta suara narator, dan me-refresh soal aktif jika diubah di tengah game
- [x] Implementasi layar/modal perayaan kuis Abjad setiap **5 soal benar** (*"Hore! Kamu Hebat!"* + **Main Lagi** + **Pilih Game Lain**)

## Phase 4: Matematika Seru!
- [x] Buat `html/matematika.html` dengan Tailwind CSS (`../css/output.css`) + `../css/custom.css` + `<script defer src="../js/matematika.js">`
- [x] Implementasi generator soal campur (+ / -) angka 1–10 tanpa hasil minus di `js/matematika.js`
- [x] Render visual 3 variasi buah acak (`assets/images/objek-math/apple.png`, `orange.png`, `banana.png`) & 3 tombol jawaban unik (tidak kembar, tidak negatif)
- [x] Implementasi anti-spam klik (disable tombol saat feedback), feedback benar/salah, & layar perayaan setiap 5 soal benar (*"Hore! Kamu Hebat!"* + **Main Lagi** + **Kembali ke Home**)

## Phase 5: Mewarnai Gambar
- [x] Buat `html/mewarnai.html` dengan Tailwind CSS (`../css/output.css`) + `../css/custom.css` + `<script defer src="../js/mewarnai.js">`
- [x] Implementasi kanvas 2-layer (`<canvas>` + `<img>` dengan `mix-blend-mode: multiply`)
- [x] Implementasi Pointer Events (`pointerdown/move/up`) + `touch-action: none` + penanganan resize/rotasi layar agar coretan aman
- [x] Implementasi pilih 4 sketsa (`assets/images/sketsa/*.png`), mode kuas, mode penghapus, **Undo (1 langkah)**, & 3 ukuran kuas
- [x] Implementasi palet 8 warna, tombol Reset, & Download PNG (gabung kanvas + sketsa)

## Phase 6: Polish & QA
- [ ] Cek responsif & rotasi layar di HP, Tablet, dan Desktop
- [ ] Pastikan nol inline CSS/JS dan nol error di console browser
- [ ] Lengkapi sisa aset objek Abjad A–Z (`assets/images/abjad/indonesia/` & `assets/images/abjad/english/`) agar seragam PNG bila masih ada fallback SVG
