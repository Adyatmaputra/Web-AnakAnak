# Product Requirements Document (PRD) — Taman Pintar

## 1. Product Overview
**Taman Pintar** adalah website edukasi interaktif untuk anak usia **Balita / TK (4–6 tahun)** dengan konsep **1 Tema Besar, 3 Mini-Games**. Website ini menggabungkan latihan logika dasar, pengenalan bahasa Inggris, dan kreativitas dalam satu tampilan yang ramah anak, minim teks, dan responsif di desktop maupun mobile.

## 2. Target Pengguna
- **Usia:** 4–6 tahun (Balita & TK).
- **Karakteristik:** Rentang perhatian pendek, motorik halus masih berkembang (butuh tombol besar), belum lancar membaca (butuh visual & audio dominan).

## 3. Fitur Utama & Alur Pengguna

### A. Halaman Utama (`index.html`)
- Menampilkan logo **TAMAN PINTAR**, maskot Dino di rumput, **badge Total Bintang terpadu** + tombol **Mute/Unmute** (kanan atas), dan **3 kartu menu besar**:
  1. **Matematika Seru!** (Singa — Merah/Oranye)
  2. **Belajar Abjad A–Z** (Kelinci — Biru/Ungu)
  3. **Mewarnai Gambar** (Gajah — Hijau)

### B. Mini-Game 1: Matematika Seru! (`matematika.html`)
- **Mekanik (4 Level Bertahap Ramah Usia 4–6 Tahun):**
  1. **Level 1 (`🍎 Hitung`):** Menghitung langsung jumlah buah (`1–10`) dalam 1 kotak visual.
  2. **Level 2 (`➕ Tambah`):** Penjumlahan sederhana (`1–5 + 1–5`, hasil `2–10`).
  3. **Level 3 (`➖ Kurang`):** Pengurangan sederhana (`2–10`, tidak pernah minus) dengan **visual buah yang diambil diberi tanda redup + coret `✕`** agar anak mudah menghitung sisanya.
  4. **Level 4 (`🎲 Campur`):** Campuran acak penjumlahan (`+`) dan pengurangan (`−`) tanpa hasil minus.
- **Narator Suara Soal:** Menggunakan **Web Speech API (`id-ID`)** dengan fallback aman + tombol **🔊 Dengar Soal** untuk membacakan soal, pujian saat benar, dan ajakan lembut saat salah.
- **Visual:** Soal ditampilkan secara acak menggunakan **3 variasi objek buah** (**Apel, Jeruk, dan Pisang**) agar anak bisa menghitung langsung dari gambar.
- **Interaksi & Edge Cases:**
  - 3 tombol pilihan jawaban besar bergaya 3D dengan **3 angka unik** (tidak kembar) dan tidak bernilai negatif.
  - **Anti-spam klik:** Semua tombol jawaban dikunci (*disabled*) sementara saat animasi/feedback berjalan agar skor bintang tidak bertambah ganda.
- **Feedback & Penutup Sesi:**
  - Benar: +1 bintang (tersimpan di `localStorage` terpadu), animasi perayaan/konfeti ringan, bunyi ceria + pujian narator, lalu otomatis lanjut ke soal berikutnya.
  - Salah: Tombol bergetar halus (`shake`) tanpa pesan galak.
  - **Penutup sesi:** Setiap **5 soal benar**, tampilkan layar/modal perayaan singkat (*"Hore! Kamu Hebat!"*) dengan tombol **Lanjut Level Berikutnya** (pada Level 1–3), **Main Lagi**, dan **Kembali ke Home**.

### C. Mini-Game 2: Belajar Abjad A–Z (`abjad.html`)
Dilengkapi **toggle pemilih bahasa (`🇮🇩 Indonesia` / `🇬🇧 English`)** serta **2 tombol utama** di bagian atas kartu: **`📖 Belajar`** dan **`🎮 Games`**:
1. **Mode Belajar (`📖 Belajar`):**
   - Flashcard interaktif untuk 26 huruf (A–Z) berisi huruf kapital besar, ilustrasi objek, teks sesuai bahasa aktif beserta padanan bahasa pasangannya (`A untuk Apel` + `(Apple)` pada mode Indonesia, atau `A is for Apple` + `(Apel)` pada mode Inggris), dan tombol **Speaker** kuning.
   - Bar deretan huruf warna-warni di bagian bawah lengkap dengan tombol panah kiri/kanan.
2. **Pop-up Pilih Permainan (`🎮 Games`):**
   - Menekan tombol **`🎮 Games`** akan membuka **pop-up/modal pilih permainan** (dilengkapi tombol tutup `✕` untuk kembali) dengan 2 kartu pilihan besar:
     - **🎯 Pilih Gambar** — Tebak objek sesuai abjad & kata.
     - **✏️ Tebak Kata** — Ketik kata sesuai gambar.
