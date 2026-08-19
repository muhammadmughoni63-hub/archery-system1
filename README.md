# Sistem Lomba Panahan (Firebase Realtime)

## Struktur File
- `index.html` — Dashboard ringkasan
- `admin.html` — Kelola atlet, QR Code, Excel, ranking, bracket, aduan
- `juri.html` — Halaman input skor (dibuka lewat QR Code per atlet)
- `scoreboard.html` — Tampilan besar untuk layar proyektor
- `firebase-config.js` — Konfigurasi Firebase (**wajib diisi sebelum dipakai**)
- `common.js` — Fungsi bantu bersama (perhitungan skor & ranking)
- `style.css` — Gaya tampilan bersama
- `database.rules.json` — Contoh Firebase Rules untuk tahap uji coba

## Langkah Setup

1. **Buat Project Firebase**
   Buka https://console.firebase.google.com → Add Project.

2. **Aktifkan Realtime Database**
   Menu Build → Realtime Database → Create Database → pilih lokasi (mis. Singapore).

3. **Atur Rules (tahap uji coba)**
   Tempel isi `database.rules.json` ke tab Rules, lalu Publish.
   ⚠️ Sebelum lomba resmi go-live secara publik, perketat rules ini agar tidak sembarang orang bisa menulis data.

4. **Ambil Config Web App**
   Project Settings → General → "Your apps" → Add app (Web) → salin objek `firebaseConfig`.

5. **Isi `firebase-config.js`**
   Ganti seluruh nilai `GANTI_...` dengan config asli dari langkah 4.

6. **Jalankan**
   - Untuk uji coba lokal: buka `index.html` langsung di browser, atau jalankan server statis
     (`npx serve .` / ekstensi Live Server).
   - Untuk deploy: unggah seluruh isi folder ini ke **GitHub Pages** atau **Netlify**
     (drag-and-drop folder ke Netlify juga bisa).

## Alur Penggunaan Saat Lomba
1. Admin membuka `admin.html`, menambahkan atlet satu-satu atau lewat Upload Excel.
2. Admin membuka QR Code tiap atlet (tombol "QR Juri") dan mencetak/menampilkannya di meja bantalan masing-masing.
3. Juri memindai QR Code dengan HP → otomatis membuka `juri.html?id=...` untuk atlet tersebut → input skor per rambahan.
4. Admin memantau ranking realtime di `admin.html`, dan proyektor menampilkan `scoreboard.html` di layar besar (klik "Buka Live Scoreboard" agar terbuka tab baru, lalu jadikan fullscreen dengan F11).
5. Setelah kualifikasi selesai, admin membuat Bracket dari ranking tiap kategori dan mengklik pemenang tiap pertandingan — hasilnya realtime ke semua perangkat admin yang terbuka.
6. Aduan/protes dapat diajukan lewat menu Aduan di `admin.html` dan statusnya diperbarui oleh admin.
