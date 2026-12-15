/* ==========================================================================
   Taman Pintar - Komponen Dekorasi Latar Taman Reusable (js/backdrop.js)
   Tujuan: Merender otomatis elemen dekorasi taman (matahari, awan, bukit,
           dan bunga) dari file SVG terpisah di assets/images/dekorasi/
           ke wadah [data-garden-backdrop] pada seluruh halaman.
   ========================================================================== */
(function () {
  // Lokasi folder aset SVG dekorasi taman (menyesuaikan root index.html maupun subfolder html/)
  const isInHtmlFolder = window.location.pathname.includes('/html/');
  const DECOR_BASE_PATH = isInHtmlFolder
    ? '../assets/images/dekorasi'
    : 'assets/images/dekorasi';

  /**
   * Membuat elemen <img> dekorasi dengan alt kosong karena bersifat hiasan.
   * @param {string} fileName - Nama file SVG di folder dekorasi
   * @param {string} className - Class CSS untuk posisi & animasi
   * @returns {HTMLImageElement}
   */
  function createDecorImage(fileName, className) {
    const img = document.createElement('img');
    img.src = `${DECOR_BASE_PATH}/${fileName}`;
    img.alt = '';
    img.className = className;
    img.decoding = 'async';
    return img;
  }

  /**
   * Mengisi elemen wadah [data-garden-backdrop] dengan seluruh dekorasi taman.
   * Dipanggil otomatis di Home, Matematika, Abjad, dan Mewarnai.
   */
  function mountGardenBackdrop() {
    const containers = document.querySelectorAll('[data-garden-backdrop]');
    if (!containers.length) return;

    containers.forEach((container) => {
      // Hindari duplikasi bila backdrop sudah pernah dirender
      if (container.childElementCount > 0) return;

      const fragment = document.createDocumentFragment();

      // Matahari bersinar & 2 awan melayang
      fragment.appendChild(createDecorImage('sun.svg', 'garden-sun'));
      fragment.appendChild(createDecorImage('cloud.svg', 'garden-cloud garden-cloud-1'));
      fragment.appendChild(createDecorImage('cloud.svg', 'garden-cloud garden-cloud-2'));

      // Wadah bukit rumput melengkung & 2 bunga hias kiri/kanan
      const hillsWrapper = document.createElement('div');
      hillsWrapper.className = 'garden-hills';
      hillsWrapper.appendChild(createDecorImage('hills.svg', 'garden-hills-svg'));
      hillsWrapper.appendChild(createDecorImage('flower.svg', 'garden-flower garden-flower-left'));
      hillsWrapper.appendChild(createDecorImage('flower.svg', 'garden-flower garden-flower-right'));

      fragment.appendChild(hillsWrapper);
      container.appendChild(fragment);
    });
  }

  document.addEventListener('DOMContentLoaded', mountGardenBackdrop);
})();
