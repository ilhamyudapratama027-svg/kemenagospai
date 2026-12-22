# Kemenag OSPAI Al-Ihsan — V1.1

Prototipe frontend website pusat informasi dan agenda Divisi Kementerian Keagamaan OSPAI Pondok Pesantren Al-Ihsan.

## Isi proyek

- `index.html` — beranda, profil, visi-misi, kalender interaktif, dan daftar agenda.
- `agenda-detail.html` — halaman detail agenda yang dipilih berdasarkan parameter URL.
- `berlian.html` — halaman khusus BERLIAN 2027 dan pengaturan 22 slot jadwal imam Tarawih.
- `dashboard.html` — antarmuka login pengurus (belum terhubung ke autentikasi).
- `assets/css/style.css` — desain utama, kalender, formulir, detail agenda, dan tabel BERLIAN.
- `assets/js/app.js` — kalender, tambah agenda, detail kegiatan, ekspor kalender, jadwal imam, serta interaksi login prototipe.
- `assets/images/pondok-al-ihsan.webp` — foto Pondok Pesantren Al-Ihsan yang diberikan pengguna.

## Menjalankan di Visual Studio Code

1. Ekstrak folder proyek.
2. Buka folder `kemenag-ospai-v1` melalui **File → Open Folder** di VS Code.
3. Pasang ekstensi **Live Server**.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Halaman detail agenda dan BERLIAN dapat dibuka melalui menu Agenda Kegiatan.

Tidak diperlukan npm atau proses build untuk prototipe ini.

## Fitur V1.1

- Kalender bulanan interaktif dengan navigasi bulan sebelumnya/berikutnya.
- Pilihan bulan, tahun, dan tanggal melalui kontrol kalender serta date picker.
- Penanda tanggal yang memiliki agenda.
- Panel agenda pada tanggal yang dipilih.
- Formulir tambah agenda dengan rentang tanggal, kategori, waktu, lokasi, penanggung jawab, dan deskripsi.
- Detail agenda yang dibuat dari halaman `agenda-detail.html?id=...`.
- Submenu agenda menuju halaman detail setiap kegiatan.
- BERLIAN mempunyai halaman khusus.
- 22 slot jadwal imam Tarawih untuk 10 Februari sampai 3 Maret 2027.
- Penyimpanan lokal nama imam, indikator jadwal terisi, unduh CSV, dan cetak jadwal.
- Unduh kalender `.ics` untuk satu agenda atau seluruh agenda.
- Tiga tanggal Istighosah dan rentang BERLIAN sudah tercakup dalam ekspor kalender.

## Batasan penting prototipe

**V1.1 masih berupa frontend prototype.** Agenda tambahan dan nama imam disimpan menggunakan `localStorage` pada browser/perangkat tempat data dimasukkan. Data tidak otomatis tersinkron ke browser, laptop, atau ponsel lain dan dapat hilang jika data situs dihapus dari browser.

Tombol tambah agenda masih dapat dicoba sebagai simulasi antarmuka, belum dibatasi oleh login pengurus. Jangan gunakan untuk pencatatan organisasi yang sebenarnya sebelum backend dan autentikasi dipasang.

Login belum memvalidasi akun. Jangan memasukkan password penting. Pada tahap backend, autentikasi perlu dilakukan melalui layanan seperti Supabase Auth, dengan pengaturan hak akses dan Row Level Security. Agenda, jadwal imam, file sertifikat, serta dokumen internal perlu dipindahkan ke database dan storage yang aman sebelum website dipublikasikan untuk penggunaan nyata.

Upload e-sertifikat belum diaktifkan pada V1.1. Bagian tersebut baru berupa penjelasan lokasi modul yang akan dikembangkan setelah backend siap.

## Agenda bawaan

- Haul — 7 Januari 2027.
- Nisfu Syaban — 22 Januari 2027.
- Malam Puncak Milad Al-Ihsan dan Isra Mi'raj — 30 Januari 2027.
- BERLIAN — 10 Februari sampai 3 Maret 2027.
- Ziarah Kubro — 11 April 2027.
- Istighosah — 22 Januari, 8 April, dan 17 Juni 2027.

Waktu, lokasi, dan penanggung jawab belum ditambahkan karena belum diberikan.
