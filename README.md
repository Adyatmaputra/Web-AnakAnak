# Taman Pintar

**Taman Pintar** adalah website edukasi anak (usia 4–6 tahun) responsif bertema taman cerah dengan konsep **1 Tema Besar, 3 Mini-Games**. Proyek ini dibangun dengan arsitektur *multi-page* menggunakan **HTML5, Tailwind CSS CLI (`css/output.css`) + `css/custom.css`, dan Vanilla JavaScript (`defer`)** tanpa framework JS eksternal.

---

## Tentang Website Ini

Taman Pintar dirancang untuk membantu anak-anak belajar sambil bermain dengan tampilan kartun 2D yang ramah anak, tombol 3D berukuran besar, serta efek suara ceria.

### 3 Mini-Games yang Tersedia

1. **Matematika Seru! (`html/matematika.html`)**
   - Latihan penjumlahan dan pengurangan acak (angka 1–10, tanpa hasil minus) dengan **3 variasi buah** (Apel, Jeruk, Pisang).
   - Dilengkapi 3 pilihan jawaban unik berukuran besar, penguncian anti-spam klik, skor bintang tersimpan (`localStorage`), animasi konfeti saat benar, getar halus saat salah, dan modal perayaan setiap **5 soal benar** (*"Hore! Kamu Hebat!"*).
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
│   ├── input.css       # Entry point Tailwind CSS v4
│   ├── output.css      # Hasil build statis Tailwind CLI (siap offline/GitHub Pages)
│   └── custom.css      # Background taman, tombol 3D, @keyframes animasi, & kanvas 2-layer
├── js/
│   ├── backdrop.js     # Komponen dekorasi taman reusable (matahari, awan, bukit, bunga)
│   ├── storage.js      # Helper localStorage (stars, muted, & bahasa lang)
│   ├── audio.js        # Efek suara Web Audio API & kontrol mute/unmute global
│   ├── matematika.js   # Logika soal campur (+ / -), sesi 5 soal, & konfeti
│   ├── abjad.js        # Data 26 huruf A-Z dua bahasa (ID/EN), Belajar, Pop-up Games, & Web Speech API
│   └── mewarnai.js     # Logika kanvas 2-layer, Undo 1 langkah, resize-safe, & unduh PNG
├── package.json        # Konfigurasi Tailwind CSS CLI (dev:css & build:css)
└── penjelasan.md       # Catatan penjelasan kode per file
```

---

## Cara Menjalankan

1. Clone atau unduh repositori ini.
2. Buka langsung file `index.html` di browser modern (Chrome, Safari, Firefox, Edge), atau jalankan dengan *local server* pilihan Anda (`css/output.css` sudah tersedia tanpa perlu build).
3. *(Opsional untuk pengembangan CSS Tailwind)* Jalankan `npm install`, lalu `npm run dev:css` (mode watch) atau `npm run build:css` (minify).

---

## Pengembangan Selanjutnya

- Mengganti aset SVG *dummy/placeholder* di `assets/images/` dengan ilustrasi PNG/JPG final hasil ekspor dari Figma (`https://www.figma.com/design/U2kbEpfDRWqP9rvpzaQM7q`).
- Menambahkan *Fill Bucket* (ember cat), rekaman *voice-over* natural, dan level kesulitan lanjutan di Matematika Seru!.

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
