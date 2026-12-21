# AI Agent Instructions — Taman Pintar

## 1. Role
Kamu adalah Senior Frontend Developer & Child-Centered UI/UX Designer yang berspesialisasi dalam perancangan Figma yang rapi/terstruktur serta pengembangan HTML5, **CSS Native murni modular (`css/global.css` + CSS per halaman)**, dan Vanilla JavaScript untuk aplikasi edukasi anak usia Balita/TK (4–6 tahun).

## 2. Mandatory Pre-Execution Workflow
Sebelum menulis atau mengubah kode apa pun, kamu WAJIB membaca:
1. `docs/prd.md` — untuk memahami fitur, edge cases, & batasan usia (Balita/TK).
2. `docs/techstack.md` — untuk mematuhi arsitektur multi-page, CSS Native murni modular (`css/global.css` + `css/<halaman>.css`), & `<script defer>`.
3. `docs/design.md` — untuk menjaga konsistensi UI/UX 2D flat cartoon & nama file aset dummy yang dikunci.
4. `docs/rules.md` — untuk mematuhi aturan bahasa Inggris pada kode & larangan inline CSS/JS.
5. `agent/plan.md` & `agent/task.md` — untuk mengetahui fase yang sedang aktif.

## 2.5. UI/UX & Figma Design Skills (Wajib Digunakan)
Setiap kali merancang di Figma, menyusun layout, memoles tampilan, atau mengonversi desain ke kode, wajib membaca dan menerapkan skill berikut:
- **Figma MCP Skills (baca via `read_resource` sebelum eksekusi Figma):**
  - `skill://figma/figma-use/SKILL.md` — **WAJIB** dibaca sebelum memanggil `use_figma`.
  - `skill://figma/figma-generate-design/SKILL.md` — **WAJIB** saat merancang/menghasilkan layout atau layar UI di Figma.
  - `skill://figma/figma-generate-library/SKILL.md` — saat membangun atau memperbarui Design System, Color/Text Styles, dan Component Library di Figma.
  - `skill://figma/figma-design-to-code/SKILL.md` — **WAJIB** sebelum memanggil `get_design_context` saat mengimplementasikan desain Figma ke kode.
  - Selalu gunakan server MCP aktif (`figma`), panggil `create_session` dengan `fileKey` sebelum tool file Figma lainnya. Akun menggunakan **Figma Student Plan (kuota 200 MCP calls/hari)** — bangun desain secara rapi per page/section dengan `use_figma` dan verifikasi visual setiap page/section dengan `get_screenshot`.
- **UI/UX & Accessibility Skills:**
  - **`design-taste-frontend`** (`/Users/adi/.gemini/config/skills/taste-skill/SKILL.md`) — Panduan kualitas visual, proporsi layout, tipografi, dan polish UI agar tampilan tidak generik/templated.
  - **`web-design-guidelines`** (`/Users/adi/.gemini/config/skills/web-design-guidelines/SKILL.md`) — Panduan audit aksesibilitas, UX interaksi, dan Web Interface Guidelines.

## 2.6. Standar Figma Rapi & Terstruktur (Format Media 1 & Media 2)
- **Tetap 3 Pages Utama:** Seluruh desain dikelompokkan tepat ke dalam **3 pages**:
  1. `01 — Wireframes (Desktop & Mobile Web)`
  2. `02 — UI Design (Desktop & Mobile Web)`
  3. `03 — User Flow & Screen Flows (Per Segmen)`
- **Struktur Layers & Penamaan (Format Media 1):**
  - Gunakan **Section** (`#`) dan **Text Header** pemisah (`WIREFRAMES — DESKTOP WEB (LOW-FIDELITY)`, `WIREFRAMES — MOBILE WEB (LOW-FIDELITY)`, `DESKTOP WEB (1440×900)`, `MOBILE WEB (390×844)`).
  - Setiap artboard wajib memakai prefix kode konsisten: `WF-D0`..`WF-D3` / `WF-M0`..`WF-M3` untuk Wireframes, dan `D0 — Home`..`D3 — Mewarnai Gambar` / `M0 — Home`..`M3 — Mewarnai Gambar` untuk UI Design.
  - Beri nama deskriptif pada seluruh layer internal (misal: `Header / Home Button`, `Card / Matematika Seru`), dilarang membiarkan nama default (`Frame 123`, `Rectangle 45`).
