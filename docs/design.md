# Design System & UI/UX Guidelines — Taman Pintar

## 0. Target File & Struktur Halaman Figma (Phase 1)
- **URL Figma:** `https://www.figma.com/design/U2kbEpfDRWqP9rvpzaQM7q`
- **File Key:** `U2kbEpfDRWqP9rvpzaQM7q`
- **MCP Server Aktif:** `figma` (**Figma Student Plan** — kuota **200 MCP calls/hari**; gunakan `create_session`, bangun per page/section dengan `use_figma`, dan verifikasi tiap page/segmen via `get_screenshot`).
- Seluruh desain dikerjakan langsung di file Figma di atas menggunakan **Figma MCP** pada Phase 1 dengan **tetap 3 halaman terstruktur** (mencakup versi **Desktop Web (`1440×900`)** dan **Mobile Web (`390×844`)** agar responsivitas untuk anak di laptop maupun HP/tablet tervalidasi):
- **Skill UI/UX & Figma Rujukan:**
  - **Figma MCP Skills (baca via `read_resource`):** `skill://figma/figma-use/SKILL.md` (wajib sebelum `use_figma`), `skill://figma/figma-generate-design/SKILL.md` (merancang layar), `skill://figma/figma-generate-library/SKILL.md` (design system/styles/components), dan `skill://figma/figma-design-to-code/SKILL.md` (wajib sebelum `get_design_context`). *(Catatan: `generate_diagram` hanya untuk FigJam `/board/`, sehingga Page 3 User Flow pada file Design dibangun langsung memakai `use_figma`.)*
  - **UI/UX Skills:** **`design-taste-frontend`** (`/Users/adi/.gemini/config/skills/taste-skill/SKILL.md`) dan **`web-design-guidelines`** (`/Users/adi/.gemini/config/skills/web-design-guidelines/SKILL.md`).
  1. `01 — Wireframes (Desktop & Mobile Web)`: Low-fidelity grayscale wireframe untuk semua **9 layar Desktop** (`WF-D0`, `WF-D1`, `WF-D1b`, `WF-D2`, `WF-D2a` Pop-up Pilih Permainan, `WF-D2b`, `WF-D2c`, `WF-D2d`, `WF-D3`) & **9 layar Mobile** (`WF-M0`, `WF-M1`, `WF-M1b`, `WF-M2`, `WF-M2a` Pop-up Pilih Permainan, `WF-M2b`, `WF-M2c`, `WF-M2d`, `WF-M3`).
  2. `02 — UI Design (Desktop & Mobile Web)`: High-fidelity 2D Flat Cartoon dalam 2 section terpisah yang rapi (fokus langsung pada layar Desktop & Mobile; Color/Text/Effect Styles tersimpan di Local Styles Figma):
     - **Section Desktop Web (`1440×900`):** `D0 Home`, `D1 Matematika Seru!`, `D1b Modal 5 Soal`, `D2 Belajar Abjad A–Z`, `D2a Pop-up Pilih Permainan`, `D2b Kuis Pilih Gambar`, `D2c Kuis Tebak Kata`, `D2d Modal 3 Soal Abjad`, dan `D3 Mewarnai Gambar`.
     - **Section Mobile Web (`390×844`):** `M0 Home`, `M1 Matematika Seru!`, `M1b Modal 5 Soal`, `M2 Belajar Abjad A–Z`, `M2a Pop-up Pilih Permainan`, `M2b Kuis Pilih Gambar`, `M2c Kuis Tebak Kata`, `M2d Modal 3 Soal Abjad`, dan `M3 Mewarnai Gambar`.
  3. `03 — User Flow & Screen Flows (Per Segmen)`: Diagram alur visual per segmen lengkap dengan panah penghubung antar-layar untuk **Mobile Web (`390×844`)** maupun **Desktop Web (`1440×900`)**:
     - **Mobile Web (Segmen 1–4):**
       - **Segmen 1:** Flow Home & Navigasi Utama (`M0` → `M1`, `M2`, `M3`)
       - **Segmen 2:** Flow Matematika Seru! (`M1` Soal, Feedback Benar/Salah, & `M1b` Modal 5 Soal)
       - **Segmen 3:** Flow Belajar Abjad A–Z (`M2` Belajar ID/EN → `M2a` Pop-up Pilih Permainan → 2 jalur paralel konsisten: jalur atas `M2b` Pilih Gambar + Feedback `+1⭐` & loop `Salah ➔ Shake` ke `M2b`, jalur bawah `M2c` Tebak Kata + Feedback `+1⭐` & loop `Salah ➔ Shake` ke `M2c` → `M2d` Modal 3 Soal)
       - **Segmen 4:** Flow Mewarnai Gambar (`M3a` Pilih Sketsa, `M3b` Kuas/Hapus/Undo 1x, & `M3c` Export PNG)
     - **Desktop Web (Segmen 5–8):**
       - **Segmen 5:** Flow Home & Navigasi Utama Web Desktop (`D0` → `D1`, `D2`, `D3`)
       - **Segmen 6:** Flow Matematika Seru! Web Desktop (`D1` Soal, Feedback Anti-Spam, & `D1b` Modal 5 Soal)
       - **Segmen 7:** Flow Belajar Abjad A–Z Web Desktop (`D2` Belajar ID/EN → `D2a` Pop-up Pilih Permainan → 2 jalur paralel konsisten: jalur atas `D2b` Pilih Gambar + Feedback `+1⭐` & loop `Salah ➔ Shake` ke `D2b`, jalur bawah `D2c` Tebak Kata + Feedback `+1⭐` & loop `Salah ➔ Shake` ke `D2c` → `D2d` Modal 3 Soal)
       - **Segmen 8:** Flow Mewarnai Gambar Web Desktop (`D3a` Pilih Sketsa, `D3b` Studio 3-Kolom & Undo 1x, & `D3c` Export PNG)

