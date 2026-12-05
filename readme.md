# indoSwalayan

\<p align="center">
&#x20; \<strong>Modern Point of Sales System for Grocery Stores\</strong>
\</p>

\<p align="center">
&#x20; Sistem kasir digital untuk membantu pengelolaan produk, stok, transaksi, dan aktivitas penjualan toko secara lebih efisien.
\</p>

\<p align="center">
&#x20; \<img src="GANTI_DENGAN_URL_LOGO" width="150" alt="indoSwalayan Logo">
\</p>

---

## 📌 About The Project

**indoSwalayan** adalah aplikasi Point of Sales (POS) yang dirancang untuk membantu operasional toko swalayan atau toko kelontong.

Aplikasi ini bertujuan mengurangi kesalahan pencatatan harga dan perhitungan transaksi secara manual, mempermudah pengelolaan persediaan barang, serta membantu pemilik toko memantau aktivitas penjualan.

indoSwalayan terdiri dari dua aplikasi utama:

- **Web Application:** Digunakan oleh Owner untuk mengelola operasional toko.
- **Mobile Application:** Digunakan oleh Kasir untuk melakukan transaksi penjualan.

Kedua aplikasi terhubung melalui backend API dan database yang sama.

## 🎯 Project Objectives

- Mengurangi kesalahan perhitungan transaksi.
- Mempermudah pengelolaan produk dan harga.
- Memantau ketersediaan stok barang.
- Mempercepat transaksi menggunakan barcode scanner.
- Mempermudah pencatatan dan pemantauan penjualan.
- Meningkatkan efisiensi operasional toko.

## ✨ Features

### 👨‍💼 Owner / Pemilik

- Authentication (Login).
- Dashboard untuk melihat ringkasan aktivitas toko.
- Employee Management.
- Menambahkan akun karyawan/kasir.
- Product Management (Create, Read, Update, Delete).
- Mengelola informasi dan harga produk.
- Mengelola stok barang.
- Memantau data transaksi dan penjualan.

### 🧑‍💻 Cashier / Kasir

- Authentication (Login).
- Barcode Scanner menggunakan kamera perangkat.
- Pencarian informasi produk berdasarkan barcode.
- Shopping Cart.
- Mengatur kuantitas produk.
- Perhitungan total pembayaran.
- Cash Payment.
- Non-Cash Payment melalui Midtrans.
- Invoice transaksi.

## 🛠️ Tech Stack

| Category           | Technology                      |
| ------------------ | ------------------------------- |
| Frontend Web       | Next.js, React, TypeScript      |
| Styling            | Tailwind CSS                    |
| Backend            | Node.js, Express.js, TypeScript |
| ORM                | Drizzle ORM                     |
| Database           | PostgreSQL                      |
| Authentication     | JWT, bcryptjs                   |
| Image Storage      | Cloudinary                      |
| Payment Gateway    | Midtrans                        |
| Mobile Application | Flutter, Dart                   |
| HTTP Client        | Axios, HTTP                     |
| Deployment         | Vercel                          |

## 🏗️ Project Architecture

```text
                 +------------------+
                 |    PostgreSQL    |
                 +--------^---------+
                          |
                 +--------+---------+
                 |    Backend API   |
                 | Express + Node.js|
                 +--------^---------+
                          |
               +----------+----------+
               |                     |
       +-------+--------+    +-------+--------+
       |   Web Client   |    |  Mobile Client |
       |    Next.js     |    |     Flutter    |
       +----------------+    +----------------+
              |                     |
            Owner                  Cashier
```

## 📂 Project Structure

```text
indoSwalayan/
│
├── backend/
│   ├── src/
│   ├── drizzle/
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
│
├── mobile/
│   ├── lib/
│   ├── android/
│   ├── images/
│   ├── pubspec.yaml
│   └── ...
│
├── releases/
│   └── android/
│
├── README.md
└── LICENSE
```

_Catatan: Struktur di atas merupakan gambaran direktori utama. Sesuaikan dengan struktur aktual repository._

## ⚙️ Requirements