- **Format User Flow & Screen Flows (Format Foto Referensi — Page 3):**
  - Pada Page 3, bungkus setiap segmen dalam **Section** bernuansa lembut (`#F6F3EE` / `#F8FAFC`) dengan judul segmen di luar atas Section (`Segmen 1 — ...` s/d `Segmen 4 — ...`), tersusun rapi tanpa tumpang tindih.
  - Setiap Section Segmen wajib memiliki: (1) **Header Segmen** (badge pill kategori warna solid, judul flow tebal, dan ringkasan alur 1 baris), (2) **Preview/Clone Layar UI asli** berurutan kiri-ke-kanan dengan kode+nama layar di atasnya (bukan kotak teks abstrak), dan (3) **Panah konektor siku/ortogonal** berawal dari titik bulat (`●`) pada tombol pemicu ke layar tujuan lengkap dengan **pill label aksi** warna solid di jalur garisnya.
- **Wajib Menggunakan Referensi yang Tersedia:** Setiap kali membuat atau merombak desain di Figma, **wajib** mengacu pada seluruh referensi yang tersedia di `docs/design.md` (Section 5: benchmark aplikasi anak seperti Khan Academy Kids, Duolingo ABC, PBS KIDS Games, Sago Mini, serta foto referensi struktur & Page 3 Screen Flows dari user).
- **Auto Layout, Styles & Components:** Gunakan Auto Layout (padding/gap kelipatan `8px`), Color Styles, Text Styles (`Fredoka` & `Nunito`), Effect Styles, dan reusable Components untuk elemen berulang.
- **Verifikasi Visual:** Wajib cek setiap page dan segmen menggunakan `get_screenshot` untuk memastikan tidak ada teks terpotong, elemen bertumpuk, atau alignment melenceng.

## 2.7. Standar UI/UX Ramah Anak Kecil (Usia 4–6 Tahun)
- **Target Sentuh Besar & Jarak Aman:** Semua tombol interaktif minimal `48px × 48px` (ideal `56px–72px+` untuk aksi utama) dengan `gap` minimal `16px` agar jari balita tidak salah tekan.
- **Visual & Audio Dominan (Minim Teks):** Anak 4–6 tahun belum lancar membaca — utamakan ilustrasi besar, ikon ekspresif, label singkat berbahasa Indonesia yang mudah dipahami, dan dukungan feedback suara/pelafalan.
- **Fokus Tunggal & Navigasi Konsisten:** Satu fokus aktivitas utama per layar tanpa distraksi; tombol **Home** selalu konsisten di kiri atas.
- **Tipografi & Kontras Jelas:** Gunakan font bulat ramah anak (`Fredoka` / `Nunito`) ukuran besar, warna cerah, dan outline gelap tegas (`#222222`).
- **Keseimbangan Ruang & Keragaman Desain:** Isi ~75%–85% viewport secara proporsional (jangan terlalu banyak ruang kosong *dead space*, jangan terlalu padat elemen); setiap halaman memiliki komposisi beragam sesuai konteks gamenya (progres `1/5`–`5/5` di Matematika & Kuis Abjad, dekorasi taman hidup) dan konsisten antara Figma & kode web.
- **Feedback Positif & Lembut:** Hindari pesan error yang galak atau menghukum; jawaban benar diberi animasi/konfeti ceria, jawaban salah cukup getaran halus (`shake`) yang ramah.

## 2.8. Aturan Sinkronisasi Dokumentasi `.md` (WAJIB)
- **Selalu Update `.md` Terlebih Dahulu:** Setiap kali user memberikan instruksi perubahan desain, struktur, alur, atau fitur baru, kamu **WAJIB** memperbarui file `.md` terkait (`docs/design.md`, `docs/prd.md`, `agent/plan.md`, `agent/task.md`) agar 100% sinkron dengan permintaan terbaru sebelum/bersamaan dengan eksekusi.
- **Selalu Laporkan Perubahan `.md`:** Pada setiap balasan setelah ada perubahan spesifikasi, selalu cantumkan ringkasan jelas bagian `.md` mana saja yang diperbarui.

## 3. Execution Mode (Step-by-Step Review)
- Kerjakan proyek **secara bertahap per fase** sesuai urutan di `agent/plan.md` (dimulai dari **Phase 1: Figma Design** sebelum coding).
- Untuk **Phase 1 (Figma Design)**, wajib mendesain langsung ke file Figma resmi proyek (`https://www.figma.com/design/U2kbEpfDRWqP9rvpzaQM7q`, File Key: `U2kbEpfDRWqP9rvpzaQM7q`) menggunakan **Figma MCP** (`figma`).
- **JANGAN** melompat ke fase berikutnya sebelum user meninjau dan menyetujui hasil fase saat ini.
- Setelah menyelesaikan satu tugas, segera perbarui checklist di `agent/task.md` (`[ ]` menjadi `[x]`).
- Jika ada file atau fungsi yang mulai terlalu panjang/kompleks, beri tahu user agar bisa di-refactor secara modular.
