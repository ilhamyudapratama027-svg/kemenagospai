/* Kemenag OSPAI V1.1 - agenda interaktif dan jadwal BERLIAN */

(() => {
  'use strict';

  const EVENTS_STORAGE_KEY = 'kemenagOspaiEventsV11';
  const IMAMS_STORAGE_KEY = 'kemenagOspaiBerlianImamsV11';

  const defaultEvents = [
    { id: 'haul', title: 'Haul', category: 'Kegiatan Keagamaan', description: 'Agenda Haul Pondok Pesantren Al-Ihsan.', startDate: '2027-01-07', endDate: '2027-01-07', time: '', location: '', responsible: '', fixed: true },
    { id: 'nisfu-syaban', title: 'Nisfu Syaban', category: 'Momen Islami', description: 'Peringatan Nisfu Syaban di lingkungan Pondok Pesantren Al-Ihsan.', startDate: '2027-01-22', endDate: '2027-01-22', time: '', location: '', responsible: '', fixed: true },
    { id: 'milad-isra-miraj', title: "Malam Puncak Milad Al-Ihsan dan Isra Mi'raj", category: 'Peringatan & Milad', description: "Malam puncak Milad Pondok Pesantren Al-Ihsan dan peringatan Isra Mi'raj.", startDate: '2027-01-30', endDate: '2027-01-30', time: '', location: '', responsible: '', fixed: true },
    { id: 'berlian', title: 'BERLIAN 2027', category: 'Program Unggulan', description: 'Kegiatan BERLIAN Kemenag OSPAI berlangsung pada 10 Februari sampai 3 Maret 2027. Halaman khusus memuat jadwal imam Tarawih.', startDate: '2027-02-10', endDate: '2027-03-03', time: '', location: '', responsible: '', fixed: true },
    { id: 'ziarah-kubro', title: 'Ziarah Kubro', category: 'Kegiatan Keagamaan', description: 'Agenda Ziarah Kubro bersama keluarga besar Pondok Pesantren Al-Ihsan.', startDate: '2027-04-11', endDate: '2027-04-11', time: '', location: '', responsible: '', fixed: true },
    { id: 'istighosah', title: 'Istighosah', category: 'Kegiatan Rutin', description: 'Agenda Istighosah Kemenag OSPAI yang dijadwalkan pada tiga tanggal di tahun 2027.', dates: ['2027-01-22', '2027-04-08', '2027-06-17'], startDate: '2027-01-22', endDate: '2027-06-17', time: '', location: '', responsible: '', fixed: true }
  ];

  const safeRead = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed;
    } catch (error) {
      console.warn(`Tidak dapat membaca ${key} dari penyimpanan lokal.`, error);
      return fallback;
    }
  };

  const safeWrite = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Tidak dapat menyimpan ${key}.`, error);
      showToast('Penyimpanan browser gagal. Periksa ruang penyimpanan atau pengaturan browser.');
      return false;
    }
  };

  let events = safeRead(EVENTS_STORAGE_KEY, null);
  if (!Array.isArray(events)) {
    events = defaultEvents.map((event) => ({ ...event }));
    safeWrite(EVENTS_STORAGE_KEY, events);
  }

  const pad = (value) => String(value).padStart(2, '0');
  const toDateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const fromDateKey = (key) => {
    const [year, month, day] = String(key).split('-').map(Number);
    return new Date(year, month - 1, day);
  };
  const formatDate = (key, options = { day: 'numeric', month: 'long', year: 'numeric' }) => {
    if (!key) return 'Belum ditetapkan';
    return new Intl.DateTimeFormat('id-ID', options).format(fromDateKey(key));
  };
  const formatRange = (event) => {
    if (Array.isArray(event.dates) && event.dates.length > 1) {
      return event.dates.map((date) => formatDate(date)).join(' · ');
    }
    if (event.startDate === event.endDate || !event.endDate) return formatDate(event.startDate);
    return `${formatDate(event.startDate)} – ${formatDate(event.endDate)}`;
  };
  const getEventDates = (event) => {
    if (Array.isArray(event.dates) && event.dates.length) return event.dates;
    if (!event.startDate) return [];
    const start = fromDateKey(event.startDate);
    const end = fromDateKey(event.endDate || event.startDate);
    const dates = [];
    const cursor = new Date(start);
    while (cursor <= end && dates.length < 370) {
      dates.push(toDateKey(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    return dates;
  };
  const eventOccursOn = (event, dateKey) => getEventDates(event).includes(dateKey);
  const eventSortKey = (event) => event.startDate || (event.dates && event.dates[0]) || '9999-12-31';
  const sortEvents = (items) => [...items].sort((a, b) => eventSortKey(a).localeCompare(eventSortKey(b)) || a.title.localeCompare(b.title, 'id'));
  const getEventById = (id) => events.find((event) => event.id === id);

  // Submenu agenda dibangun dari data event sehingga agenda baru ikut muncul di navigasi.
  const agendaSubmenu = document.getElementById('agenda-nav-submenu');
  const renderAgendaSubmenu = () => {
    if (!agendaSubmenu) return;
    agendaSubmenu.replaceChildren();
    sortEvents(events).forEach((event) => {
      const link = document.createElement('a');
      link.href = event.id === 'berlian' ? 'berlian.html' : `agenda-detail.html?id=${encodeURIComponent(event.id)}`;
      const name = document.createElement('span');
      name.textContent = event.title;
      const date = document.createElement('small');
      date.textContent = formatRange(event);
      link.append(name, date);
      agendaSubmenu.appendChild(link);
    });
  };
  renderAgendaSubmenu();

  // Update copyright years on all pages.
  document.querySelectorAll('#current-year, #login-year').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  // Responsive navigation on pages that use the full navigation bar.
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
      document.body.classList.toggle('nav-open', isOpen);
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Buka navigasi');
        document.body.classList.remove('nav-open');
      });
    });
  }

  // ---------- Calendar and agenda list ----------
  const calendarGrid = document.getElementById('calendar-grid');
  if (calendarGrid) initializeAgendaCalendar();

  function initializeAgendaCalendar() {
    const monthSelect = document.getElementById('agenda-month');
    const yearSelect = document.getElementById('agenda-year');
    const datePicker = document.getElementById('agenda-date-picker');
    const monthLabel = document.getElementById('calendar-month-label');
    const selectedDateLabel = document.getElementById('selected-date-label');
    const selectedDateEvents = document.getElementById('selected-date-events');
    const agendaList = document.getElementById('agenda-list');
    const agendaEmpty = document.getElementById('agenda-empty');
    const agendaCount = document.getElementById('agenda-count');
    const dialog = document.getElementById('agenda-dialog');
    const form = document.getElementById('agenda-form');
    const startInput = document.getElementById('event-start');
    const endInput = document.getElementById('event-end');

    const today = new Date();
    let displayedYear = 2027;
    let displayedMonth = 0;
    let selectedDate = '2027-01-07';

    for (let year = 2026; year <= 2035; year += 1) {
      const option = document.createElement('option');
      option.value = String(year);
      option.textContent = String(year);
      if (year === 2027) option.selected = true;
      yearSelect.appendChild(option);
    }
    monthSelect.value = '0';
    datePicker.value = selectedDate;

    const setSelectedDate = (dateKey, syncControls = true) => {
      if (!dateKey || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return;
      selectedDate = dateKey;
      const date = fromDateKey(dateKey);
      displayedYear = date.getFullYear();
      displayedMonth = date.getMonth();
      if (syncControls) {
        monthSelect.value = String(displayedMonth);
        yearSelect.value = String(displayedYear);
        datePicker.value = dateKey;
      }
      renderCalendar();
      renderSelectedDate();
    };

    const renderCalendar = () => {
      monthLabel.textContent = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date(displayedYear, displayedMonth, 1));
      calendarGrid.replaceChildren();
      ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].forEach((day) => {
        const heading = document.createElement('div');
        heading.className = 'calendar-weekday';
        heading.setAttribute('role', 'columnheader');
        heading.textContent = day;
        calendarGrid.appendChild(heading);
      });

      const firstDay = new Date(displayedYear, displayedMonth, 1).getDay();
      const daysInMonth = new Date(displayedYear, displayedMonth + 1, 0).getDate();
      for (let blank = 0; blank < firstDay; blank += 1) {
        const spacer = document.createElement('div');
        spacer.className = 'calendar-day calendar-day-empty';
        spacer.setAttribute('aria-hidden', 'true');
        calendarGrid.appendChild(spacer);
      }

      for (let day = 1; day <= daysInMonth; day += 1) {
        const dateKey = `${displayedYear}-${pad(displayedMonth + 1)}-${pad(day)}`;
        const dayEvents = events.filter((event) => eventOccursOn(event, dateKey));
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'calendar-day';
        button.setAttribute('role', 'gridcell');
        button.setAttribute('aria-label', `${formatDate(dateKey, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${dayEvents.length ? `, ${dayEvents.length} agenda` : ''}`);
        if (dateKey === selectedDate) button.classList.add('is-selected');
        if (dateKey === toDateKey(today)) button.classList.add('is-today');
        if (dayEvents.length) button.classList.add('has-events');

        const number = document.createElement('span');
        number.className = 'calendar-day-number';
        number.textContent = String(day);
        button.appendChild(number);
        if (dayEvents.length) {
          const marker = document.createElement('span');
          marker.className = 'calendar-event-markers';
          marker.setAttribute('aria-hidden', 'true');
          for (let markerIndex = 0; markerIndex < Math.min(dayEvents.length, 3); markerIndex += 1) {
            const dot = document.createElement('i');
            marker.appendChild(dot);
          }
          button.appendChild(marker);
        }
        button.addEventListener('click', () => setSelectedDate(dateKey));
        calendarGrid.appendChild(button);
      }
    };

    const renderSelectedDate = () => {
      selectedDateLabel.textContent = formatDate(selectedDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      selectedDateEvents.replaceChildren();
      const dayEvents = sortEvents(events.filter((event) => eventOccursOn(event, selectedDate)));
      if (!dayEvents.length) {
        const empty = document.createElement('p');
        empty.className = 'muted-small';
        empty.textContent = 'Belum ada agenda pada tanggal ini.';
        selectedDateEvents.appendChild(empty);
        return;
      }

      dayEvents.forEach((event) => {
        const item = document.createElement('article');
        item.className = 'selected-event-item';
        const category = document.createElement('span');
        category.className = 'agenda-category';
        category.textContent = event.category || 'Kegiatan';
        const title = document.createElement('strong');
        title.textContent = event.title;
        const link = document.createElement('a');
        link.href = event.id === 'berlian' ? 'berlian.html' : `agenda-detail.html?id=${encodeURIComponent(event.id)}`;
        link.className = 'text-link';
        link.textContent = event.id === 'berlian' ? 'Buka halaman BERLIAN →' : 'Lihat detail →';
        item.append(category, title, link);
        selectedDateEvents.appendChild(item);
      });
    };

    const renderAgendaList = () => {
      const month = Number(monthSelect.value);
      const year = Number(yearSelect.value);
      const filtered = sortEvents(events.filter((event) => getEventDates(event).some((dateKey) => {
        const date = fromDateKey(dateKey);
        return date.getFullYear() === year && date.getMonth() === month;
      })));
      agendaList.replaceChildren();
      agendaCount.textContent = `${filtered.length} kegiatan`;
      agendaEmpty.hidden = filtered.length > 0;

      filtered.forEach((event) => {
        const card = document.createElement('article');
        card.className = `agenda-card${event.id === 'berlian' ? ' agenda-card-featured' : ''}`;
        const dateBox = document.createElement('div');
        dateBox.className = 'agenda-date';
        const startDate = event.startDate || (event.dates && event.dates[0]);
        const date = fromDateKey(startDate);
        const day = document.createElement('strong');
        day.textContent = pad(date.getDate());
        const monthShort = document.createElement('span');
        monthShort.textContent = new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(date).replace('.', '').toUpperCase();
        const yearSmall = document.createElement('small');
        yearSmall.textContent = String(date.getFullYear());
        dateBox.append(day, monthShort, yearSmall);

        const content = document.createElement('div');
        content.className = 'agenda-content';
        const category = document.createElement('span');
        category.className = 'agenda-category';
        category.textContent = (event.category || 'KEGIATAN').toLocaleUpperCase('id-ID');
        const title = document.createElement('h3');
        title.textContent = event.title;
        const description = document.createElement('p');
        description.textContent = event.description || 'Deskripsi kegiatan belum ditambahkan.';
        const dateText = document.createElement('p');
        dateText.className = 'agenda-date-text';
        dateText.textContent = formatRange(event);
        content.append(category, title, description, dateText);
        if (event.id === 'berlian') {
          const tags = document.createElement('div');
          tags.className = 'agenda-tags';
          ['Jadwal Imam', 'E-Sertifikat'].forEach((label) => {
            const tag = document.createElement('span');
            tag.textContent = label;
            tags.appendChild(tag);
          });
          content.appendChild(tags);
        }

        const actions = document.createElement('div');
        actions.className = 'agenda-card-actions';
        const detailLink = document.createElement('a');
        detailLink.className = 'agenda-detail-link';
        detailLink.href = event.id === 'berlian' ? 'berlian.html' : `agenda-detail.html?id=${encodeURIComponent(event.id)}`;
        detailLink.textContent = event.id === 'berlian' ? 'Kelola BERLIAN →' : 'Detail kegiatan →';
        const calendarButton = document.createElement('button');
        calendarButton.className = 'icon-button add-calendar';
        calendarButton.type = 'button';
        calendarButton.textContent = '＋';
        calendarButton.title = 'Unduh agenda ini ke kalender';
        calendarButton.setAttribute('aria-label', `Unduh ${event.title} ke kalender`);
        calendarButton.addEventListener('click', () => downloadEventCalendar(event));
        actions.append(detailLink, calendarButton);
        card.append(dateBox, content, actions);
        agendaList.appendChild(card);
      });
    };

    const refreshAgenda = () => {
      renderCalendar();
      renderSelectedDate();
      renderAgendaList();
    };

    monthSelect.addEventListener('change', () => {
      displayedMonth = Number(monthSelect.value);
      displayedYear = Number(yearSelect.value);
      const lastDay = new Date(displayedYear, displayedMonth + 1, 0).getDate();
      const oldDay = fromDateKey(selectedDate).getDate();
      setSelectedDate(`${displayedYear}-${pad(displayedMonth + 1)}-${pad(Math.min(oldDay, lastDay))}`);
      renderAgendaList();
    });
    yearSelect.addEventListener('change', () => {
      displayedYear = Number(yearSelect.value);
      const lastDay = new Date(displayedYear, displayedMonth + 1, 0).getDate();
      const oldDay = fromDateKey(selectedDate).getDate();
      setSelectedDate(`${displayedYear}-${pad(displayedMonth + 1)}-${pad(Math.min(oldDay, lastDay))}`);
      renderAgendaList();
    });
    datePicker.addEventListener('change', () => {
      if (datePicker.value) {
        setSelectedDate(datePicker.value);
        renderAgendaList();
      }
    });
    document.getElementById('calendar-prev').addEventListener('click', () => {
      const next = new Date(displayedYear, displayedMonth - 1, 1);
      displayedYear = next.getFullYear();
      displayedMonth = next.getMonth();
      setSelectedDate(`${displayedYear}-${pad(displayedMonth + 1)}-01`);
      renderAgendaList();
    });
    document.getElementById('calendar-next').addEventListener('click', () => {
      const next = new Date(displayedYear, displayedMonth + 1, 1);
      displayedYear = next.getFullYear();
      displayedMonth = next.getMonth();
      setSelectedDate(`${displayedYear}-${pad(displayedMonth + 1)}-01`);
      renderAgendaList();
    });
    document.getElementById('agenda-today').addEventListener('click', () => {
      setSelectedDate(toDateKey(new Date()));
      renderAgendaList();
    });

    const openDialog = (dateKey = selectedDate) => {
      startInput.value = dateKey;
      endInput.value = dateKey;
      form.reset();
      startInput.value = dateKey;
      endInput.value = dateKey;
      dialog.showModal();
      document.getElementById('event-title').focus();
    };
    document.getElementById('open-agenda-dialog').addEventListener('click', () => openDialog(selectedDate));
    document.getElementById('add-agenda-for-date').addEventListener('click', () => openDialog(selectedDate));
    document.getElementById('close-agenda-dialog').addEventListener('click', () => dialog.close());
    document.getElementById('cancel-agenda').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const title = String(formData.get('title') || '').trim();
      const startDate = String(formData.get('startDate') || '');
      const endDate = String(formData.get('endDate') || startDate);
      if (!title || !startDate || !endDate || endDate < startDate) {
        showToast('Periksa kembali nama dan rentang tanggal kegiatan.');
        return;
      }
      const eventRecord = {
        id: `custom-${Date.now()}`,
        title,
        category: String(formData.get('category') || 'Lainnya'),
        description: String(formData.get('description') || '').trim(),
        startDate,
        endDate,
        time: String(formData.get('time') || '').trim(),
        location: String(formData.get('location') || '').trim(),
        responsible: String(formData.get('responsible') || '').trim(),
        fixed: false
      };
      events.push(eventRecord);
      if (!safeWrite(EVENTS_STORAGE_KEY, events)) {
        events.pop();
        return;
      }
      dialog.close();
      renderAgendaSubmenu();
      setSelectedDate(startDate);
      refreshAgenda();
      showToast('Agenda berhasil ditambahkan pada browser ini.');
    });

    const downloadAllButton = document.getElementById('download-all-calendar');
    downloadAllButton.addEventListener('click', () => {
      const calendarEvents = [];
      sortEvents(events).forEach((event) => calendarEvents.push(...makeICalEvents(event)));
      downloadCalendar(calendarEvents, 'agenda-kemenag-ospai.ics');
      showToast('File kalender seluruh agenda berhasil disiapkan.');
    });

    // First render.
    refreshAgenda();
  }

  // ---------- Detail page ----------
  const detailContainer = document.getElementById('agenda-detail-content');
  if (detailContainer) initializeAgendaDetail();

  function initializeAgendaDetail() {
    const params = new URLSearchParams(window.location.search);
    const eventId = params.get('id') || '';
    const event = getEventById(eventId);
    const title = document.getElementById('event-title-display');
    const description = document.getElementById('event-description-display');
    const meta = document.getElementById('event-meta-display');
    const downloadButton = document.getElementById('event-download-calendar');
    const berlianLink = document.getElementById('open-berlian-page');

    if (!event) {
      title.textContent = 'Agenda tidak ditemukan';
      description.textContent = 'Agenda tersebut tidak tersedia pada daftar kegiatan saat ini. Kembali ke kalender untuk melihat agenda yang tersedia.';
      downloadButton.disabled = true;
      meta.textContent = '';
      return;
    }

    document.title = `${event.title} | Agenda Kemenag OSPAI`;
    title.textContent = event.title;
    description.textContent = event.description || 'Deskripsi kegiatan belum ditambahkan.';
    const metaItems = [
      ['Tanggal', formatRange(event)],
      ['Waktu', event.time || 'Belum ditetapkan'],
      ['Lokasi', event.location || 'Belum ditetapkan'],
      ['Penanggung jawab', event.responsible || 'Belum ditetapkan']
    ];
    meta.replaceChildren();
    metaItems.forEach(([label, value]) => {
      const item = document.createElement('div');
      item.className = 'event-meta-item';
      const key = document.createElement('span');
      key.textContent = label;
      const val = document.createElement('strong');
      val.textContent = value;
      item.append(key, val);
      meta.appendChild(item);
    });
    if (event.id === 'berlian') berlianLink.hidden = false;
    downloadButton.addEventListener('click', () => downloadEventCalendar(event));
  }

  // ---------- BERLIAN imam schedule ----------
  const imamBody = document.getElementById('imam-schedule-body');
  if (imamBody) initializeImamSchedule();

  function initializeImamSchedule() {
    const dates = [];
    const start = fromDateKey('2027-02-10');
    const end = fromDateKey('2027-03-03');
    const cursor = new Date(start);
    while (cursor <= end) {
      dates.push(toDateKey(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    let savedImams = safeRead(IMAMS_STORAGE_KEY, {});
    if (!savedImams || typeof savedImams !== 'object' || Array.isArray(savedImams)) savedImams = {};

    const filledCount = document.getElementById('imam-filled-count');
    const emptyCount = document.getElementById('imam-empty-count');

    const renderRows = () => {
      imamBody.replaceChildren();
      dates.forEach((dateKey, index) => {
        const row = document.createElement('tr');
        const date = fromDateKey(dateKey);
        const no = document.createElement('td');
        no.textContent = String(index + 1);
        const dateCell = document.createElement('td');
        dateCell.textContent = formatDate(dateKey, { day: 'numeric', month: 'long', year: 'numeric' });
        const dayCell = document.createElement('td');
        dayCell.textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(date);
        const nameCell = document.createElement('td');
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'imam-name-input';
        input.placeholder = 'Masukkan nama imam';
        input.maxLength = 100;
        input.value = String(savedImams[dateKey] || '');
        input.dataset.date = dateKey;
        input.setAttribute('aria-label', `Nama imam tanggal ${formatDate(dateKey)}`);
        input.addEventListener('input', updateCounts);
        nameCell.appendChild(input);
        const statusCell = document.createElement('td');
        const status = document.createElement('span');
        status.className = `schedule-status${input.value.trim() ? ' is-filled' : ''}`;
        status.textContent = input.value.trim() ? 'Terisi' : 'Belum diisi';
        status.dataset.statusFor = dateKey;
        statusCell.appendChild(status);
        row.append(no, dateCell, dayCell, nameCell, statusCell);
        imamBody.appendChild(row);
      });
      updateCounts();
    };

    function updateCounts() {
      const inputs = Array.from(imamBody.querySelectorAll('.imam-name-input'));
      const filled = inputs.filter((input) => input.value.trim()).length;
      filledCount.textContent = String(filled);
      emptyCount.textContent = String(inputs.length - filled);
      inputs.forEach((input) => {
        const status = imamBody.querySelector(`[data-status-for="${input.dataset.date}"]`);
        if (!status) return;
        const isFilled = Boolean(input.value.trim());
        status.textContent = isFilled ? 'Terisi' : 'Belum diisi';
        status.classList.toggle('is-filled', isFilled);
      });
    }

    document.getElementById('save-imam-schedule').addEventListener('click', () => {
      const newValues = {};
      imamBody.querySelectorAll('.imam-name-input').forEach((input) => {
        const value = input.value.trim();
        if (value) newValues[input.dataset.date] = value;
      });
      if (safeWrite(IMAMS_STORAGE_KEY, newValues)) {
        savedImams = newValues;
        showToast('Jadwal imam tersimpan di browser ini.');
      }
    });

    document.getElementById('download-imam-csv').addEventListener('click', () => {
      const rows = [['No', 'Tanggal', 'Hari', 'Nama Imam']];
      dates.forEach((dateKey, index) => {
        rows.push([
          String(index + 1),
          formatDate(dateKey),
          new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(fromDateKey(dateKey)),
          String(savedImams[dateKey] || '')
        ]);
      });
      const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n');
      downloadBlob('\ufeff' + csv, 'jadwal-imam-tarawih-berlian-2027.csv', 'text/csv;charset=utf-8');
      showToast('File jadwal imam berhasil diunduh.');
    });

    document.getElementById('print-imam-schedule').addEventListener('click', () => window.print());
    renderRows();
  }

  // ---------- Calendar export helpers ----------
  function escapeICalText(value = '') {
    return String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  }

  function makeICalEvents(event) {
    const dates = Array.isArray(event.dates) && event.dates.length ? event.dates : null;
    const periods = dates
      ? dates.map((date) => ({ start: date, end: datePlusOne(date) }))
      : [{ start: event.startDate, end: datePlusOne(event.endDate || event.startDate) }];
    return periods.map((period, index) => {
      const uid = `${event.id}-${period.start}-${index}@kemenag-ospai`;
      const lines = [
        'BEGIN:VEVENT',
        `UID:${uid}`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}Z`,
        `DTSTART;VALUE=DATE:${period.start.replace(/-/g, '')}`,
        `DTEND;VALUE=DATE:${period.end.replace(/-/g, '')}`,
        `SUMMARY:${escapeICalText(event.title)}`,
        `DESCRIPTION:${escapeICalText(event.description || 'Agenda Kemenag OSPAI Pondok Pesantren Al-Ihsan.')}`,
        ...(event.location ? [`LOCATION:${escapeICalText(event.location)}`] : []),
        'END:VEVENT'
      ];
      return lines.join('\r\n');
    });
  }

  function datePlusOne(dateKey) {
    const date = fromDateKey(dateKey);
    date.setDate(date.getDate() + 1);
    return toDateKey(date);
  }

  function downloadEventCalendar(event) {
    const eventsForCalendar = makeICalEvents(event);
    const filename = `${String(event.title || 'agenda').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
    downloadCalendar(eventsForCalendar, filename);
    showToast('File kalender agenda berhasil disiapkan.');
  }

  function downloadCalendar(eventsForCalendar, filename) {
    const calendar = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kemenag OSPAI//Agenda//ID', 'CALSCALE:GREGORIAN',
      ...eventsForCalendar, 'END:VCALENDAR'
    ].join('\r\n');
    downloadBlob(calendar, filename, 'text/calendar;charset=utf-8');
  }

  function downloadBlob(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Login remains a prototype. Authentication must be added through a backend.
  const loginForm = document.getElementById('login-form');
  const loginFeedback = document.getElementById('login-feedback');
  const passwordInput = document.getElementById('password');
  const passwordToggle = document.querySelector('.password-toggle');
  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener('click', () => {
      const show = passwordInput.type === 'password';
      passwordInput.type = show ? 'text' : 'password';
      passwordToggle.textContent = show ? 'Sembunyikan' : 'Lihat';
      passwordToggle.setAttribute('aria-pressed', String(show));
      passwordToggle.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
    });
  }
  if (loginForm && loginFeedback) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const username = loginForm.elements.username.value.trim();
      const password = loginForm.elements.password.value;
      loginFeedback.textContent = username && password
        ? 'Formulir merespons, tetapi autentikasi belum diaktifkan. Hubungkan backend dan hak akses sebelum digunakan.'
        : 'Silakan isi ID pengguna dan kata sandi.';
      loginFeedback.classList.add('feedback-warning');
    });
  }

  function showToast(message) {
    const toast = document.getElementById('site-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => toast.classList.remove('is-visible'), 4300);
  }
})();
