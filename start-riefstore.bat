@echo off
echo ========================================
echo    RIEFSTORE DESKTOP - MANAGEMENT STOK
echo ========================================
echo.
echo Memulai aplikasi RiefStore Desktop...
echo.

echo [1/3] Setup database dan users...
npm run simple-test

echo [2/3] Memulai Backend (Adonis.js)...
start "RiefStore Backend" cmd /k "cd /d %~dp0 && npm run dev"

timeout /t 5 /nobreak >nul

echo [3/3] Memulai Desktop App (React.js)...
start "RiefStore Desktop" cmd /k "cd /d %~dp0riefstore-frontend && npm run dev"

echo.
echo ========================================
echo  RIEFSTORE DESKTOP BERHASIL DIJALANKAN!
echo ========================================
echo.
echo Backend API: http://localhost:3333
echo Desktop App: http://localhost:5173
echo.
echo DEFAULT ACCOUNTS:
echo Admin - Email: admin@riefstore.com, Password: admin123
echo Staff - Email: staff@riefstore.com, Password: staff123
echo.
echo Atau buat akun baru melalui tab Register
echo.
echo Tekan tombol apapun untuk menutup...
pause >nul