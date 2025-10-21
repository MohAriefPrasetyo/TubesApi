@echo off
echo ========================================
echo    TEST ADMIN vs STAFF DASHBOARD
echo ========================================
echo.

echo Step 1: Setup database
npm run simple-test
echo.

echo Step 2: Start backend
start "Backend" cmd /k "npm run dev"
echo Waiting for backend...
timeout /t 5 /nobreak >nul

echo Step 3: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    ADMIN vs STAFF TEST READY!
echo ========================================
echo.
echo TEST ACCOUNTS:
echo.
echo 🔧 ADMIN (Full CRUD Access):
echo - Email: admin@riefstore.com
echo - Password: admin123
echo - Features: 
echo   * Produk Management (CRUD)
echo   * Stok Management (CRUD)
echo   * User Management (CRUD)
echo   * Transaksi Management (CRUD)
echo   * Laporan Lengkap + Analytics
echo   * System Settings + Backup
echo.
echo 👁️ STAFF (View Only):
echo - Email: staff@riefstore.com
echo - Password: staff123
echo - Features:
echo   * Lihat informasi stok
echo   * Laporan stok basic
echo   * No CRUD access
echo.
echo Frontend: http://localhost:5173
echo Debug: http://localhost:5173/test
echo.
echo Test dengan login sebagai admin dan staff!
echo.
pause