Pastikan perangkat sudah memiliki:

- Git
- Node.js
- npm
- Flutter SDK
- Dart SDK
- Android Studio / Android SDK
- PostgreSQL Database
- Akun Cloudinary
- Akun Midtrans (untuk pembayaran non-tunai)

Periksa instalasi:

```bash
node --version
npm --version
flutter --version
dart --version
```

## 🚀 Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/newbiejy235/indoSwalayan.git

cd indoSwalayan
```

### 2. Backend Setup

Masuk ke direktori backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Buat file `.env` berdasarkan template:

```bash
cp .env.example .env
```

Untuk Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Konfigurasikan environment variables sesuai kebutuhan aplikasi.

Jalankan database migration:

```bash
npm run migrate
```

Jalankan backend:

```bash
npm run dev
```

Backend siap digunakan setelah server berhasil berjalan.

### 3. Web Client Setup

Buka terminal baru dan masuk ke direktori client:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Konfigurasikan alamat backend API sesuai konfigurasi pada source code.

Jalankan aplikasi:

```bash
npm run dev
```

Buka browser:

```text
http://localhost:3000
```

Untuk production build:

```bash
npm run build
npm run start
```

### 4. Mobile Application Setup

Masuk ke direktori mobile:

```bash
cd mobile
```

Install dependencies:

```bash
flutter pub get
```

Periksa perangkat yang tersedia:

```bash
flutter devices
```

Sesuaikan konfigurasi Base URL API dengan alamat backend yang digunakan.

Jalankan aplikasi:

```bash
flutter run
```

**Catatan:** Untuk Android Emulator standar, localhost komputer dapat diakses melalui `10.0.2.2`. Untuk perangkat fisik, gunakan alamat IP komputer yang dapat dijangkau perangkat.

## 🔐 Environment Configuration

### Backend Environment Variables

Buat file `.env` pada folder backend.

| Variable            | Description                  |
| ------------------- | ---------------------------- |
| DATABASE_URL        | PostgreSQL connection string |
| JWT_SECRET          | JWT authentication secret    |
| CLOUDINARY_URL      | Cloudinary configuration     |
| SMTP_HOST           | SMTP server host             |
| SMTP_PORT           | SMTP server port             |
| SMTP_USER           | SMTP email account           |
| SMTP_PASS           | SMTP password                |
| MAIL_FROM           | Sender email                 |
| OTP_SECRET          | OTP security secret          |
| OTP_EXPIRES_MINUTES | OTP expiration time          |
| OTP_MAX_ATTEMPTS    | Maximum OTP attempts         |

Contoh:

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=your_cloudinary_url

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email
SMTP_PASS=your_app_password

MAIL_FROM="POS System <your_email>"

OTP_SECRET=your_otp_secret
OTP_EXPIRES_MINUTES=5
OTP_MAX_ATTEMPTS=5
```

**Important:** Jangan pernah mengunggah file `.env` atau membagikan secret key ke publik.

### API Configuration

Web dan mobile harus menggunakan alamat backend API yang sesuai.

| Application       | API Base URL            |
| ----------------- | ----------------------- |
| Local Development | `http://localhost:PORT` |
| Android Emulator  | `http://10.0.2.2:PORT`  |
| Production        | `ISI_URL_BACKEND_KAMU`  |

Ganti alamat dan port sesuai konfigurasi backend.

## 📱 Android Application

Aplikasi Android digunakan oleh kasir untuk melakukan transaksi penjualan.

**Download Application:**

[Download indoSwalayan APK](releases/android/)

| Information             | Details          |
| ----------------------- | ---------------- |
| Application Name        | indoSwalayan     |
| Platform                | Android          |
| Framework               | Flutter          |
| Current Version         | 1.0.0            |
| Minimum Android Version | ISI_VERSI        |
| Package Name            | ISI_PACKAGE_NAME |

### Build APK

Masuk ke direktori mobile:

```bash
cd mobile
```

Jalankan:

```bash
flutter clean
flutter pub get
flutter build apk --release
```

Hasil APK:

