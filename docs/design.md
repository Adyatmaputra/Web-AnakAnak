# Design System & UI/UX Guidelines — Taman Pintar

## 0. Target File & Struktur Halaman Figma (Phase 1)
- **URL Figma:** `https://www.figma.com/design/ya9Utr9EON1Vomn7VcOi6L/Web-Anak-Anak?node-id=0-1&t=F3bo5vPrzrC3LuFQ-1`
- **File Key:** `ya9Utr9EON1Vomn7VcOi6L` (`node-id=0-1`)
- Seluruh desain dikerjakan langsung di file Figma di atas menggunakan **Figma MCP** pada Phase 1 dengan **3 halaman terstruktur (menyesuaikan batas Figma Starter/Standard plan maks. 3 pages)**, mencakup versi **Desktop Web (`1440×900`)** dan **Mobile Web (`390×844`)** agar responsivitas untuk anak di laptop maupun HP/tablet tervalidasi:
- **Skill UI/UX & Figma Rujukan:**
  - **Figma MCP Skills (baca via `read_resource`):** `skill://figma/figma-use/SKILL.md` (wajib sebelum `use_figma`), `skill://figma/figma-generate-design/SKILL.md` (merancang layar), `skill://figma/figma-generate-library/SKILL.md` (design system/styles/components), `skill://figma/figma-generate-diagram/SKILL.md` (user flow/diagram), dan `skill://figma/figma-design-to-code/SKILL.md` (wajib sebelum `get_design_context`).
  - **UI/UX Skills:** **`design-taste-frontend`** (`/Users/adi/.gemini/config/skills/taste-skill/SKILL.md`) dan **`web-design-guidelines`** (`/Users/adi/.gemini/config/skills/web-design-guidelines/SKILL.md`).
  1. `01 — Wireframes (Desktop & Mobile Web)`: Low-fidelity grayscale wireframe untuk semua layar (`WF-D0`..`WF-D3` & `WF-M0`..`WF-M3`, termasuk modal 5 soal & 2 mode kuis Abjad).
  2. `02 — UI Design (Desktop & Mobile Web)`: High-fidelity 2D Flat Cartoon dalam 2 section terpisah yang rapi:
     - **Section Desktop Web (`1440×900`):** `D0 Home`, `D1 Matematika Seru!`, `D1b Modal 5 Soal`, `D2 Belajar Abjad A–Z`, `D2b Kuis Pilih Gambar`, `D2c Kuis Tebak Kata`, dan `D3 Mewarnai Gambar`.
     - **Section Mobile Web (`390×844`):** `M0 Home`, `M1 Matematika Seru!`, `M1b Modal 5 Soal`, `M2 Belajar Abjad A–Z`, `M2b Kuis Pilih Gambar`, `M2c Kuis Tebak Kata`, dan `M3 Mewarnai Gambar`.
  3. `03 — User Flow & Screen Flows (Per Segmen)`: Diagram alur per segmen lengkap dengan panah penghubung antar-layar:
     - **Segmen 1:** Flow Home & Navigasi Utama
     - **Segmen 2:** Flow Matematika Seru! (Soal, Feedback Benar/Salah, & Modal 5 Soal)
     - **Segmen 3:** Flow Belajar Abjad A–Z (Mode Belajar, Kuis 1 Pilih Gambar, Kuis 2 Tebak Kata, & Audio)
     - **Segmen 4:** Flow Mewarnai Gambar (Pilih Sketsa, Kuas/Hapus/Undo, Reset, & Export PNG)

## 0.5. Standar Kerapian & Struktur Figma
- **Penamaan Deskriptif:** Seluruh Page, Frame, Section, Component, dan Layer wajib diberi nama yang jelas dan konsisten (contoh: `D0 — Home`, `Header / Home Button`, `Card / Matematika Seru`), bukan nama default (`Frame 1`, `Rectangle 2`).
- **Auto Layout & Grid Rapi:** Gunakan Auto Layout dengan padding dan gap kelipatan `8px`; susun seluruh artboard di kanvas secara sejajar dan terkelompok berdasarkan segmen tanpa elemen tumpang tindih.
- **Styles & Reusable Components:** Wajib memakai Color Styles, Text Styles (`Fredoka` & `Nunito`), dan Components untuk tombol 3D, kartu, header, dan ikon agar mudah di-maintain.
- **Verifikasi Screenshot:** Setiap perubahan besar di Figma wajib dicek dengan `get_screenshot` untuk memastikan tidak ada teks terpotong, kontras buruk, atau layout rusak.

