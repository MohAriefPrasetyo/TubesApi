@echo off
echo ========================================
echo    TEST RIEFSTORE - STOK SEPATU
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
echo    RIEFSTORE STOK SEPATU READY!
echo ========================================
echo.
echo 👟 SISTEM STOK SEPATU
echo.
echo 🔧 ADMIN (Full CRUD Stok):
echo - Email: admin@riefstore.com
echo - Password: admin123
echo - Features: 
echo   * ➕ Tambah Stok Sepatu
echo   * 👁️ Lihat Semua Stok
echo   * ✏️ Update Stok
echo   * 🗑️ Hapus Stok
echo   * 📊 Laporan & Analytics
echo.
echo 👁️ STAFF (View Only):
echo - Email: staff@riefstore.com
echo - Password: staff123
echo - Features:
echo   * 👁️ Lihat stok sepatu (Nike, Adidas, Converse, Vans)
echo   * 📄 Laporan stok basic
echo.
echo Frontend: http://localhost:5173
echo.
echo Test sistem stok sepatu!
echo.
pause