## 0.5. Standar Kerapian & Struktur Figma (Format Media 1 & Media 2)
- **Format Pages & Layers (Media 1):**
  - Tetap gunakan **3 Pages** (`01 — Wireframes (Desktop & Mobile Web)`, `02 — UI Design (Desktop & Mobile Web)`, `03 — User Flow & Screen Flows (Per Segmen)`).
  - Gunakan **Section** dan **Text Header** pemisah (`WIREFRAMES — DESKTOP WEB (LOW-FIDELITY)`, `WIREFRAMES — MOBILE WEB (LOW-FIDELITY)`, `DESKTOP WEB (1440×900)`, `MOBILE WEB (390×844)`).
  - Seluruh artboard dan layer wajib dinamai dengan prefix kode konsisten (`WF-D0`..`WF-D3`, `WF-M0`..`WF-M3`, `D0 — Home`..`D3 — Mewarnai Gambar`, `M0 — Home`..`M3 — Mewarnai Gambar`) dan deskriptif (`Header / Home Button`, `Card / Matematika Seru`), tanpa nama default (`Frame 1`, `Rectangle 2`).
- **Format User Flow & Screen Flows (Format Foto Referensi — Page 3):**
  - Pada Page 3 (`03 — User Flow & Screen Flows (Per Segmen)`), sediakan **2 kelompok lengkap**: **Mobile Web (`Segmen 1–4`)** dan **Desktop Web (`Segmen 5–8`)**. Setiap segmen dibungkus dalam **Section/Card** bernuansa netral lembut (`#F6F3EE`, `cornerRadius: 28px`, border halus) dengan judul segmen di luar atas kartu (`Segmen 1 — ...` s/d `Segmen 8 — ...`).
  - Di bagian kiri atas dalam Section wajib memuat **Header Segmen**: (1) **Badge Pill Kategori** warna solid (misal `SEGMEN 1 • HOME & NAVIGASI`), (2) **Judul Flow** tebal, dan (3) **Deskripsi alur 1 baris** di bawahnya.
  - Isi utama Section adalah **preview/clone layar UI asli** berjajar horizontal kiri-ke-kanan dengan label kode + nama layar tepat di atas tiap layar (misal `D0 — Home`, `D1 — Matematika Seru!`, `D1b — Modal 5 Soal`), **bukan** kotak teks flowchart abstrak.
  - Antar layar dihubungkan dengan **panah konektor siku/ortogonal** yang dimulai dari titik bulat (`●`) pada tombol pemicu, memakai garis berwarna pembeda per alur, berujung panah (`▶`) ke layar tujuan, dan diberi **pill label aksi warna solid** tepat di jalur konektor (misal `Klik Kartu Matematika`, `5 Soal Benar`, `Klik "Main Lagi"`, `Switch Tab Pilih Gambar`, `Simpan PNG`).
