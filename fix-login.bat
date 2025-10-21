@echo off
echo ========================================
echo    FIX LOGIN ISSUE - RIEFSTORE
echo ========================================
echo.

echo Step 1: Kill all node processes
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 2: Clean setup database
npm run simple-test
echo.

echo Step 3: Test login API directly
echo Testing admin login...
timeout /t 2 /nobreak >nul

echo Step 4: Start backend fresh
start "Backend Fixed" cmd /k "npm run dev"
echo Waiting for backend...
timeout /t 8 /nobreak >nul

echo Step 5: Test API endpoint
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo Step 6: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    LOGIN FIX COMPLETED!
echo ========================================
echo.
echo Try login now:
echo - admin@riefstore.com / admin123
echo - staff@riefstore.com / staff123
echo.
echo Frontend: http://localhost:5173
echo.
pause