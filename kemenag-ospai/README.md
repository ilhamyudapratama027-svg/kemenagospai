# Kemenag OSPAI - Front-end versi 1.0

Proyek ini merupakan prototipe website statis Kementerian Keagamaan OSPAI Pondok Pesantren Al-Ihsan. Versi ini menggunakan HTML, CSS, dan JavaScript murni. Belum ada backend, database, sistem login, atau dashboard pengurus.

## Struktur folder

```text
kemenag-ospai/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    ├── logos/
    ├── icons/
    └── documents/
```

## Cara menjalankan di Visual Studio Code

1. Ekstrak folder proyek.
2. Buka Visual Studio Code.
3. Pilih **File > Open Folder**, lalu pilih folder `kemenag-ospai`.
4. Pasang ekstensi **Live Server** dari panel Extensions jika belum tersedia.
5. Klik kanan file `index.html`, lalu pilih **Open with Live Server**.
6. Browser akan membuka website lokal. Simpan perubahan file untuk melihat pembaruan.

Jika tidak ingin memasang ekstensi, `index.html` juga dapat dibuka langsung di browser. Namun, Live Server lebih nyaman untuk proses pengembangan.

## File utama

- `index.html`: struktur seluruh section halaman beranda.
- `css/style.css`: palet warna, tata letak, komponen, dan responsive design.
- `js/script.js`: data contoh, render konten, navigasi mobile, filter agenda, pencarian, dialog detail, galeri, dan tombol kembali ke atas.

## Sebelum dipublikasikan

Konten berita, agenda, program, arsip, dan galeri dalam `js/script.js` masih berupa **data contoh**. Ganti dengan data yang benar dan sudah disetujui pengurus. Hubungkan logo resmi OSPAI pada area brand jika file logo sudah tersedia. Periksa kembali alamat kontak, kebijakan privasi, dan izin penggunaan foto santri.

## Catatan pengembangan berikutnya

Versi 2.0 dapat menghubungkan website ke Google Apps Script, Google Sheets, dan Google Drive. Dashboard pengurus dan autentikasi harus dibuat dengan pemeriksaan hak akses di sisi server. Jangan menaruh kata sandi, token, atau kredensial rahasia di file JavaScript front-end.

## Ketergantungan

Tidak ada framework JavaScript, library ikon, atau font eksternal. Website menggunakan font sistem dan tetap dapat berjalan tanpa koneksi internet.
