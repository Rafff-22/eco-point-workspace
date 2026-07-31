# Product Requirements Document (PRD)

## Nama Produk: Eco-Point (Sistem Bank Sampah Digital)
**Versi:** 1.0 (MVP)
**Platform:** Web (Admin) & Mobile (Nasabah)
**Project Lead:** Rafi Khairan

### 1. Ringkasan Eksekutif
Eco-Point adalah aplikasi digitalisasi bank sampah dengan konsep "Ubah Sampah Jadi Rupiah". Proyek ini merupakan evolusi dari aplikasi desktop standalone menjadi sistem Client-Server berbasis cloud. Tujuannya adalah memberikan kemudahan bagi petugas dalam mencatat transaksi secara otomatis, sekaligus memberikan transparansi real-time bagi nasabah untuk memantau saldo poin mereka melalui perangkat mobile.

### 2. Target Pengguna
- **Admin / Petugas (Platform Web):** Fokus pada kecepatan data entry, mengelola daftar nasabah, dan mencatat setoran harian.
- **Nasabah / Warga (Platform Mobile):** Fokus pada kemudahan akses, memantau "Total Poin", dan mengecek riwayat transaksi.

### 3. Fitur Utama & Acceptance Criteria
#### Web Admin (React.js)
- **Autentikasi:** Menggunakan kredensial Admin. Berhasil login memunculkan dashboard.
- **Manajemen Nasabah:** Form input nama dan password nasabah. Data tersimpan di database.
- **Input Transaksi:** Pilih nama nasabah, pilih jenis (Plastik/Elektronik), isi berat (kg). Poin otomatis terhitung dan saldo nasabah bertambah.

#### Mobile Nasabah (Flutter)
- **Autentikasi:** Login dengan kredensial yang dibuat Admin.
- **Dashboard:** Layar utama menampilkan angka Total Poin yang ter-update.
- **Riwayat:** List berisi Tanggal, Jenis Sampah, Berat, dan Poin.

### 4. Tech Stack & Arsitektur
- **Arsitektur:** RESTful API (Client-Server)
- **Backend:** Java Spring Boot (OOP, enkapsulasi, dan polimorfisme untuk kalkulasi poin).
- **Database:** MySQL.
- **Frontend Web:** React.js / Vue.js.
- **Frontend Mobile:** Flutter.
- **Security:** JWT (JSON Web Token).

### 5. Skema Database
1. `users` (id, username, password_hash, role ['ADMIN', 'NASABAH'])
2. `nasabah` (id, user_id, nama_lengkap, total_poin)
3. `transaksi` (id, nasabah_id, jenis_sampah ['PLASTIK', 'ELEKTRONIK'], berat_kg, poin_didapat, created_at)

### 6. Kontrak REST API
- `POST /api/auth/login`
- `GET /api/admin/nasabah`
- `POST /api/admin/nasabah`
- `POST /api/admin/transaksi` (Kalkulasi: Plastik = 2000/kg, Elektronik = 5000/kg)
- `GET /api/nasabah/dashboard`
- `GET /api/nasabah/transaksi`