3. **Kuis 1 (`🎯 Pilih Gambar` — Tebak Objek sesuai Abjad & Kata):**
   - Menampilkan huruf, kata sesuai bahasa aktif beserta padanan bahasa pasangannya (`A – Apel (Apple)` pada mode Indonesia, atau `A – Apple (Apel)` pada mode Inggris), serta tombol **Dengarkan Kata**.
   - Anak memilih **1 dari 3 gambar objek** yang sesuai (gambar bersih tanpa label teks di bawahnya).
   - Benar: +1 bintang, pop-up berhasil, suara *"Hebat!"* (`id-ID`) atau *"Great job!"* (`en-US`) (menunggu narator selesai bicara sebelum lanjut). Salah: getar halus & pop-up lembut.
4. **Kuis 2 (`✏️ Tebak Kata` — Ketik Kata sesuai Gambar):**
   - Menampilkan gambar objek secara acak beserta huruf pertama sebagai petunjuk dan kotak huruf kosong sesuai bahasa aktif (kosakata Indonesia atau Inggris).
   - Anak mengetik huruf yang sesuai menggunakan **keyboard di layar** (HP/tablet) atau **keyboard fisik** (laptop/PC), dilengkapi tombol **Bantuan** dan **Lanjut** *(tombol **Lanjut** di Kuis 1 maupun Kuis 2 tidak bisa melewati soal sebelum anak menjawab dengan benar, dan akan menampilkan pengingat ramah untuk menjawab terlebih dahulu)*.
- **Penutup Sesi Kuis Abjad:** Pada mode kuis (**Pilih Gambar** maupun **Tebak Kata**), setiap **5 soal benar** (maksimal 5 soal per sesi, sama seperti Matematika), tampilkan layar/modal perayaan singkat (*"Hore! Kamu Hebat!"*) lengkap dengan total bintang kuis, tombol **Main Lagi**, dan tombol **Pilih Game Lain** (membuka kembali pop-up pilih permainan).
- **Sinkronisasi Bahasa Penuh (Belajar & Games):** Jika toggle berada di **`🇮🇩 Indonesia`**, maka Mode Belajar, pop-up pilih game, soal & kosakata pada **Pilih Gambar** maupun **Tebak Kata**, serta suara narator (`id-ID`) seluruhnya menggunakan Bahasa Indonesia; begitu pula sebaliknya saat toggle berada di **`🇬🇧 English`** (`en-US`). Mengubah toggle bahasa saat berada di dalam game akan langsung memperbarui/memulai ulang soal sesuai bahasa yang dipilih.
- **Audio & Fallback:** Pelafalan otomatis menggunakan **Web Speech API** (`id-ID` untuk mode Indonesia, `en-US` untuk mode Inggris) saat mode/huruf dibuka atau tombol speaker ditekan. Jika browser tidak mendukung `speechSynthesis` atau suara bahasa terkait tidak tersedia, aplikasi tetap berjalan mulus tanpa error di console.

### D. Mini-Game 3: Mewarnai Gambar (`mewarnai.html`)
- **Mekanik:** Mewarnai bebas menggunakan **Teknik 2 Layer** (`<canvas>` di bawah, gambar sketsa garis hitam di atas dengan `mix-blend-mode: multiply` dan `pointer-events: none`).
- **Alat:**
  - **Pilih Sketsa (Kiri):** Minimal 4 sketsa line-art (Kucing, Apel, Mobil, Dino).
  - **Alat Gambar (Kanan):** Mode Kuas, Mode Penghapus (menghapus ke putih tanpa merusak garis sketsa), **3 ukuran kuas** (Kecil, Sedang, Besar), serta tombol **Undo (1 langkah)** untuk membatalkan coretan terakhir.
  - **Palet Warna (Bawah):** Minimal 8 warna cerah bulat besar dengan indikator aktif.
  - **Aksi (Header Kanan):** Tombol **Reset Kanvas** dan **Download PNG** (menggabungkan kanvas + sketsa menjadi 1 gambar utuh).
- **Stabilitas Layar:** Mendukung perubahan ukuran (*resize*) maupun rotasi layar tanpa membuat koordinat kuas melenceng atau menghapus coretan yang sudah ada.

## 4. Persistensi Data (`localStorage`)
- `tamanPintar_muted`: Menyimpan status suara (`true`/`false`) agar konsisten saat berpindah halaman.
- `tamanPintar_stars`: Menyimpan **total bintang terpadu** yang dikumpulkan anak dari **Matematika Seru!** dan **Kuis Belajar Abjad A–Z** (tampil di Home, Matematika, dan Abjad).
- `tamanPintar_lang`: Menyimpan preferensi bahasa game Abjad (`'id'` / `'en'`).
- `tamanPintar_mathLevel`: Menyimpan level terakhir game Matematika Seru (`'count'` / `'add'` / `'sub'` / `'mix'`).
