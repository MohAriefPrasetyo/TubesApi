@echo off
echo ========================================
echo    FIX LOGIN RIEFSTORE LENGKAP
echo ========================================
echo.

echo Step 1: Kill semua proses node
taskkill /f /im node.exe 2>nul
timeout /t 3 /nobreak >nul

echo Step 2: Setup database fresh
npm run simple-test
echo.

echo Step 3: Start backend
start "Backend" cmd /k "npm run dev"
echo Menunggu backend start...
timeout /t 8 /nobreak >nul

echo Step 4: Test API login langsung
echo Testing login API...
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo Step 5: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    LOGIN FIX SELESAI!
echo ========================================
echo.
echo Coba login sekarang:
echo.
echo ADMIN:
echo Email: admin@riefstore.com
echo Password: admin123
echo.
echo STAFF:
echo Email: staff@riefstore.com
echo Password: staff123
echo.
echo Frontend: http://localhost:5173
echo Backend: http://localhost:3333
echo.
pause