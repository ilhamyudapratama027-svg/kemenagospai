/* ==========================================================
   KEMENAG OSPAI - FRONT-END VERSI 1.0
   Konten di bawah masih berupa CONTOH. Ganti dengan data resmi
   setelah memperoleh persetujuan pengurus Kementerian Keagamaan.
   ========================================================== */

const agendaData = [
  {
    id: 'agenda-1',
    title: 'Nama Kegiatan Kajian',
    dateNumber: '--',
    dateMonth: 'TANGGAL',
    dateLabel: 'Isi tanggal kegiatan',
    time: 'Isi waktu',
    place: 'Isi lokasi',
    category: 'kajian',
    categoryLabel: 'Kajian',
    description: 'Tuliskan tema kajian, pemateri, sasaran peserta, serta keterangan kegiatan pada bagian ini.'
  },
  {
    id: 'agenda-2',
    title: 'Nama Kegiatan Ibadah',
    dateNumber: '--',
    dateMonth: 'TANGGAL',
    dateLabel: 'Isi tanggal kegiatan',
    time: 'Isi waktu',
    place: 'Isi lokasi',
    category: 'ibadah',
    categoryLabel: 'Ibadah',
    description: 'Tambahkan informasi pelaksanaan kegiatan ibadah, perlengkapan yang perlu disiapkan, dan ketentuan bagi peserta.'
  },
  {
    id: 'agenda-3',
    title: 'Nama Peringatan Hari Besar Islam',
    dateNumber: '--',
    dateMonth: 'TANGGAL',
    dateLabel: 'Isi tanggal kegiatan',
    time: 'Isi waktu',
    place: 'Isi lokasi',
    category: 'peringatan',
    categoryLabel: 'Peringatan',
    description: 'Masukkan ringkasan rangkaian acara, penanggung jawab, dan informasi penting lain yang perlu diketahui santri.'
  }
];

const newsData = [
  {
    id: 'news-1',
    title: 'Publikasi Kegiatan Kementerian Keagamaan',
    category: 'Kegiatan',
    date: 'Tanggal publikasi',
    symbol: '۞',
    tone: '',
    excerpt: 'Gunakan bagian ini untuk menceritakan pelaksanaan kegiatan, tujuan, peserta, dan hasil yang ingin disampaikan kepada seluruh santri.',
    body: 'Ini adalah konten contoh untuk berita Kemenag OSPAI. Ganti judul, tanggal, ringkasan, dan isi berita dengan informasi yang telah diperiksa serta disetujui oleh pengurus. Berita yang dipublikasikan sebaiknya memuat unsur apa, siapa, kapan, di mana, mengapa, dan bagaimana.'
  },
  {
    id: 'news-2',
    title: 'Pengumuman dan Informasi untuk Santri',
    category: 'Pengumuman',
    date: 'Tanggal publikasi',
    symbol: '✦',
    tone: 'art-tone-2',
    excerpt: 'Sampaikan pengumuman dengan bahasa yang jelas, sertakan waktu, tempat, pihak yang dituju, dan tindak lanjut yang diperlukan.',
    body: 'Ini adalah konten contoh pengumuman. Pastikan informasi yang dipasang bersumber dari pengurus berwenang. Cantumkan batas waktu, lokasi, kontak penanggung jawab, atau ketentuan lain apabila diperlukan.'
  },
  {
    id: 'news-3',
    title: 'Catatan dan Kabar dari Kegiatan Santri',
    category: 'Publikasi',
    date: 'Tanggal publikasi',
    symbol: '☼',
    tone: 'art-tone-3',
    excerpt: 'Dokumentasikan cerita dan pembelajaran dari kegiatan sebagai rekam jejak organisasi yang dapat dibaca kembali.',
    body: 'Ini adalah konten contoh publikasi. Konten final dapat memuat laporan ringkas kegiatan, dokumentasi foto, apresiasi, dan catatan evaluasi yang memang layak dibagikan kepada publik internal.'
  }
];

const programData = [
  {
    number: '01',
    icon: 'icon-book',
    title: 'Pembinaan Keagamaan',
    description: 'Ruang untuk menjelaskan program pembinaan, penguatan pemahaman, dan pembiasaan nilai-nilai keagamaan.',
    status: 'CONTOH KATEGORI PROGRAM'
  },
  {
    number: '02',
    icon: 'icon-users',
    title: 'Pengembangan Kegiatan Santri',
    description: 'Ruang untuk mengenalkan kegiatan bersama, koordinasi pelaksana, serta sasaran program Kemenag.',
    status: 'CONTOH KATEGORI PROGRAM'
  },
  {
    number: '03',
    icon: 'icon-spark',
    title: 'Peringatan Hari Besar Islam',
    description: 'Ruang untuk memuat rencana peringatan, rangkaian acara, kebutuhan panitia, dan laporan kegiatan.',
    status: 'CONTOH KATEGORI PROGRAM'
  }
];

