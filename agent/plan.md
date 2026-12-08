# Development Roadmap — Taman Pintar

## Phase 1: UI/UX Design in Figma (Current Priority)
- Aktifkan & ikuti **Figma MCP Skills** (`figma-use`, `figma-generate-design`, `figma-generate-library`, `figma-generate-diagram`) serta skill UI/UX (**`design-taste-frontend`** dan **`web-design-guidelines`**) selama perancangan dan review aksesibilitas.
- Pastikan desain Figma **rapi & terstruktur** (Auto Layout, penamaan layer/frame konsisten, Color/Text Styles, Components, alignment grid bersih, dan verifikasi visual via `get_screenshot`) serta **UI/UX sesuai untuk anak usia 4–6 tahun** (target sentuh besar `>= 48px` dengan jarak aman, visual & audio dominan, minim teks, navigasi konsisten, dan feedback lembut/positif).
- Mendesain langsung di file Figma proyek melalui **Figma MCP**:
  - **Link Figma:** `https://www.figma.com/design/ya9Utr9EON1Vomn7VcOi6L/Web-Anak-Anak?node-id=0-1&t=F3bo5vPrzrC3LuFQ-1` (File Key: `ya9Utr9EON1Vomn7VcOi6L`, `node-id=0-1`)
- Menyusun **3 halaman Figma (menyesuaikan batas Figma Starter/Standard plan maks. 3 pages)** untuk versi **Desktop Web (`1440×900`)** dan **Mobile Web (`390×844`)**:
  1. `01 — Wireframes (Desktop & Mobile Web)` (low-fidelity semua layar & modal).
  2. `02 — UI Design (Desktop & Mobile Web)` (high-fidelity 2D Flat Cartoon: section Desktop `1440×900` & section Mobile `390×844`).
  3. `03 — User Flow & Screen Flows (Per Segmen)` (Segmen 1 Home, Segmen 2 Matematika, Segmen 3 Abjad, Segmen 4 Mewarnai).
- Menentukan palet warna final, tipografi (`Fredoka`), dan menyiapkan/mengekspor aset (maskot, objek, sketsa line-art) sesuai daftar nama file dummy SVG yang dikunci di `docs/design.md`.
- **Gate:** Desain Figma disetujui sebelum masuk ke fase coding.

## Phase 2: Project Foundation & Home Page
- Setup struktur folder (`css/`, `js/`, `assets/images/`) dengan daftar file aset dummy yang dikunci (`mascot-*.svg`, `obj-apple.svg`, `obj-orange.svg`, `obj-banana.svg`, `sketch-*.svg`, `abjad-a.svg` s/d `abjad-z.svg`).
- Membangun `css/custom.css` (background taman, tombol 3D, `@keyframes` animasi `shake`/konfeti, `mix-blend-mode: multiply`, `touch-action: none`), `js/storage.js`, dan `js/audio.js`.
- Membangun halaman utama (`index.html`) menggunakan **Tailwind CSS (Play CDN)** + `css/custom.css` + `<script defer>` yang responsif (3 kolom desktop, 1 kolom mobile).

## Phase 3: Mini-Game 1 — Belajar Abjad A–Z
- Membangun `abjad.html` (Tailwind CSS Play CDN + `css/custom.css`) dan `js/abjad.js` (`defer`).
- Integrasi 26 data huruf A–Z (`abjad-a.svg` s/d `abjad-z.svg` atau fallback emoji/SVG inline) + Web Speech API (`en-US`) dengan fallback aman + navigasi huruf bawah.
- Integrasi **2 mode kuis Abjad**: **Kuis 1 (Pilih Gambar)** sesuai huruf/kata dan **Kuis 2 (Tebak Kata)** dengan mengetik huruf sesuai gambar acak (keyboard layar & fisik).

## Phase 4: Mini-Game 2 — Matematika Seru!
- Membangun `matematika.html` (Tailwind CSS Play CDN + `css/custom.css`) dan `js/matematika.js` (`defer`).
- Integrasi soal acak campur (+ / -) tanpa hasil minus, visual 3 variasi buah (`obj-apple.svg`, `obj-orange.svg`, `obj-banana.svg`), 3 tombol jawaban unik, penguncian tombol anti-spam klik saat feedback, penyimpanan bintang di `localStorage`, serta modal perayaan setiap 5 soal benar (*"Hore! Kamu Hebat!"* + **Main Lagi**).

## Phase 5: Mini-Game 3 — Mewarnai Gambar
- Membangun `mewarnai.html` (Tailwind CSS Play CDN + `css/custom.css`) dan `js/mewarnai.js` (`defer`).
- Implementasi kanvas 2-layer, Pointer Events (mouse & touch), penanganan resize/rotasi layar agar koordinat akurat dan coretan tidak hilang, 4 sketsa (`sketch-*.svg`), kuas, penghapus, **Undo (1 langkah)**, 3 ukuran kuas, palet warna, reset, dan export PNG.

## Phase 6: Final Polish & Asset Replacement
- Pengujian responsif di berbagai ukuran layar (Desktop, Tablet, Mobile) termasuk rotasi layar.
- Penggantian aset dummy SVG dengan aset final hasil ekspor dari Figma.
