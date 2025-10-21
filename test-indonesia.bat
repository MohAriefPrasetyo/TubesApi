@echo off
echo ========================================
echo    RIEFSTORE BAHASA INDONESIA
echo ========================================
echo.

echo Langkah 1: Setup database
npm run simple-test
echo.

echo Langkah 2: Memulai backend
start "Backend" cmd /k "npm run dev"
echo Menunggu backend...
timeout /t 5 /nobreak >nul

echo Langkah 3: Memulai frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    RIEFSTORE SIAP DIGUNAKAN!
echo ========================================
echo.
echo RIEFSTORE - Sistem Manajemen Stok Sepatu
echo.
echo AKSES ADMIN:
echo - Email: admin@riefstore.com
echo - Password: admin123
echo - Fitur: Tambah, Lihat, Perbarui, Hapus Stok
echo.
echo AKSES STAFF:
echo - Email: staff@riefstore.com
echo - Password: staff123
echo - Fitur: Lihat Detail, Buat Laporan (terbatas)
echo.
echo Semua dalam Bahasa Indonesia!
echo Frontend: http://localhost:5173
echo.
pause