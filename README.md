# Tokki Gold

Situs statis tanpa CMS, npm, atau proses build. Semua file di folder ini boleh diakses publik. Jangan unggah e-book berbayar, data pelanggan, token, atau data mentah ke folder ini.

## Publikasi
1. Ekstrak ZIP. Unggah isinya ke root repo GitHub. Pastikan index.html langsung terlihat di root.
2. Di Cloudflare Pages pilih koneksi GitHub, pilih repo dan cabang utama. Pilih tanpa framework, kosongkan perintah build, gunakan direktori keluaran root (./).
3. Uji alamat pages.dev yang diberikan lalu tambahkan domain sendiri bila siap. Setiap perubahan di cabang publikasi akan memicu deploy berikutnya.

## Pratinjau lokal
Buka index.html untuk melihat desain. Untuk menguji unduhan jalankan `python -m http.server 8080 --bind 127.0.0.1` dari folder situs lalu buka http://127.0.0.1:8080/. Ctrl+C untuk berhenti. Tambahkan ?lang=en untuk edisi Inggris.

## Konfigurasi
Edit config.js dengan tautan HTTPS lengkap dalam tanda kutip. id untuk checkout rupiah, en untuk checkout USD, telegram untuk undangan komunitas. Nilai kosong mempertahankan status segera hadir. Atur harga dan pengiriman file premium pada platform checkout. Ganti guide-id.pdf dan guide-en.pdf untuk memperbarui materi gratis. Sesuaikan cuplikan lessons dan jumlah halaman di app.js. Chart Wick/Close hanya simulasi.

## Statistik opsional
Isi ga dengan Measurement ID G-... dari web stream GA4. Aktifkan Enhanced Measurement dan File downloads. Persetujuan di footer hanya berlaku untuk halaman yang sedang dibuka. Sebelum aktivasi, sesuaikan informasi privasi dan persetujuan dengan audiens situs. Pengunjung yang belum setuju tidak dilacak.
Di GA4 Explore gunakan Event name = file_download, baris File name, kolom Device category, nilai Event count. Klik PDF bukan bukti unduhan selesai. Desktop mencakup laptop. Uji di Realtime setelah deployment.
