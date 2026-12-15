# Development Roadmap — Taman Pintar

## Phase 1: UI/UX Design in Figma (Current Priority)
- Aktifkan & ikuti **Figma MCP Skills** (`figma-use`, `figma-generate-design`, `figma-generate-library`) serta skill UI/UX (**`design-taste-frontend`** dan **`web-design-guidelines`**), dan **selalu gunakan seluruh referensi yang tersedia** di `docs/design.md` (Section 5 + foto referensi struktur & Page 3 Screen Flows) selama perancangan dan review aksesibilitas.
- Pastikan desain Figma **rapi, terstruktur, & proporsional** (Auto Layout, penamaan layer/frame konsisten, Color/Text Styles, Components, komposisi beragam per halaman tanpa kebanyakan ruang kosong maupun kepadatan elemen, dan verifikasi visual via `get_screenshot`) serta **UI/UX sesuai untuk anak usia 4–6 tahun** (target sentuh besar `>= 56px`, jarak aman, visual & audio dominan, minim teks, navigasi konsisten, dan feedback lembut/positif).
- **Figma Student Plan (Kuota 200 MCP/hari):** Gunakan `create_session`, bangun secara terstruktur per page/section dengan `use_figma`, dan verifikasi tiap page & segmen dengan `get_screenshot`.
- Mendesain langsung di file Figma proyek melalui **Figma MCP** (`figma`):
  - **Link Figma:** `https://www.figma.com/design/U2kbEpfDRWqP9rvpzaQM7q` (File Key: `U2kbEpfDRWqP9rvpzaQM7q`)
- Menyusun **tetap 3 halaman Figma** dengan struktur Layers rapi (prefix kode `WF-D*`/`WF-M*`, `D*`/`M*`, Section & Text Header pemisah) untuk versi **Desktop Web (`1440×900`)** dan **Mobile Web (`390×844`)**:
  1. `01 — Wireframes (Desktop & Mobile Web)` (low-fidelity semua layar & modal, dipisah Section/Header Desktop & Mobile).
  2. `02 — UI Design (Desktop & Mobile Web)` (high-fidelity 2D Flat Cartoon Desktop `1440×900` & Mobile `390×844` dengan komposisi beragam & ruang seimbang; Color/Text/Effect Styles di Local Styles Figma).
  3. `03 — User Flow & Screen Flows (Per Segmen)` (mencakup **Mobile Web Segmen 1–4** dan **Desktop Web Segmen 5–8** dalam kartu netral lembut dengan badge kategori + judul + deskripsi 1 baris, **preview/clone layar UI asli** berurutan kiri-ke-kanan, panah konektor siku bertitik awal `●`, & pill label aksi berwarna — bukan kotak teks abstrak).
- Menentukan palet warna final, tipografi (`Fredoka`), dan menyiapkan aset final PNG (maskot, 3 buah matematika, 4 sketsa line-art, & objek abjad) sesuai struktur folder di `docs/design.md` & `docs/techstack.md`.
- **Gate:** Desain Figma disetujui sebelum masuk ke fase coding.

## Phase 2: Project Foundation & Home Page (Rombak Ulang)
- Merombak & membersihkan struktur folder (`css/`, `js/`, `assets/images/`): hapus file CSS lama (`global.css`, `home.css`, `matematika.css`, `abjad.css`, `mewarnai.css`) dan rapikan/sesuaikan nama file aset sesuai daftar yang dikunci di `docs/design.md` (`maskot/*.png`, `objek-math/*.png`, `sketsa/*.png`, serta `abjad/indonesia/` & `abjad/english/`).
- Membangun `css/custom.css` (background taman, tombol 3D, `@keyframes` animasi `shake`/konfeti, `mix-blend-mode: multiply`, `touch-action: none`), `js/storage.js`, dan `js/audio.js`.
- Membangun ulang halaman utama (`index.html`) menggunakan **Tailwind CSS (`css/output.css`)** + `css/custom.css` + `<script defer>` yang responsif (3 kolom desktop, 1 kolom mobile).

## Phase 3: Mini-Game — Belajar Abjad A–Z (`html/abjad.html`)
- Membangun ulang `html/abjad.html` (Tailwind CSS `../css/output.css` + `../css/custom.css`) dan `js/abjad.js` (`defer`).
- Integrasi **toggle 2 bahasa (`🇮🇩 Indonesia` / `🇬🇧 English`)**, 26 data huruf A–Z dua bahasa dengan aset terpisah di `assets/images/abjad/indonesia/` dan `assets/images/abjad/english/` (atau fallback emoji/SVG inline), Web Speech API (`id-ID` & `en-US`) dengan fallback aman, serta navigasi huruf bawah.
- Integrasi **2 tombol utama (`📖 Belajar` & `🎮 Games`)** di mana tombol `🎮 Games` membuka pop-up pilih permainan (**Kuis 1: Pilih Gambar** & **Kuis 2: Tebak Kata** dengan keyboard layar & fisik) mengikuti bahasa aktif, lengkap dengan modal perayaan setiap **5 soal benar** (*"Hore! Kamu Hebat!"* + **Main Lagi** + **Pilih Game Lain**).

## Phase 4: Mini-Game — Matematika Seru! (`html/matematika.html`)
- Membangun ulang `html/matematika.html` (Tailwind CSS `../css/output.css` + `../css/custom.css`) dan `js/matematika.js` (`defer`).
- Integrasi soal acak campur (+ / -) tanpa hasil minus, visual 3 variasi buah (`assets/images/objek-math/apple.png`, `orange.png`, `banana.png`), 3 tombol jawaban unik, penguncian tombol anti-spam klik saat feedback, penyimpanan bintang di `localStorage`, serta modal perayaan setiap 5 soal benar (*"Hore! Kamu Hebat!"* + **Main Lagi** + **Kembali ke Home**).

## Phase 5: Mini-Game 3 — Mewarnai Gambar
- Membangun `html/mewarnai.html` (Tailwind CSS `../css/output.css` + `../css/custom.css`) dan `js/mewarnai.js` (`defer`).
- Implementasi kanvas 2-layer, Pointer Events (mouse & touch), penanganan resize/rotasi layar agar koordinat akurat dan coretan tidak hilang, 4 sketsa (`assets/images/sketsa/*.png`), kuas, penghapus, **Undo (1 langkah)**, 3 ukuran kuas, palet warna, reset, dan export PNG.

## Phase 6: Final Polish & Asset Replacement
- Pengujian responsif di berbagai ukuran layar (Desktop, Tablet, Mobile) termasuk rotasi layar.
- Melengkapi sisa aset objek Abjad A–Z (`assets/images/abjad/indonesia/` & `assets/images/abjad/english/`) agar seragam 2D Flat Cartoon PNG bila masih ada fallback SVG.