- **Wajib Menggunakan Referensi yang Tersedia:** Setiap kali membuat atau memperbarui desain di Figma, **wajib** mengacu pada seluruh referensi yang tersedia — baik **foto referensi struktur/Page 3 Screen Flows** yang diberikan user maupun **referensi benchmark UI/UX anak** pada **Section 5** (Khan Academy Kids, Duolingo ABC, PBS KIDS Games, Sago Mini, serta referensi palet/komponen 2D Flat Cartoon) agar kualitas visual, komposisi, dan alur tetap konsisten.
- **Auto Layout, Styles & Components:** Gunakan Auto Layout (padding/gap kelipatan `8px`), Color Styles, Text Styles (`Fredoka` & `Nunito`), Effect Styles, dan reusable Components untuk tombol 3D, kartu, header, dan ikon.
- **Verifikasi Screenshot:** Setiap page dan segmen wajib dicek dengan `get_screenshot` untuk memastikan tidak ada teks terpotong, kontras buruk, atau layout rusak.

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
- **Accent Yellow (Bintang/Speaker/Bantuan/Undo/Pilih Game Lain):** `#FFCA3A`
- **Action CTA Konsisten (Desktop & Mobile):** Tombol **Home / Kuas** (`#4EA8DE`), **Lanjut ➔ / Main Lagi / Simpan PNG** (`#22C55E`), **Reset** (`#FF595E`), **Pilihan Matematika 3 Warna** (`#FF924C`, `#52D681`, `#7B61FF`).
- **Outline Dark:** `#222222`
- **Card Surface:** `#FFFFFF`

## 4. Layout & Responsiveness
- **Header Konsisten (Halaman Game):**
  - Kiri: Tombol **Home** bulat biru (`<a href="index.html">`).
  - Tengah: Judul Game warna-warni.
  - Kanan: Penghitung bintang `⭐` (Matematika Seru! & mode Kuis Abjad) / tombol aksi (Reset, Undo, Download di Mewarnai) / tombol Mute.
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
- **Keseimbangan Ruang & Keragaman Komposisi (Anti-Kosong & Anti-Penuh):**
  - **Proporsi Seimbang (75%–85% Viewport):** Hindari ruang kosong (*dead space*) yang terlalu luas di sekitar kartu/header, namun hindari pula menumpuk terlalu banyak elemen/teks. Gunakan elemen dekorasi taman yang pas (bukit hijau berlapis, awan lembut, matahari tersenyum, bunga/semak ringan) agar terasa hidup seperti taman bermain anak.
  - **Komposisi Beragam per Halaman (Selaras di Figma & Web):**
    - **Home (`D0`/`M0`):** Hero banner warna-warni proporsional + 3 kartu menu penuh warna dengan maskot besar + rumput bawah menyatu dengan maskot Dino melambai.
    - **Matematika Seru! (`D1`/`M1`):** Komposisi papan soal besar + maskot Singa dengan balon semangat di samping, indikator progres sesi (`1/5`–`5/5` bintang kecil), blok visual 3 buah acak yang besar, dan 3 tombol jawaban jumbo proporsional di bawah.
    - **Belajar Abjad A–Z (`D2`/`D2b`/`D2c` & `M2`..):** Toggle bahasa (`🇮🇩 Indonesia` / `🇬🇧 English`), 2 tombol utama berwarna kontras (`📖 Belajar` & `🎮 Games` yang membuka pop-up/modal pilih permainan **Pilih Gambar** / **Tebak Kata**), flashcard visual besar + tombol speaker kuning besar, indikator progres `1/3`–`3/3` di mode kuis, bar huruf A–Z warna-warni pelangi yang mengisi penuh lebar bawah, serta keyboard layar Kuis Tebak Kata yang adaptif per perangkat (**Desktop `D2c`:** urutan alfabetis `A–Z`; **Mobile `M2c`:** layout `QWERTY` + `⌫`).
    - **Mewarnai Gambar (`D3`/`M3`):** Layout studio gambar 3-kolom proporsional di Desktop (kiri 4 sketsa bergambar, tengah kanvas besar bersih tanpa halangan, kanan alat Kuas/Hapus/Undo + 3 ukuran kuas + maskot Gajah mini, bawah palet 8 warna bulat besar); pada Mobile (`M3`), kanvas dijaga 100% bersih dan maskot Gajah mini diletakkan di bar penyemangat bawah di luar area kanvas agar tidak mengganggu jari anak saat mewarnai.