const galleryData = [
  { title: 'Dokumentasi kegiatan', subtitle: 'Ganti dengan foto kegiatan resmi', symbol: '۞' },
  { title: 'Kajian dan pembinaan', subtitle: 'Ganti dengan foto kegiatan resmi', symbol: '✦' },
  { title: 'Kebersamaan santri', subtitle: 'Ganti dengan foto kegiatan resmi', symbol: '☼' },
  { title: 'Peringatan keagamaan', subtitle: 'Ganti dengan foto kegiatan resmi', symbol: '❋' },
  { title: 'Aktivitas kepengurusan', subtitle: 'Ganti dengan foto kegiatan resmi', symbol: '◈' }
];

const archiveData = [
  { title: 'Pedoman dan ketentuan kegiatan', type: 'Dokumen panduan · Contoh', icon: 'icon-book' },
  { title: 'Rencana program kerja', type: 'Dokumen organisasi · Contoh', icon: 'icon-folder' },
  { title: 'Laporan dan evaluasi kegiatan', type: 'Arsip laporan · Contoh', icon: 'icon-download' }
];

const icon = (name, extraClass = '') => `
  <svg class="icon ${extraClass}" aria-hidden="true"><use href="#${name}"></use></svg>
`;

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderAgenda(filter = 'all') {
  const grid = document.getElementById('agendaGrid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? agendaData
    : agendaData.filter(item => item.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state">Belum ada agenda pada kategori ini.</div>';
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="agenda-card">
      <div class="date-tile">
        <strong>${escapeHTML(item.dateNumber)}</strong>
        <span>${escapeHTML(item.dateMonth)}</span>
      </div>
      <div class="agenda-content">
        <span class="sample-label">Contoh konten</span>
        <h3>${escapeHTML(item.title)}</h3>
        <div class="agenda-meta">
          <span>${icon('icon-calendar')} ${escapeHTML(item.dateLabel)}</span>
          <span>${icon('icon-clock')} ${escapeHTML(item.time)}</span>
          <span>${icon('icon-pin')} ${escapeHTML(item.place)}</span>
        </div>
        <span class="agenda-category">${escapeHTML(item.categoryLabel)}</span>
        <button class="card-link" type="button" data-detail-type="agenda" data-detail-id="${escapeHTML(item.id)}">Detail agenda ${icon('icon-arrow-right')}</button>
      </div>
    </article>
  `).join('');
}

function renderNews() {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;

  grid.innerHTML = newsData.map(item => `
    <article class="news-card">
      <div class="news-art ${escapeHTML(item.tone)}" aria-hidden="true">
        <span class="art-symbol">${escapeHTML(item.symbol)}</span>
      </div>
      <div class="news-body">
        <div class="news-meta"><span class="news-tag">${escapeHTML(item.category)}</span><span>${escapeHTML(item.date)}</span></div>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.excerpt)}</p>
        <button class="card-link" type="button" data-detail-type="news" data-detail-id="${escapeHTML(item.id)}">Baca selengkapnya ${icon('icon-arrow-right')}</button>
      </div>
    </article>
  `).join('');
}

function renderPrograms() {
  const grid = document.getElementById('programGrid');
  if (!grid) return;

  grid.innerHTML = programData.map(item => `
    <article class="program-card">
      <span class="program-number">${escapeHTML(item.number)}</span>
      <span class="program-icon">${icon(item.icon)}</span>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <span class="program-status">${escapeHTML(item.status)}</span>
    </article>
  `).join('');
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  grid.innerHTML = galleryData.map((item, index) => `
    <button class="gallery-item" type="button" data-gallery-index="${index}" aria-label="Lihat ${escapeHTML(item.title)}">
      <span class="gallery-art" aria-hidden="true"><span class="gallery-art-symbol">${escapeHTML(item.symbol)}</span></span>
      <span class="gallery-caption"><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.subtitle)}</small></span>
    </button>
  `).join('');
}

function renderArchives() {
  const list = document.getElementById('archiveList');
  if (!list) return;

  list.innerHTML = archiveData.map(item => `
    <div class="archive-item">
      <span class="archive-icon">${icon(item.icon)}</span>
      <div><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.type)}</small></div>
      ${icon('icon-arrow-up-right')}
    </div>
  `).join('');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove('show'), 3200);
}

function openDetail(type, id) {
  const dialog = document.getElementById('detailDialog');
  const content = document.getElementById('dialogContent');
  if (!dialog || !content) return;

  const data = type === 'agenda'
    ? agendaData.find(item => item.id === id)
    : newsData.find(item => item.id === id);

  if (!data) return;

  const category = type === 'agenda' ? data.categoryLabel : data.category;
  const detailText = type === 'agenda' ? data.description : data.body;
  const dateText = type === 'agenda' ? data.dateLabel : data.date;

  content.innerHTML = `
    <div class="dialog-hero" aria-hidden="true">${type === 'agenda' ? '۞' : escapeHTML(data.symbol || '✦')}</div>
    <div class="dialog-body">
      <span class="sample-label">CONTOH KONTEN · ${escapeHTML(category)}</span>
      <h2 id="dialogTitle">${escapeHTML(data.title)}</h2>
      <p><strong>${escapeHTML(dateText)}</strong></p>
      <p>${escapeHTML(detailText)}</p>
      <p>Catatan: ini masih merupakan data contoh. Ganti dengan informasi resmi sebelum website dipublikasikan.</p>
    </div>
  `;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

function closeDialog(dialog) {
  if (dialog && dialog.open) dialog.close();
  if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
}

function setupNavigation() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    toggle.innerHTML = icon(isOpen ? 'icon-x' : 'icon-menu');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Buka menu navigasi');
      toggle.innerHTML = icon('icon-menu');
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = icon('icon-menu');
    }
  });
}

function setupAgendaFilters() {
  const filters = document.getElementById('agendaFilters');
  if (!filters) return;

  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    filters.querySelectorAll('[data-filter]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    renderAgenda(button.dataset.filter);
  });
}

function setupSearch() {
  const form = document.getElementById('contentSearch');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if (!form || !input || !results) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const query = input.value.trim().toLocaleLowerCase('id');

    if (!query) {
      results.hidden = false;
      results.innerHTML = '<h3>Masukkan kata kunci pencarian.</h3><ul><li>Contoh: kajian, pengumuman, atau program.</li></ul>';
      input.focus();
      return;
    }

    const collections = [
      ...newsData.map(item => ({ type: 'Berita', title: item.title, text: `${item.category} ${item.excerpt}` })),
      ...agendaData.map(item => ({ type: 'Agenda', title: item.title, text: `${item.categoryLabel} ${item.description}` })),
      ...programData.map(item => ({ type: 'Program', title: item.title, text: item.description }))
    ];

    const matches = collections.filter(item => `${item.title} ${item.text}`.toLocaleLowerCase('id').includes(query));
    results.hidden = false;

    if (matches.length) {
      results.innerHTML = `<h3>Ditemukan ${matches.length} hasil untuk “${escapeHTML(input.value.trim())}”</h3><ul>${matches.map(item => `<li><strong>${escapeHTML(item.type)}:</strong> ${escapeHTML(item.title)}</li>`).join('')}</ul>`;
    } else {
      results.innerHTML = `<h3>Belum ada hasil untuk “${escapeHTML(input.value.trim())}”.</h3><ul><li>Coba kata kunci lain atau periksa kembali ejaan.</li></ul>`;
    }
  });
}

function setupDialogs() {
  const detailDialog = document.getElementById('detailDialog');
  const detailClose = document.getElementById('dialogClose');
  const lightboxDialog = document.getElementById('lightboxDialog');
  const lightboxClose = document.getElementById('lightboxClose');

  document.addEventListener('click', event => {
    const detailButton = event.target.closest('[data-detail-type][data-detail-id]');
    if (detailButton) openDetail(detailButton.dataset.detailType, detailButton.dataset.detailId);

    const galleryButton = event.target.closest('[data-gallery-index]');
    if (galleryButton && lightboxDialog) {
      const item = galleryData[Number(galleryButton.dataset.galleryIndex)];
      if (!item) return;
      document.getElementById('lightboxArt').textContent = item.symbol;
      document.getElementById('lightboxCaption').textContent = `${item.title} · ${item.subtitle}`;
      lightboxDialog.showModal();
      document.body.classList.add('dialog-open');
    }
  });

  detailClose?.addEventListener('click', () => closeDialog(detailDialog));
  lightboxClose?.addEventListener('click', () => closeDialog(lightboxDialog));

  [detailDialog, lightboxDialog].forEach(dialog => {
    dialog?.addEventListener('click', event => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog?.addEventListener('close', () => {
      if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
    });
  });
}

function setupBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;

  window.addEventListener('scroll', () => {
    button.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });

  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function setupContactButton() {
  const button = document.getElementById('contactButton');
  button?.addEventListener('click', () => {
    showToast('Tambahkan email atau nomor kontak resmi pengurus sebelum mengaktifkan tombol ini.');
  });
}

function setupActiveNavigation() {
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.primary-nav .nav-link')];
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', active);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach(section => observer.observe(section));
}

function initializeWebsite() {
  renderAgenda();
  renderNews();
  renderPrograms();
  renderGallery();
  renderArchives();
  setupNavigation();
  setupAgendaFilters();
  setupSearch();
  setupDialogs();
  setupBackToTop();
  setupContactButton();
  setupActiveNavigation();

  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', initializeWebsite);
