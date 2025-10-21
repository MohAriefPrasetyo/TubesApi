@echo off
echo ========================================
echo    FIX ADMIN LOGIN RIEFSTORE
echo ========================================
echo.

echo Step 1: Pastikan admin user ada
npm run create-admin
echo.

echo Step 2: Kill proses lama
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 3: Start backend
start "Backend" cmd /k "npm run dev"
echo Menunggu backend...
timeout /t 8 /nobreak >nul

echo Step 4: Test admin login
echo Testing admin login API...
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo Step 5: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    ADMIN LOGIN READY!
echo ========================================
echo.
echo ADMIN LOGIN CREDENTIALS:
echo Email: admin@riefstore.com
echo Password: admin123
echo Role: admin
echo.
echo STAFF LOGIN CREDENTIALS:
echo Email: staff@riefstore.com
echo Password: staff123
echo Role: staff
echo.
echo Frontend: http://localhost:5173
echo.
echo Coba login sebagai admin sekarang!
echo.
pause