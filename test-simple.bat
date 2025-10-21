@echo off
echo ========================================
echo    RIEFSTORE VERSI SEDERHANA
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
echo RIEFSTORE - Sistem Stok Sepatu Sederhana
echo.
echo ADMIN (4 Aksi Utama):
echo - Email: admin@riefstore.com
echo - Password: admin123
echo - Fitur: 
echo   * Tambah Stok Baru
echo   * Lihat Detail Stok
echo   * Perbarui Stok
echo   * Hapus Stok
echo.
echo STAFF (2 Aksi):
echo - Email: staff@riefstore.com
echo - Password: staff123
echo - Fitur:
echo   * Lihat Detail Stok
echo   * Buat Laporan
echo.
echo Frontend: http://localhost:5173
echo.
pause