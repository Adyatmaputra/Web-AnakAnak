# Task Checklist — Taman Pintar

## Phase 1: Figma Design (via Figma MCP)
- **Target File:** `https://www.figma.com/design/ya9Utr9EON1Vomn7VcOi6L/Web-Anak-Anak?node-id=0-1&t=F3bo5vPrzrC3LuFQ-1` (File Key: `ya9Utr9EON1Vomn7VcOi6L`)
- [x] Hubungkan & periksa struktur awal file Figma lewat Figma MCP (`node-id=0-1`)
- [x] Setup Pages Figma *(menyesuaikan batas 3 halaman Figma Starter plan: `01 — Wireframes (Desktop & Mobile Web)`, `02 — UI Design (Desktop & Mobile Web)`, `03 — User Flow & Screen Flows (Per Segmen)`)*
- [x] Setup color styles (16) & text styles (`Fredoka` & `Nunito`, 6 styles) di Figma
- [x] Buat `01 — Wireframes` low-fidelity untuk Desktop (`WF-D0`..`WF-D3`, `WF-D1b`, `WF-D2b`, `WF-D2c`) & Mobile (`WF-M0`..`WF-M3`, `WF-M1b`, `WF-M2b`, `WF-M2c`)
- [x] Buat `02 — UI Design` Desktop Web (`1440×900`): `D0 Home`, `D1 Matematika Seru!`, `D1b Modal 5 Soal`, `D2 Belajar Abjad A–Z`, `D2b Kuis Pilih Gambar`, `D2c Kuis Tebak Kata`, `D3 Mewarnai Gambar` (termasuk panel kuas, penghapus, Undo, & ukuran)
- [x] Buat `02 — UI Design` Mobile Web (`390×844`): `M0 Home`, `M1 Matematika Seru!`, `M1b Modal 5 Soal`, `M2 Belajar Abjad A–Z`, `M2b Kuis Pilih Gambar`, `M2c Kuis Tebak Kata`, `M3 Mewarnai Gambar`
- [x] Buat `03 — User Flow & Screen Flows (Per Segmen)`: Segmen 1 (Home), Segmen 2 (Matematika), Segmen 3 (Abjad), Segmen 4 (Mewarnai) lengkap dengan konektor alur
- [x] Finalisasi daftar aset gambar / sketsa line-art

## Phase 2: Foundation & Home
- [ ] Buat struktur folder & file dummy SVG yang dikunci di `assets/images/`:
  - Maskot: `mascot-dino.svg`, `mascot-lion.svg`, `mascot-bunny.svg`, `mascot-elephant.svg`
  - Objek Matematika (3 Buah): `obj-apple.svg` (Apel), `obj-orange.svg` (Jeruk), `obj-banana.svg` (Pisang)
  - Sketsa Mewarnai: `sketch-cat.svg`, `sketch-apple.svg`, `sketch-car.svg`, `sketch-dino.svg`
  - Objek Abjad A–Z: `abjad-a.svg` s/d `abjad-z.svg` (atau fallback emoji/SVG inline)
- [ ] Buat `css/custom.css` (background taman, tombol 3D, `@keyframes` animasi `shake`/konfeti, `mix-blend-mode: multiply`, `touch-action: none`)
- [ ] Buat `js/storage.js` (get/set `muted` & `stars`)
- [ ] Buat `js/audio.js` (Web Audio API: pop, correct, wrong + tombol mute)
- [ ] Buat `index.html` dengan Tailwind CSS (Play CDN) + `css/custom.css` + `<script defer>` (responsif Desktop & Mobile)

## Phase 3: Belajar Abjad A–Z
- [ ] Buat `abjad.html` dengan Tailwind CSS (Play CDN) + `css/custom.css` + `<script defer src="js/abjad.js">`
- [ ] Buat data 26 huruf A–Z (`abjad-a.svg` s/d `abjad-z.svg` / fallback) di `js/abjad.js`
- [ ] Implementasi Web Speech API (`en-US`) dengan fallback aman jika tidak didukung/tidak tersedia
- [ ] Implementasi navigasi bar huruf & panah kiri/kanan pada mode Belajar
- [ ] Implementasi **Kuis 1 (Pilih Gambar)**: tampilkan huruf & kata, pilih 1 dari 3 gambar bersih, +1 bintang, suara *"Great job!"* & pop-up berhasil
- [ ] Implementasi **Kuis 2 (Tebak Kata)**: soal gambar acak dengan huruf awal petunjuk, keyboard layar + fisik, tombol Bantuan, & tombol Lanjut

## Phase 4: Matematika Seru!
- [ ] Buat `matematika.html` dengan Tailwind CSS (Play CDN) + `css/custom.css` + `<script defer src="js/matematika.js">`
- [ ] Implementasi generator soal campur (+ / -) angka 1–10 tanpa hasil minus di `js/matematika.js`
- [ ] Render visual 3 variasi buah acak (`obj-apple.svg`, `obj-orange.svg`, `obj-banana.svg`) & 3 tombol jawaban unik (tidak kembar, tidak negatif)
- [ ] Implementasi anti-spam klik (disable tombol saat feedback), feedback benar/salah, & layar perayaan setiap 5 soal benar (*"Hore! Kamu Hebat!"* + **Main Lagi**)

## Phase 5: Mewarnai Gambar
- [ ] Buat `mewarnai.html` dengan Tailwind CSS (Play CDN) + `css/custom.css` + `<script defer src="js/mewarnai.js">`
- [ ] Implementasi kanvas 2-layer (`<canvas>` + `<img>` dengan `mix-blend-mode: multiply`)
- [ ] Implementasi Pointer Events (`pointerdown/move/up`) + `touch-action: none` + penanganan resize/rotasi layar agar coretan aman
- [ ] Implementasi pilih 4 sketsa (`sketch-*.svg`), mode kuas, mode penghapus, **Undo (1 langkah)**, & 3 ukuran kuas
- [ ] Implementasi palet 8 warna, tombol Reset, & Download PNG (gabung kanvas + sketsa)

## Phase 6: Polish & QA
- [ ] Cek responsif & rotasi layar di HP, Tablet, dan Desktop
- [ ] Pastikan nol inline CSS/JS (selain CDN Tailwind) dan nol error di console browser
- [ ] Ganti aset dummy dengan aset final dari Figma
