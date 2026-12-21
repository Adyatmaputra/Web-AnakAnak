# Taman Pintar

**Taman Pintar** adalah website edukasi anak (usia 4–6 tahun) responsif bertema taman cerah dengan konsep **1 Tema Besar, 3 Mini-Games**. Proyek ini dibangun dengan arsitektur *multi-page* menggunakan **HTML5, CSS Native murni modular (`css/global.css` + CSS per halaman), dan Vanilla JavaScript (`defer`)** tanpa framework CSS/JS eksternal dan 100% *zero-build*.

---

## Tentang Website Ini

Taman Pintar dirancang untuk membantu anak-anak belajar sambil bermain dengan tampilan kartun 2D yang ramah anak, tombol 3D berukuran besar, serta efek suara ceria.

### 3 Mini-Games yang Tersedia

1. **Matematika Seru! (`html/matematika.html`)**
   - **4 level bertahap ramah anak (4–6 tahun):** `L1: Hitung Buah` (`1–10`), `L2: Tambah (+)` (`1–5 + 1–5`), `L3: Kurang (−)` dengan visual buah diambil/dicoret lembut tanpa hasil minus, dan `L4: Campur (+ & −)` menggunakan **3 variasi buah** (Apel, Jeruk, Pisang).
   - Dilengkapi **narator suara soal** (*Web Speech API `id-ID`*) + tombol speaker ulang, 3 pilihan jawaban unik berukuran besar, penguncian anti-spam klik, **skor bintang terpadu** (`localStorage` bersama Kuis Abjad & tampil di Home), animasi konfeti saat benar, getar halus saat salah, dan modal perayaan setiap **5 soal benar** (*Lanjut Level Berikutnya* / *Main Lagi* / *Kembali ke Home*).
2. **Belajar Abjad A–Z (`html/abjad.html`)**
   - Mendukung **2 bahasa (`🇮🇩 Indonesia` & `🇬🇧 English`)** yang bisa diganti langsung di halaman game, lengkap dengan padanan bahasa pasangannya di Mode Belajar maupun Kuis Pilih Gambar (`A untuk Apel (Apple)` / `A is for Apple (Apel)`).
   - Memiliki **2 tombol utama**: **📖 Belajar** (flashcard A–Z + bar navigasi huruf) dan **🎮 Games** yang membuka pop-up pilihan permainan (**🎯 Pilih Gambar** & **✏️ Tebak Kata** dengan keyboard adaptif & validasi tombol **Lanjut** wajib jawab dulu).
   - Pelafalan otomatis (`id-ID` & `en-US`) via **Web Speech API** dengan fallback aman, serta modal perayaan setiap **5 soal benar** (*Main Lagi* / *Pilih Game Lain*).
3. **Mewarnai Gambar (`html/mewarnai.html`)**
   - Kanvas mewarnai 2-layer (`<canvas>` + overlay sketsa dengan `mix-blend-mode: multiply`) agar garis sketsa hitam-putih tidak tertimpa warna.
   - Mendukung mouse dan sentuhan layar (*Pointer Events*, `touch-action: none`), penanganan resize/rotasi layar, pilihan 4 sketsa (Kucing, Apel, Mobil, Dino), kuas, penghapus, **Undo (1 langkah)**, 3 ukuran kuas, palet 8 warna cerah, tombol Reset, dan Simpan PNG.

---

## Struktur Proyek

```text
Web-AnakAnak/
├── docs/               # PRD, tech stack, design system, & coding rules
├── agent/              # Panduan agent, roadmap (plan.md), & checklist (task.md)
├── index.html          # Halaman utama (Home) dengan 3 kartu menu game
├── html/
│   ├── matematika.html # Halaman game Matematika Seru!
│   ├── abjad.html      # Halaman game Belajar Abjad A-Z
│   └── mewarnai.html   # Halaman game Mewarnai Gambar
├── assets/
│   └── images/         # Aset PNG/SVG (maskot/*, dekorasi/*, objek-math/*, sketsa/*, abjad/indonesia/* & abjad/english/*)
├── css/
│   ├── global.css      # Stylesheet bersama (reset, :root, background taman, tombol 3D, modal, & animasi)
│   ├── index.css       # Gaya khusus halaman Home (index.html)
│   ├── matematika.css  # Gaya khusus halaman Matematika Seru! (html/matematika.html)
│   ├── abjad.css       # Gaya khusus halaman Belajar Abjad A-Z (html/abjad.html)
│   └── mewarnai.css    # Gaya khusus halaman Mewarnai Gambar & kanvas 2-layer (html/mewarnai.html)
├── js/
│   ├── backdrop.js     # Komponen dekorasi taman reusable (matahari, awan, bukit, bunga)
│   ├── storage.js      # Helper localStorage (stars terpadu, muted, level Matematika, & bahasa lang)
│   ├── audio.js        # Efek suara Web Audio API & kontrol mute/unmute global
│   ├── matematika.js   # 4 level bertahap (Hitung, +, − visual coret, Campur), narator suara soal, sesi 5 soal, & konfeti
│   ├── abjad.js        # Data 26 huruf A-Z dua bahasa (ID/EN), Belajar, Pop-up Games, & Web Speech API
│   └── mewarnai.js     # Logika kanvas 2-layer, Undo 1 langkah, resize-safe, & unduh PNG
└── penjelasan.md       # Catatan penjelasan kode per file
```

---

## Cara Menjalankan

1. Clone atau unduh repositori ini.
2. Buka langsung file `index.html` di browser modern (Chrome, Safari, Firefox, Edge), atau jalankan dengan *local server* pilihan Anda — **tidak perlu build step** setelah migrasi CSS Native selesai.

---

## Pengembangan Selanjutnya

- Menambahkan fitur *Fill Bucket* (ember cat) dan pilihan sketsa baru di **Mewarnai Gambar**.
- Menambahkan rekaman *voice-over* natural berbahasa Indonesia & Inggris untuk pelafalan kata dan narasi soal.

---

## Panduan Git Tim (Clone, Pull, & Push per Branch)

Repositori ini memiliki **4 branch**: `main`, `adi`, `einn`, dan `andra`.  
**Aturan penting:** Setiap anggota tim **wajib bekerja dan melakukan `push` di branch masing-masing** (`adi`, `einn`, atau `andra`), **jangan langsung `push` ke `main`**.

### 1. Clone Repositori (Pertama Kali)
```bash
git clone https://github.com/Adyatmaputra/Web-AnakAnak.git
cd Web-AnakAnak
```

### 2. Masuk ke Branch Masing-Masing
Ambil daftar branch dari GitHub, lalu pindah ke branch milikmu (ganti `<nama-branch>` dengan `adi`, `einn`, atau `andra`):
```bash
git fetch origin
git checkout <nama-branch>
```
*(Jika branch belum ada di GitHub, buat dari `main` dengan `git checkout -b <nama-branch>`).*

### 3. Pull Update Terbaru Sebelum Mulai Kerja
Selalu tarik update terbaru dari `main` atau branch kamu sebelum mengedit kode agar tidak terjadi konflik:
```bash
git pull origin <nama-branch>
# Opsional: ambil pembaruan terbaru dari main
git pull origin main
```

### 4. Simpan & Push ke Branch Masing-Masing
Setelah selesai mengubah kode, commit dan push **hanya ke branch kamu sendiri**:
```bash
git add .
git commit -m "feat: deskripsi singkat perubahanmu"
git push -u origin <nama-branch>
```

Contoh untuk masing-masing anggota:
- **Adi:** `git push origin adi`
- **Einn:** `git push origin einn`
- **Andra:** `git push origin andra`
