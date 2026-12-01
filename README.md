# Portofolio Dika Ramandha

Website portofolio pribadi statis berbasis HTML, CSS, JavaScript, dan Tailwind CSS (via CDN).
Fitur: mode terang/gelap, efek mengetik, scroll reveal, counter angka, skill bar animasi,
timeline, tilt kartu profil, dan form kontak yang mengirim pesan lewat WhatsApp.

## Struktur

```
portfolio-dika/
├── index.html
├── netlify.toml
├── README.md
└── assets/
    ├── css/style.css   # komponen & animasi kustom
    └── js/main.js      # interaksi (dipisah per fungsi init*)
```

## Jalankan lokal

Buka `index.html` langsung di browser, atau gunakan server statis:

```bash
npx serve .
```

## Deploy

1. Push ke GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. Di Netlify: **Add new site → Import an existing project → GitHub**, pilih repo.
3. Build command kosongkan, publish directory `.` (sudah diatur di `netlify.toml`), lalu **Deploy**.

## Yang perlu disesuaikan

- **Email** di `index.html` (`dikaramandha@email.com`) masih terlihat sebagai placeholder. Ganti dengan email asli.
- **Foto profil**: saat ini memakai inisial "DR". Untuk memakai foto, ganti blok `DR` di bagian hero dengan `<img src="assets/img/foto.jpg" alt="Dika Ramandha" class="rounded-2xl aspect-square object-cover">`.
- **Persentase "Fokus utama"** pada bagian Keahlian bersifat ilustrasi. Ubah atau hapus sesuai kondisi sebenarnya.
- **Nomor WhatsApp** dan teks peran yang diketik diatur di objek `CONFIG` pada `assets/js/main.js`.
- Tambahkan link LinkedIn/GitHub di bagian kontak jika ada.
