/* ==========================================================================
   Taman Pintar - Logika Studio Mewarnai Gambar 2-Layer (js/mewarnai.js)
   Tujuan: Mengelola kanvas mewarnai 2-layer (<canvas> + overlay sketsa),
           Pointer Events (mouse & touch), pemetaan koordinat aman saat
           resize/rotasi layar, mode Kuas/Penghapus, Undo (1 langkah),
           3 ukuran kuas, palet 8 warna, Reset, dan unduh gabungan PNG.
   ========================================================================== */
(function () {
  // Konstanta resolusi internal tetap agar coretan tidak hilang saat layar di-resize/rotasi
  const CANVAS_SIZE = 800;
  const BACKGROUND_COLOR = '#FFFFFF';

  // Status aktif alat mewarnai
  let activeTool = 'brush'; // 'brush' atau 'eraser'
  let activeColor = '#FF3B30';
  let activeBrushSize = 24;
  let activeSketchName = 'kucing';

  // Status menggambar & snapshot Undo (1 langkah)
  let isDrawing = false;
  let activePointerId = null;
  let lastPoint = null;
  let undoSnapshot = null;
  let statusTimer = null;

  // Referensi elemen DOM & konteks kanvas 2D
  const dom = {};
  let ctx = null;

  /* ------------------------------------------------------------------------
     1. Helper Kanvas, Koordinat Aman Resize, & Snapshot Undo (1 Langkah)
     ------------------------------------------------------------------------ */

  /**
   * Menampilkan pesan notifikasi singkat di bawah kanvas lalu menghilangkannya.
   * @param {string} message
   */
  function showStatusMessage(message) {
    if (!dom.statusText) return;
    dom.statusText.textContent = message;
    if (statusTimer) window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      dom.statusText.textContent = '';
    }, 2400);
  }

  /**
   * Mengisi seluruh kanvas lapisan bawah dengan warna putih bersih (#FFFFFF).
   */
  function fillCanvasWhite() {
    if (!ctx) return;
    ctx.save();
    ctx.fillStyle = BACKGROUND_COLOR;
    ctx.fillRect(0, 0, dom.canvas.width, dom.canvas.height);
    ctx.restore();
  }

  /**
   * Memperbarui status aktif/nonaktif tombol Undo berdasarkan ketersediaan snapshot.
   */
  function syncUndoButton() {
    if (!dom.undoBtn) return;
    dom.undoBtn.disabled = !undoSnapshot;
  }

  /**
   * Menyimpan snapshot ImageData saat ini sebelum goresan baru atau Reset
   * untuk mendukung fitur Undo 1 langkah.
   */
  function saveUndoSnapshot() {
    if (!ctx) return;
    try {
      undoSnapshot = ctx.getImageData(0, 0, dom.canvas.width, dom.canvas.height);
    } catch (error) {
      undoSnapshot = null;
    }
    syncUndoButton();
  }

  /**
   * Memetakan koordinat pointer (mouse/sentuhan) ke koordinat resolusi kanvas
   * menggunakan rasio lebar & tinggi aktual agar akurat di semua ukuran/rotasi layar.
   * @param {PointerEvent} event
   * @returns {{ x: number, y: number }}
   */
  function getCanvasCoordinates(event) {
    const rect = dom.canvas.getBoundingClientRect();
    const scaleX = dom.canvas.width / (rect.width || 1);
    const scaleY = dom.canvas.height / (rect.height || 1);
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  /**
   * Mengembalikan warna & lebar goresan sesuai alat aktif (Kuas atau Penghapus).
   * @returns {{ color: string, width: number }}
   */
  function getStrokeStyle() {
    if (activeTool === 'eraser') {
      return {
        color: BACKGROUND_COLOR,
        width: Math.round(activeBrushSize * 1.35),
      };
    }
    return {
      color: activeColor,
      width: activeBrushSize,
    };
  }

  /* ------------------------------------------------------------------------
     2. Event Menggambar dengan Pointer Events (Mouse, Touch, & Stylus)
     ------------------------------------------------------------------------ */

  /**
   * Memulai goresan baru pada kanvas dan menggambar titik awal (mendukung tap tunggal).
   * @param {PointerEvent} event
   */
  function handlePointerDown(event) {
    // Hanya terima klik kiri untuk mouse; sentuhan jari/stylus selalu diizinkan
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (isDrawing) return;

    event.preventDefault();
    saveUndoSnapshot();

    isDrawing = true;
    activePointerId = event.pointerId;
    if (dom.canvas.setPointerCapture) {
      try {
        dom.canvas.setPointerCapture(event.pointerId);
      } catch (error) {
        // Abaikan jika browser tidak mengizinkan pointer capture
      }
    }

    const point = getCanvasCoordinates(event);
    const style = getStrokeStyle();
    lastPoint = point;

    // Gambar titik bulat di posisi awal agar ketukan singkat tetap mewarnai
    ctx.save();
    ctx.fillStyle = style.color;
    ctx.beginPath();
    ctx.arc(point.x, point.y, style.width / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /**
   * Melanjutkan goresan mulus mengikuti pergerakan pointer aktif.
   * @param {PointerEvent} event
   */
  function handlePointerMove(event) {
    if (!isDrawing || event.pointerId !== activePointerId) return;
    event.preventDefault();

    const currentPoint = getCanvasCoordinates(event);
    const style = getStrokeStyle();

    ctx.save();
    ctx.strokeStyle = style.color;
    ctx.lineWidth = style.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(currentPoint.x, currentPoint.y);
    ctx.stroke();
    ctx.restore();

    lastPoint = currentPoint;
  }

  /**
   * Mengakhiri goresan saat jari/mouse diangkat atau dibatalkan.
   * @param {PointerEvent} event
   */
  function handlePointerUp(event) {
    if (!isDrawing || event.pointerId !== activePointerId) return;
    isDrawing = false;
    lastPoint = null;
    if (dom.canvas.releasePointerCapture) {
      try {
        dom.canvas.releasePointerCapture(event.pointerId);
      } catch (error) {
        // Abaikan jika capture sudah lepas
      }
    }
    activePointerId = null;
  }

  /* ------------------------------------------------------------------------
     3. Kontrol Alat (Kuas, Penghapus, Undo 1x, Ukuran, Palet, Sketsa, Reset)
     ------------------------------------------------------------------------ */

  /**
   * Memperbarui tampilan tombol aktif antara Kuas dan Penghapus.
   * @param {'brush'|'eraser'} tool
   */
  function setActiveTool(tool) {
    activeTool = tool;
    const isBrush = tool === 'brush';

    dom.brushBtn.classList.toggle('btn-blue', isBrush);
    dom.eraserBtn.classList.toggle('btn-blue', !isBrush);
    dom.brushBtn.setAttribute('aria-pressed', String(isBrush));
    dom.eraserBtn.setAttribute('aria-pressed', String(!isBrush));
  }

  /**
   * Memilih warna baru dari palet 8 warna dan otomatis kembali ke mode Kuas.
   * @param {HTMLButtonElement} selectedBtn
   */
  function selectColorSwatch(selectedBtn) {
    const color = selectedBtn.dataset.color;
    if (!color) return;

    activeColor = color;
    setActiveTool('brush');

    dom.colorPalette.querySelectorAll('.color-swatch-btn').forEach((btn) => {
      const active = btn === selectedBtn;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (window.TamanAudio) window.TamanAudio.playPop();
  }

  /**
   * Memilih ukuran kuas (Kecil 12, Sedang 24, atau Besar 42).
   * @param {HTMLButtonElement} selectedBtn
   */
  function selectBrushSize(selectedBtn) {
    const size = Number.parseInt(selectedBtn.dataset.brushSize || '24', 10);
    if (Number.isNaN(size)) return;

    activeBrushSize = size;
    dom.brushSizeList.querySelectorAll('.brush-size-btn').forEach((btn) => {
      const active = btn === selectedBtn;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (window.TamanAudio) window.TamanAudio.playPop();
  }

  /**
   * Mengganti gambar sketsa overlay (Kucing, Apel, Mobil, Dino) dan membersihkan kanvas.
   * @param {HTMLButtonElement} selectedBtn
   */
  function selectSketch(selectedBtn) {
    const sketchSrc = selectedBtn.dataset.sketchSrc;
    const sketchName = selectedBtn.dataset.sketchName || 'gambar';
    if (!sketchSrc) return;

    const isSameSketch = sketchName === activeSketchName;
    activeSketchName = sketchName;

    dom.sketchList.querySelectorAll('.sketch-choice-btn').forEach((btn) => {
      const active = btn === selectedBtn;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    dom.sketchOverlay.src = sketchSrc;
    dom.sketchOverlay.alt = `Garis Sketsa ${sketchName}`;

    if (!isSameSketch) {
      fillCanvasWhite();
      undoSnapshot = null;
      syncUndoButton();
      showStatusMessage(`Sketsa ${sketchName} siap diwarnai! 🎨`);
    }

    if (window.TamanAudio) window.TamanAudio.playSparkle();
  }

  /**
   * Membatalkan 1 langkah coretan terakhir (atau Reset terakhir) memakai snapshot ImageData.
   */
  function handleUndo() {
    if (!undoSnapshot || !ctx) return;
    ctx.putImageData(undoSnapshot, 0, 0);
    undoSnapshot = null;
    syncUndoButton();
    if (window.TamanAudio) window.TamanAudio.playPop();
    showStatusMessage('Coretan terakhir dibatalkan! ↩️');
  }

  /**
   * Membersihkan seluruh warna pada kanvas menjadi putih bersih (bisa di-Undo 1x).
   */
  function handleResetCanvas() {
    saveUndoSnapshot();
    fillCanvasWhite();
    if (window.TamanAudio) window.TamanAudio.playPop();
    showStatusMessage('Kanvas dibersihkan! Siap mewarnai lagi ✨');
  }

  /* ------------------------------------------------------------------------
     4. Ekspor Gabungan Kanvas + Sketsa Menjadi File PNG
     ------------------------------------------------------------------------ */

  /**
   * Memicu unduhan file gambar dari Data URL dengan nama file ramah anak.
   * @param {string} dataUrl
   */
  function triggerPngDownload(dataUrl) {
    const link = document.createElement('a');
    link.download = `taman-pintar-${activeSketchName}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  /**
   * Menggabungkan lapisan warna kanvas bawah dengan garis sketsa lapisan atas
   * pada kanvas offscreen, lalu mengunduhnya sebagai 1 file PNG utuh.
   */
  function handleSavePng() {
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = CANVAS_SIZE;
    exportCanvas.height = CANVAS_SIZE;
    const exportCtx = exportCanvas.getContext('2d');

    // 1. Latar putih + hasil warna dari kanvas utama
    exportCtx.fillStyle = BACKGROUND_COLOR;
    exportCtx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    exportCtx.drawImage(dom.canvas, 0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // 2. Gambar overlay sketsa dengan rasio proporsional (contain) & multiply
    const overlayImg = dom.sketchOverlay;
    if (overlayImg && overlayImg.complete && overlayImg.naturalWidth > 0) {
      const scale = Math.min(
        CANVAS_SIZE / overlayImg.naturalWidth,
        CANVAS_SIZE / overlayImg.naturalHeight
      );
      const drawWidth = overlayImg.naturalWidth * scale;
      const drawHeight = overlayImg.naturalHeight * scale;
      const offsetX = (CANVAS_SIZE - drawWidth) / 2;
      const offsetY = (CANVAS_SIZE - drawHeight) / 2;

      exportCtx.save();
      exportCtx.globalCompositeOperation = 'multiply';
      exportCtx.drawImage(overlayImg, offsetX, offsetY, drawWidth, drawHeight);
      exportCtx.restore();
    }

    try {
      const combinedUrl = exportCanvas.toDataURL('image/png');
      triggerPngDownload(combinedUrl);
      if (window.TamanAudio) window.TamanAudio.playCorrect();
      showStatusMessage('Karyamu berhasil disimpan ke PNG! 🎉');
    } catch (error) {
      // Fallback aman bila browser mode file:/// membatasi ekspor overlay lintas origin
      try {
        const fallbackUrl = dom.canvas.toDataURL('image/png');
        triggerPngDownload(fallbackUrl);
        if (window.TamanAudio) window.TamanAudio.playPop();
        showStatusMessage('Warna berhasil disimpan! (Buka lewat server/GitHub untuk gabung garis sketsa)');
      } catch (innerError) {
        showStatusMessage('Maaf, browser membatasi unduh gambar pada mode file lokal.');
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Inisialisasi DOM & Pendaftaran Event Listener Studio Mewarnai
     ------------------------------------------------------------------------ */

  /**
   * Mengumpulkan semua referensi elemen DOM yang dibutuhkan Studio Mewarnai.
   */
  function cacheDomElements() {
    dom.canvas = document.getElementById('draw-canvas');
    dom.sketchOverlay = document.getElementById('sketch-overlay');
    dom.sketchList = document.getElementById('sketch-list');
    dom.brushBtn = document.getElementById('brush-tool-btn');
    dom.eraserBtn = document.getElementById('eraser-tool-btn');
    dom.undoBtn = document.getElementById('undo-tool-btn');
    dom.brushSizeList = document.getElementById('brush-size-list');
    dom.colorPalette = document.getElementById('color-palette');
    dom.resetBtn = document.getElementById('reset-canvas-btn');
    dom.saveBtn = document.getElementById('save-png-btn');
    dom.statusText = document.getElementById('studio-status-text');
  }

  /**
   * Mendaftarkan seluruh event listener untuk menggambar dan kontrol studio.
   */
  function bindEvents() {
    // Pointer Events pada kanvas (mendukung mouse, sentuhan jari, dan stylus)
    dom.canvas.addEventListener('pointerdown', handlePointerDown);
    dom.canvas.addEventListener('pointermove', handlePointerMove);
    dom.canvas.addEventListener('pointerup', handlePointerUp);
    dom.canvas.addEventListener('pointercancel', handlePointerUp);

    // Alat Kuas, Penghapus, & Undo 1 langkah
    dom.brushBtn.addEventListener('click', () => {
      setActiveTool('brush');
      if (window.TamanAudio) window.TamanAudio.playPop();
    });
    dom.eraserBtn.addEventListener('click', () => {
      setActiveTool('eraser');
      if (window.TamanAudio) window.TamanAudio.playPop();
    });
    dom.undoBtn.addEventListener('click', handleUndo);

    // 3 Ukuran kuas
    dom.brushSizeList.querySelectorAll('.brush-size-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectBrushSize(btn));
    });

    // Palet 8 warna cerah
    dom.colorPalette.querySelectorAll('.color-swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectColorSwatch(btn));
    });

    // Pilihan 4 sketsa line-art
    dom.sketchList.querySelectorAll('.sketch-choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectSketch(btn));
    });

    // Tombol Reset & Simpan PNG
    dom.resetBtn.addEventListener('click', handleResetCanvas);
    dom.saveBtn.addEventListener('click', handleSavePng);
  }

  /**
   * Titik masuk utama saat DOM Studio Mewarnai Gambar selesai dimuat.
   */
  function initColoringStudio() {
    cacheDomElements();
    if (!dom.canvas) return;

    dom.canvas.width = CANVAS_SIZE;
    dom.canvas.height = CANVAS_SIZE;
    ctx = dom.canvas.getContext('2d', { willReadFrequently: true });

    fillCanvasWhite();
    syncUndoButton();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', initColoringStudio);
})();