```text
build/app/outputs/flutter-apk/app-release.apk
```

Simpan APK hasil build ke folder `releases/android/`.

## 💳 Payment Integration

indoSwalayan menggunakan Midtrans sebagai payment gateway untuk mendukung pembayaran non-tunai.

Metode pembayaran:

- Cash Payment.
- Non-Cash Payment.

Pastikan konfigurasi Midtrans telah diatur dengan benar sebelum melakukan pengujian transaksi.

Gunakan environment Sandbox untuk pengujian dan Production untuk transaksi sebenarnya.

## ☁️ Deployment

| Component           | Platform              |
| ------------------- | --------------------- |
| Web Application     | Vercel                |
| Backend API         | ISI PLATFORM          |
| Database            | PostgreSQL / Neon     |
| Image Storage       | Cloudinary            |
| Payment Gateway     | Midtrans              |
| Android Application | APK / GitHub Releases |

### Deployment Steps

1. Siapkan database production.
2. Konfigurasikan environment variables backend.
3. Deploy backend API.
4. Konfigurasikan API URL pada web client.
5. Deploy web client.
6. Konfigurasikan API URL pada aplikasi mobile.
7. Build APK release.
8. Lakukan pengujian pada perangkat Android.

## 🧪 Testing

Sebelum aplikasi digunakan, lakukan pengujian terhadap:

- Authentication dan authorization.
- Pengelolaan produk.
- Pengelolaan stok.
- Pemindaian barcode.
- Perhitungan total transaksi.
- Pembayaran tunai.
- Pembayaran non-tunai.
- Pembuatan invoice.
- Koneksi antara frontend dan backend.

## 🔒 Security

Beberapa hal yang perlu diperhatikan:

- Gunakan JWT untuk autentikasi.
- Validasi data transaksi pada backend.
- Jangan mempercayai total transaksi yang dikirim client tanpa perhitungan ulang di server.
- Jangan menyimpan secret key pada frontend.
- Gunakan HTTPS pada production.
- Lindungi kredensial database dan payment gateway.
- Lakukan backup database secara berkala.

## 🤝 Contribution

Kontribusi sangat terbuka untuk pengembangan proyek ini.

1. Fork repository.
2. Buat branch baru.
3. Lakukan perubahan.
4. Commit perubahan.
5. Push ke branch.
6. Buat Pull Request.

Contoh:

```bash
git checkout -b feature/new-feature

git add .

git commit -m "feat: add new feature"

git push origin feature/new-feature
```

## 📄 License

Proyek ini menggunakan **MIT License**.

Lihat file [LICENSE](LICENSE) untuk informasi lebih lanjut.

---

\<p align="center"> Developed by \<a href="[https://github.com/newbiejy235](https://github.com/newbiejy235)">newbiejy235\</a> \</p>

\<p align="center"> \<strong>indoSwalayan — Simplify Your Store Management.\</strong> \</p>

# indoSwalayan Android Releases

Folder ini berisi file distribusi aplikasi Android indoSwalayan.

## Latest Release

| Information  | Details                 |
| ------------ | ----------------------- |
| Version      | v1.0.0                  |
| Release Date | YYYY-MM-DD              |
| Platform     | Android                 |
| Build        | Release                 |
| APK File     | indoSwalayan-v1.0.0.apk |

## Download

Pilih versi aplikasi yang ingin diunduh:

- [![Download APK](https://img.shields.io/badge/Download-Android_APK-2ea44f?style=for-the-badge&logo=android)](https://github.com/newbiejy235/indoSwalayan/releases/latest/download/indoSwalayan-v1.0.0.apk)

## Installation

1. Download file APK.
2. Buka file APK pada perangkat Android.
3. Izinkan instalasi dari sumber yang diizinkan jika diminta.
4. Tekan Install.
5. Buka aplikasi indoSwalayan.

## Version History

### v1.0.0

**Release Date:** YYYY-MM-DD

Changes:

- Initial release.
- ISI FITUR UTAMA.
- ISI PERBAIKAN.

---

For newer versions, update this documentation accordingly.
