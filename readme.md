<p align="center">
  <img src="client/public/images/indoSwalayan2.png" width="150" alt="indoSwalayan Logo">
</p>

<h1 align="center">indoSwalayan</h1>

<p align="center">
  <strong>Modern Point of Sales System for Grocery Stores</strong>
</p>

<p align="center">
  Sistem kasir digital untuk membantu pengelolaan produk, stok, transaksi, dan aktivitas penjualan toko secara lebih efisien.
</p>

<p align="center">
  <a href="https://github.com/newbiejy235/indoSwalayan/releases/tag/v1.0.0">
    <img src="https://img.shields.io/badge/Download-Android_APK-2ea44f?style=for-the-badge&logo=android" alt="Download Android APK">
  </a>
</p>

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Tujuan Proyek](#tujuan-proyek)
- [Fitur](#fitur)
- [Tech Stack](#tech-stack)
- [Arsitektur Proyek](#arsitektur-proyek)
- [Struktur Proyek](#struktur-proyek)
- [Requirements](#requirements)
- [Installation & Setup](#installation--setup)
- [Environment Configuration](#environment-configuration)
- [Android Application](#android-application)
- [Payment Integration](#payment-integration)
- [Deployment](#deployment)
- [Testing](#testing)
- [Security](#security)
- [Contribution](#contribution)
- [License](#license)

## Tentang Proyek

**indoSwalayan** adalah aplikasi Point of Sales (POS) yang dirancang untuk membantu operasional toko swalayan atau toko kelontong.

Aplikasi ini bertujuan mengurangi kesalahan pencatatan harga dan perhitungan transaksi secara manual, mempermudah pengelolaan persediaan barang, serta membantu pemilik toko memantau aktivitas penjualan.

indoSwalayan terdiri dari dua aplikasi utama:

- **Web Application:** Digunakan oleh Owner untuk mengelola operasional toko.
- **Mobile Application:** Digunakan oleh Kasir untuk melakukan transaksi penjualan.

Kedua aplikasi terhubung melalui backend API dan database yang sama.

## Tujuan Proyek

- Mengurangi kesalahan perhitungan transaksi.
- Mempermudah pengelolaan produk dan harga.
- Memantau ketersediaan stok barang.
- Mempercepat transaksi menggunakan barcode scanner.
- Mempermudah pencatatan dan pemantauan penjualan.
- Meningkatkan efisiensi operasional toko.

## Fitur

### Owner / Pemilik

- Authentication (Login).
- Dashboard untuk melihat ringkasan aktivitas toko.
- Melihat statistik penjualan, pendapatan, dan produk terpopuler.
- Employee Management.
- Menambahkan akun karyawan/kasir.
- Product Management (Create, Read, Update, Delete).
- Mengelola informasi dan harga produk.
- Mengelola stok barang.
- Memantau data transaksi dan penjualan.
- Reset password melalui OTP email.

### Cashier / Kasir

- Authentication (Login).
- Barcode Scanner menggunakan kamera perangkat.
- Pencarian informasi produk berdasarkan barcode.
- Shopping Cart.
- Mengatur kuantitas produk.
- Perhitungan total pembayaran.
- Cash Payment.
- Non-Cash Payment melalui Midtrans.
- Invoice transaksi.
- Mengubah password akun.

## Tech Stack

| Category           | Technology                                                    |
| ------------------ | ------------------------------------------------------------- |
| Frontend Web       | Next.js 16, React 19, TypeScript                              |
| Styling            | Tailwind CSS v4, shadcn/ui                                    |
| Backend            | Node.js, Express.js 5, TypeScript                             |
| ORM                | Drizzle ORM                                                   |
| Database           | PostgreSQL (Neon)                                             |
| Authentication     | JWT, bcryptjs                                                 |
| Image Storage      | Cloudinary, Multer                                            |
| Payment Gateway    | Midtrans                                                      |
| Email / OTP        | Nodemailer, OTP                                               |
| Mobile Application | Flutter, Dart, mobile_scanner, http, webview_flutter          |
| Deployment         | Vercel                                                        |

## Arsitektur Proyek

```text
                 +------------------+
                 |    PostgreSQL    |
                 |      (Neon)      |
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

## Struktur Proyek

```text
indoSwalayan/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── validation/
│   │   └── index.ts
│   ├── drizzle.config.ts
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── public/
│   ├── utils/
│   └── package.json
│
├── mobile/
│   ├── lib/
│   ├── android/
│   ├── ios/
│   ├── images/
│   ├── pubspec.yaml
│   └── ...
│
├── README.md
└── LICENSE
```

Catatan: File APK tidak disimpan di dalam repository. File distribusi Android tersedia melalui **GitHub Releases**.

## Requirements

Pastikan perangkat sudah memiliki:

- Git
- Node.js
- npm
- Flutter SDK
- Dart SDK
- Android Studio / Android SDK
- PostgreSQL Database (Neon)
- Akun Cloudinary
- Akun Midtrans (untuk pembayaran non-tunai)
- Akun SMTP email (untuk OTP reset password)

Periksa instalasi:

```bash
node --version
npm --version
flutter --version
dart --version
```

## Installation & Setup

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

Backend berjalan pada:

```text
http://localhost:8000
```

### 3. Web Client Setup

Buka terminal baru dan masuk ke direktori client:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Buat file `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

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

Base URL API pada mobile dapat disesuaikan di:

```text
lib/service/api.dart
```

Jalankan aplikasi:

```bash
flutter run
```

**Catatan:** Untuk Android Emulator standar, localhost komputer dapat diakses melalui `10.0.2.2`. Untuk perangkat fisik, gunakan alamat IP komputer yang dapat dijangkau perangkat.

## Environment Configuration

### Backend Environment Variables

Buat file `.env` pada folder backend.

| Variable            | Description                  |
| ------------------- | ---------------------------- |
| DATABASE_URL        | PostgreSQL connection string |
| JWT_SECRET          | JWT authentication secret    |
| CLOUDINARY_URL      | Cloudinary configuration     |
| SMTP_HOST           | SMTP server host             |
| SMTP_PORT           | SMTP server port             |
| SMTP_SECURE         | SMTP secure connection       |
| SMTP_USER           | SMTP email account           |
| SMTP_PASS           | SMTP password                |
| MAIL_FROM           | Sender email                 |
| OTP_SECRET          | OTP security secret          |
| OTP_EXPIRES_MINUTES | OTP expiration time          |
| OTP_MAX_ATTEMPTS    | Maximum OTP attempts         |
| SECRET              | Midtrans server key          |
| NEXT_PUBLIC_CLIENT  | Midtrans client key          |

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

SECRET=your_midtrans_server_key
NEXT_PUBLIC_CLIENT=your_midtrans_client_key
```

**Important:** Jangan pernah mengunggah file `.env` atau membagikan secret key ke publik.

### API Configuration

Web dan mobile harus menggunakan alamat backend API yang sesuai.

| Application       | API Base URL                     |
| ----------------- | -------------------------------- |
| Local Development | `http://localhost:8000`          |
| Android Emulator  | `http://10.0.2.2:8000`           |
| Production        | `https://indo-swalayan.vercel.app` |

Ganti alamat dan port sesuai konfigurasi backend.

## Android Application

Aplikasi Android digunakan oleh kasir untuk melakukan transaksi penjualan.

**Download Application:**

[Download indoSwalayan APK v1.0.0](https://github.com/newbiejy235/indoSwalayan/releases/download/v1.0.0/app-release.apk)

| Information             | Details                  |
| ----------------------- | ------------------------ |
| Application Name        | indoSwalayan             |
| Platform                | Android                  |
| Framework               | Flutter                  |
| Current Version         | 1.0.0                    |
| Release Date            | 2026-12-05               |
| Minimum Android Version | Android 7.0 (API 24)     |
| Package Name            | `com.example.mobile`     |
| APK File                | `app-release.apk`        |
| Build Type              | Release                  |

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

### Installation

1. Download file APK.
2. Buka file APK pada perangkat Android.
3. Izinkan instalasi dari sumber yang diizinkan jika diminta.
4. Tekan Install.
5. Buka aplikasi indoSwalayan.

### Version History

#### v1.0.0

**Release Date:** 2026-12-05

Changes:

- Initial release.
- Login kasir dan owner.
- Barcode scanner menggunakan kamera perangkat.
- Shopping cart dan pengaturan kuantitas produk.
- Pembayaran tunai dan non-tunai melalui Midtrans.
- Invoice transaksi.
- Dashboard, pengelolaan produk, pengelolaan karyawan, dan riwayat transaksi pada web owner.
- Reset password melalui OTP email.

## Payment Integration

indoSwalayan menggunakan Midtrans sebagai payment gateway untuk mendukung pembayaran non-tunai.

Metode pembayaran:

- Cash Payment.
- Non-Cash Payment.

Pastikan konfigurasi Midtrans telah diatur dengan benar sebelum melakukan pengujian transaksi.

Gunakan environment Sandbox untuk pengujian dan Production untuk transaksi sebenarnya.

## Deployment

| Component           | Platform                              |
| ------------------- | ------------------------------------- |
| Web Application     | Vercel                                |
| Backend API         | Vercel (`https://indo-swalayan.vercel.app`) |
| Database            | PostgreSQL / Neon                     |
| Image Storage       | Cloudinary                            |
| Payment Gateway     | Midtrans                              |
| Android Application | APK / GitHub Releases                 |

### Deployment Steps

1. Siapkan database production.
2. Konfigurasikan environment variables backend.
3. Deploy backend API.
4. Konfigurasikan API URL pada web client.
5. Deploy web client.
6. Konfigurasikan API URL pada aplikasi mobile.
7. Build APK release.
8. Lakukan pengujian pada perangkat Android.

## Testing

Sebelum aplikasi digunakan, lakukan pengujian terhadap:

- Authentication dan authorization.
- Pengelolaan produk.
- Pengelolaan stok.
- Pemindaian barcode.
- Perhitungan total transaksi.
- Pembayaran tunai.
- Pembayaran non-tunai.
- Pembuatan invoice.
- Reset password melalui OTP.
- Koneksi antara frontend dan backend.

## Security

Beberapa hal yang perlu diperhatikan:

- Gunakan JWT untuk autentikasi.
- Validasi data transaksi pada backend.
- Jangan mempercayai total transaksi yang dikirim client tanpa perhitungan ulang di server.
- Jangan menyimpan secret key pada frontend.
- Gunakan HTTPS pada production.
- Lindungi kredensial database dan payment gateway.
- Lakukan backup database secara berkala.

## Contribution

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

## License

Proyek ini menggunakan **MIT License**.

Lihat file [LICENSE](LICENSE) untuk informasi lebih lanjut.

---

<p align="center">
  Developed by <a href="https://github.com/newbiejy235">newbiejy235</a>
</p>

<p align="center">
  <strong>indoSwalayan — Simplify Your Store Management.</strong>
</p>
