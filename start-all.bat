@echo off
echo ========================================
echo    START RIEFSTORE ALL-IN-ONE
echo ========================================
echo.

echo Membersihkan proses lama...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Setup database dan users...
npm run simple-test

echo.
echo Starting backend...
start "RiefStore Backend" cmd /k "npm run dev"

echo.
echo Menunggu backend siap...
timeout /t 10 /nobreak >nul

echo.
echo Testing login API...
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"

echo.
echo.
echo Starting frontend...
start "RiefStore Frontend" cmd /k "cd riefstore-frontend && npm run dev"

echo.
echo ========================================
echo    RIEFSTORE STARTED SUCCESSFULLY!
echo ========================================
echo.
echo Backend: http://localhost:3333
echo Frontend: http://localhost:5173
echo.
echo LOGIN CREDENTIALS:
echo.
echo ADMIN:
echo Email: admin@riefstore.com
echo Password: admin123
echo.
echo STAFF:
echo Email: staff@riefstore.com  
echo Password: staff123
echo.
echo Jika masih tidak bisa login, jalankan:
echo test-login-manual.bat
echo.
pause