# Coding Rules & Engineering Principles — Taman Pintar

## 1. Strict Separation of Concerns
- **DILARANG** menulis tag `<style>` atau atribut `style="..."` statis di dalam file HTML.
- **DILARANG** menulis tag `<script>` inline atau event handler inline (`onclick="..."`) di dalam HTML. Semua logika aplikasi wajib menggunakan `<script defer src="js/...">` (untuk `index.html`) atau `<script defer src="../js/...">` (untuk `html/*.html`) dan `addEventListener` di file `.js`.
- `index.html` (di root) khusus untuk halaman Home; setiap mini-game wajib di file HTML (`html/`), CSS (`css/`), dan JS (`js/`) terpisah, menggunakan **CSS Native murni modular** (`css/global.css` + CSS khusus halaman seperti `css/index.css`, `css/abjad.css`, `css/matematika.css`, `css/mewarnai.css`) tanpa Tailwind CSS / framework CSS eksternal.

## 2. Language & Naming Conventions
- **Penamaan kode & komentar:** Nama variabel, fungsi, dan class custom CSS wajib menggunakan Bahasa Inggris, sedangkan **komentar kode (HTML, CSS, dan JS) wajib menggunakan Bahasa Indonesia** yang singkat dan jelas.
- **Teks UI (konten yang dilihat anak):** Bahasa Indonesia (dan kata bahasa Inggris pada game Abjad A–Z saat mode `🇬🇧 English` dipilih).
- **JavaScript:** Gunakan `camelCase` untuk variabel/fungsi, `UPPER_SNAKE_CASE` untuk konstanta, dan wajib `const`/`let` (dilarang `var`).
- **CSS (`css/*.css`):** Gunakan `kebab-case` semantik yang deskriptif dan terstruktur (misal: `.btn-3d`, `.garden-bg`, `.canvas-wrapper`, `.home-menu-grid`). Hindari menumpuk class utility seperti Tailwind di HTML/JS.

## 3. Programming Principles
- **KISS (Keep It Simple, Stupid):** Hindari abstraksi berlebihan. Tulis logika yang lugas dan mudah dibaca.
- **DRY (Don't Repeat Yourself):** Kode yang dipakai lintas halaman (seperti `localStorage` dan efek audio) wajib ditaruh di `js/storage.js` dan `js/audio.js`. Styling bersama ditaruh di `css/global.css`, sedangkan styling spesifik halaman ditaruh di `css/<halaman>.css`.
- **Single Responsibility:** Pisahkan fungsi logika (misal: `generateMathQuestion()`) dengan fungsi manipulasi DOM (misal: `renderQuestion()`).
- **Komentar Kode yang Jelas & Terstruktur:** Setiap membuat kode (HTML, CSS, maupun JS), wajib berikan komentar **berbahasa Indonesia** yang mudah dibaca agar langsung terlihat bagian tersebut untuk **section HTML mana**, **komponen/halaman CSS siapa**, atau **fungsi JS apa**.
- **Accessibility & Touch Safety:** Pastikan kanvas memiliki `touch-action: none` dan semua tombol interaktif menggunakan elemen `<button>` atau `<a>` yang semantik.
