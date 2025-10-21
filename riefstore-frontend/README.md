# RiefStore Desktop

Aplikasi desktop RiefStore - Sistem Management Stok Gudang menggunakan React.js yang terhubung dengan backend Adonis.js.

## Fitur

- ✅ Login dengan JWT Authentication
- ✅ Dashboard dengan statistik real-time
- ✅ Interface desktop yang user-friendly
- ✅ Protected routes
- ✅ API integration dengan Axios

## Teknologi

- React.js 19
- Vite
- React Router DOM
- Axios
- CSS3

## Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka browser di http://localhost:5173

## Struktur Project

```
src/
├── components/
│   ├── auth/          # Komponen Login & Register
│   ├── layout/        # Layout utama aplikasi
│   └── common/        # Komponen umum
├── pages/             # Halaman utama
├── services/          # API services
└── utils/             # Utility functions
```

## API Endpoints

Backend berjalan di http://localhost:3333

- POST /auth/register - Registrasi user
- POST /auth/login - Login user
- POST /auth/logout - Logout user
- GET /auth/profile - Get user profile

## Default Accounts

Setelah menjalankan aplikasi, tersedia akun default:

**Admin Account:**
- Email: admin@riefstore.com
- Password: admin123
- Role: Admin

**Staff Account:**
- Email: staff@riefstore.com
- Password: staff123
- Role: Staff

## Cara Login

1. **Login dengan akun yang sudah ada:** Gunakan tab "Login" dan masukkan email/password
2. **Buat akun baru:** Gunakan tab "Register" untuk membuat akun baru