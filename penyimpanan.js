/* Penyimpanan lokal portal (pengganti db-sync.js / WordPress). Dimuat SEBELUM app.js.
   Semua data disimpan di localStorage peramban ini; login memakai akun yang dibuat di portal itu sendiri
   (akun pertama otomatis menjadi Admin). Data awal dari data-awal.js dimuat sekali. */
(function () {
  'use strict';
  const VER = 'gpm_seed_v1';
  try {
    if (!localStorage.getItem(VER) && window.GPM_DATA_AWAL) {
      Object.keys(window.GPM_DATA_AWAL).forEach(function (k) {
        if (localStorage.getItem(k) === null) localStorage.setItem(k, window.GPM_DATA_AWAL[k]);
      });
      localStorage.setItem(VER, '1');
    }
  } catch (e) {
    console.warn('[penyimpanan] localStorage tidak tersedia / penuh:', e.message || e);
  }

  /* Cadangan manual: window.gpmEkspor() mengunduh semua data; window.gpmImpor(file) memulihkan. */
  window.gpmEkspor = function () {
    const out = {};
    Object.keys(localStorage).forEach(function (k) { if (/^gpm_[a-z0-9_]+$/.test(k) && k !== 'gpm_sid' && k !== 'gpm_lock') out[k] = localStorage.getItem(k); });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
    a.download = 'cadangan-gpm-tihulale-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
  };
  window.gpmImpor = function (file) {
    const r = new FileReader();
    r.onload = function () {
      try { const o = JSON.parse(r.result); Object.keys(o).forEach(function (k) { if (/^gpm_[a-z0-9_]+$/.test(k)) localStorage.setItem(k, o[k]); }); location.reload(); }
      catch (e) { alert('Berkas cadangan tidak valid.'); }
    };
    r.readAsText(file);
  };
})();
