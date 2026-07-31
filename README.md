# 🌿 Eco-Point — Digital Waste Bank System

Eco-Point adalah aplikasi digitalisasi bank sampah modern dengan konsep **"Ubah Sampah Jadi Rupiah"**. Proyek ini dirancang sebagai sistem *Client-Server* berbasis cloud yang menghubungkan petugas bank sampah melalui platform Web Admin dan nasabah melalui aplikasi seluler (Mobile).

---

## 🚀 Tech Stack & Architecture

- **Arsitektur:** RESTful API (Client-Server Architecture)
- **Backend:** Java 21, Spring Boot 3.3, Spring Data JPA, H2 Database (In-Memory / MySQL compatible)
- **Frontend Web (Admin):** React.js 18, Vite, Tailwind CSS, Axios, Lucide React, React Router
- **Frontend Mobile (Nasabah):** Flutter 3, Dart, HTTP Provider, Material Design 3

---

## 🧠 Penerapan Konsep OOP & Design Patterns (Java Backend)

Backend Eco-Point dibangun dengan menerapkan prinsip **SOLID** dan konsep **Object-Oriented Programming (OOP)** tingkat lanjut:

1. **Polimorfisme & Abstract Class (`KategoriSampah`)**:
   - Kalkulasi poin sampah dihitung secara polimorfik melalui abstract class `KategoriSampah` dan subclass turunannya (`SampahPlastik` dengan rate 2.000 poin/kg dan `SampahElektronik` dengan rate 5.000 poin/kg).
2. **Factory Design Pattern (`TrashCategoryFactory`)**:
   - Digunakan untuk mengabstraksi pembuatan dan pemilihan objek kategori sampah berdasarkan jenis input secara dinamis dan aman.
3. **Enkapsulasi Data (`Entity` & `DTO`)**:
   - Pemisahan yang jelas antara entitas database JPA (`User`, `Nasabah`, `Transaksi`) dengan *Data Transfer Object* (`RegisterNasabahRequest`, `TransaksiRequest`, `NasabahResponse`, `TransaksiResponse`) menggunakan Lombok.
4. **Transactional Safety (`@Transactional`)**:
   - Pencatatan transaksi setoran sampah dan akumulasi poin saldo nasabah dijalankan dalam satu transaksi database yang aman dan konsisten.

---

## ✨ Fitur Utama

### 1. Web Admin (`/frontend-web`)
- **Autentikasi & Dashboard:** Manajemen data nasabah dan pemantauan statistik bank sampah.
- **Manajemen Nasabah:** Form pendaftaran nasabah baru (nama lengkap, username, password) yang langsung tersimpan ke database.
- **Input Setoran Transaksi:** Pilihan nasabah, pemilihan kategori sampah (`PLASTIK` / `ELEKTRONIK`), input berat (kg), serta kalkulasi poin otomatis.

### 2. Mobile Nasabah (`/frontend-mobile`)
- **Simulasi Login Nasabah:** Pemilihan akun nasabah untuk masuk ke portal pribadi.
- **Dashboard Poin Nasabah:** Kartu besar menampilkan **"Total Poin Saya"** yang ter-update secara real-time.
- **Riwayat Transaksi:** Daftar lengkap riwayat setoran sampah beserta rincian jenis sampah, berat (kg), perolehan poin, dan tanggal transaksi.

---

## 🛠️ Cara Menjalankan Aplikasi

### 1. Menjalankan Backend (Spring Boot)
1. Masuk ke direktori `backend`:
   ```bash
   cd backend
   ```
2. Jalankan aplikasi menggunakan Gradle (atau import project ke IntelliJ IDEA / VS Code):
   ```bash
   ./gradlew bootRun
   # Atau di Windows Command Prompt:
   gradlew.bat bootRun
   ```
3. Backend akan berjalan di `http://localhost:8080`.
4. H2 Console dapat diakses di `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:ecopoint_db`, User: `sa`, Password: `password`).

### 2. Menjalankan Frontend Web Admin (React)
1. Buka terminal baru dan masuk ke direktori `frontend-web`:
   ```bash
   cd frontend-web
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Jalankan development server:
   ```bash
   npm run dev
   ```
4. Akses Web Admin di browser: `http://localhost:3000`.

### 3. Menjalankan Frontend Mobile (Flutter)
1. Buka terminal baru dan masuk ke direktori `frontend-mobile`:
   ```bash
   cd frontend-mobile
   ```
2. Install dependencies:
   ```bash
   flutter pub get
   ```
3. Jalankan aplikasi di Emulator / Chrome:
   ```bash
   flutter run -d chrome
   # Atau pada emulator Android (pastikan URL backend di api_service.dart menggunakan http://10.0.2.2:8080/api)
   flutter run
   ```

---

## 👤 Author & Credit

- **Project Lead / Developer:** Muhammad Josan Rafilla
- **Project:** Eco-Point Digital Waste Bank System (Version 1.0 MVP)