## 4.6. Token Spacing, Radius, & Component States
- **Spacing Scale (Kelipatan `8px`):** `8px` (antar elemen mikro), `16px` (antar tombol/chip), `24px` (padding kartu), `32px` (antar section/kolom utama).
- **Border Radius:** Kartu besar `24px–32px`, tombol 3D `16px–20px`, chip huruf/warna `12px–9999px` (bulat penuh).
- **Interactive States:**
  - `Default`: Outline `#222222` + `box-shadow: 0 6px 0 #222222`.
  - `Hover`: Terangkat ringan (`-2px`) tanpa perubahan layout.
  - `Active / Pressed`: Turun `4px` (`translateY(4px)`) + shadow memendek (`0 2px 0 #222222`).
  - `Disabled`: Opacity `0.65`, kursor `not-allowed` (saat penguncian anti-spam klik aktif).
  - `Correct / Wrong`: Hijau ceria (`#52D681`) + konfeti untuk benar; getar halus `shake` tanpa warna error menyala untuk salah.

## 5. Referensi Desain & Inspirasi UI/UX Anak (Wajib Diacu Saat Membuat Figma)
Setiap pembuatan atau pembaruan artboard di Figma **wajib mengacu pada referensi yang tersedia** berikut agar tampilan 2D Flat Cartoon & alur bermain anak 4–6 tahun tetap terarah:
- **Dribbble (`dribbble.com`):** Cari kata kunci *"kids learning app UI"*, *"preschool educational game"*, *"2d flat cartoon game buttons"*.
- **Behance (`behance.net`):** Cari studi kasus *"children education web app UI/UX"* untuk melihat hierarki visual & palet warna cerah.
- **Figma Community (`figma.com/community`):** Cari *"kids UI kit"*, *"cartoon game buttons"*, atau *"children learning app"* sebagai referensi komponen tombol 3D dan kartu.
- **Mobbin (`mobbin.com`) & Benchmark Aplikasi Nyata:** Pelajari pola interaksi ramah balita dari **Khan Academy Kids**, **Duolingo ABC**, **PBS KIDS Games**, dan **Sago Mini** (tombol besar, visual dominan, feedback suara langsung, perayaan tiap selesai beberapa soal).
- **Referensi Aset & Kontras:** **OpenMoji / Twemoji** (ikon ekspresif), **Storyset / unDraw** (komposisi karakter datar), dan **Coolors.co** (cek kontras teks agar tetap mudah terbaca di atas warna cerah).

## 6. Aturan & Daftar Nama File Aset (`assets/images/`)
- **Aset Final PNG Transparan (sudah tersedia di `assets/images/`):**
  - **Maskot (`assets/images/maskot/`):** `dino.png`, `lion.png`, `bunny.png`, `elephant.png`
  - **Objek Matematika (`assets/images/objek-math/`):** `apple.png` (Apel), `orange.png` (Jeruk), `banana.png` (Pisang)
  - **Sketsa Mewarnai (`assets/images/sketsa/` — 4 Line-Art Hitam-Putih Transparan):** `cat.png`, `apple.png`, `car.png`, `dino.png`
- **Aset Abjad A–Z Terpisah per Bahasa (`assets/images/abjad/`):**
  - **Folder Bahasa Indonesia (`assets/images/abjad/indonesia/`):** Aset objek Abjad A–Z untuk kosakata Bahasa Indonesia (pola `abjad-a.png` s/d `abjad-z.png` atau fallback SVG lokal).
  - **Folder Bahasa Inggris (`assets/images/abjad/english/`):** Aset objek Abjad A–Z untuk kosakata Bahasa Inggris (pola `abjad-a.png` s/d `abjad-z.png` atau fallback SVG lokal).
  - **Aturan Visual Seragam:** Kedua folder wajib memakai gambar murni polos **tanpa tulisan**, **tidak boleh memakai ulang gambar 4 maskot utama**, seragam gaya 2D Flat Cartoon outline `#222222`, serta ukuran visual ternormalisasi ~82% area kanvas agar proporsi seragam di semua kartu & kuis.
- Beri komentar `<!-- REPLACE_ASSET: nama_file.png -->` di HTML/JS pada elemen yang masih memakai dummy SVG agar mudah diganti nanti.