## 1. Visual Style
- **Tema:** 2D Flat Cartoon — Taman Cerah (langit biru, awan putih, matahari tersenyum, perbukitan dan rumput hijau).
- **Outline:** Garis tepi gelap tebal (`3px` – `4px solid #222222`) pada kartu, tombol, dan karakter.
- **Efek 3D Tombol:** Menggunakan `box-shadow` solid di bagian bawah (contoh: `0 6px 0 #222222`) yang memendek saat ditekan (`transform: translateY(4px); box-shadow: 0 2px 0 #222222;`) yang didefinisikan di `css/custom.css`.

## 2. Tipografi
- **Font Utama:** `Fredoka` (Google Fonts) dengan fallback `'Nunito', sans-serif`.
- **Ukuran Responsif:** Gunakan utility responsif Tailwind CSS atau `clamp()` di `css/custom.css` untuk judul dan teks tombol agar otomatis menyesuaikan layar HP hingga desktop.

## 3. Palet Warna
- **Sky Blue:** `#87CEEB` / `#A8E6FF`
- **Grass Green:** `#7ED957` / `#52B788`
- **Card Matematika (Red/Orange):** `#FF595E` / `#FF924C`
- **Card Abjad (Blue/Purple):** `#4EA8DE` / `#725AC1`
- **Card Mewarnai (Green):** `#52B788` / `#80ED99`
- **Accent Yellow (Bintang/Speaker):** `#FFCA3A`
- **Outline Dark:** `#222222`
- **Card Surface:** `#FFFFFF`

## 4. Layout & Responsiveness
- **Header Konsisten (Halaman Game):**
  - Kiri: Tombol **Home** bulat biru (`<a href="index.html">`).
  - Tengah: Judul Game warna-warni.
  - Kanan: Penghitung bintang / tombol aksi (Reset, Download) / tombol Mute.
- **Desktop / Tablet (`>= 768px`):**
  - Home: 3 kartu menu sejajar horizontal (`grid-cols-3`).
  - Mewarnai: Sketsa di kiri, kanvas di tengah, alat (kuas/penghapus/ukuran/undo) di kanan, palet warna di bawah.
- **Mobile Portrait (`< 768px`):**
  - Home: 3 kartu menu menumpuk vertikal (`grid-cols-1`).
  - Semua target sentuh (tombol) minimal `48px x 48px` agar mudah ditekan jari balita.

## 4.5. Prinsip UI/UX Khusus Pengguna Anak Kecil (4–6 Tahun)
- **Target Sentuh Besar & Spasi Lega:** Tombol utama idealnya `56px–72px+` (minimal mutlak `48px × 48px`) dengan jarak antar tombol minimal `16px` agar motorik halus balita tidak salah sentuh.
- **Visual & Audio Dominan (Minim Teks):** Prioritaskan ilustrasi besar, warna pembeda yang jelas, ikon intuitif, dan feedback suara karena anak TK belum lancar membaca.
- **1 Fokus Utama per Layar:** Hindari kepadatan informasi; setiap layar hanya menampilkan satu aktivitas inti dengan navigasi kembali (**Home**) yang selalu tetap di kiri atas.
- **Feedback Ramah & Tidak Menghukum:** Jawaban benar dirayakan dengan animasi ceria/bintang; jawaban salah hanya memicu getar halus (`shake`) tanpa teks marah/negatif.

## 5. Aturan & Daftar Nama File Aset Dummy (`assets/images/`)
- Selama aset ilustrasi final dari Figma belum diekspor, gunakan file **dummy SVG lokal** di `assets/images/` dengan nama file yang dikunci agar konsisten di seluruh HTML dan JS:
  - **Maskot:** `mascot-dino.svg`, `mascot-lion.svg`, `mascot-bunny.svg`, `mascot-elephant.svg`
  - **Objek Matematika (3 Buah):** `obj-apple.svg` (Apel), `obj-orange.svg` (Jeruk), `obj-banana.svg` (Pisang)
  - **Sketsa Mewarnai:** `sketch-cat.svg`, `sketch-apple.svg`, `sketch-car.svg`, `sketch-dino.svg`
  - **Objek Abjad A–Z:** Gunakan pola penamaan konsisten `abjad-a.svg` s/d `abjad-z.svg` (atau fallback emoji/SVG inline jika belum ada file).
- Beri komentar `<!-- REPLACE_ASSET: nama_file.png -->` di HTML/JS pada setiap elemen gambar agar mudah diganti nanti.
