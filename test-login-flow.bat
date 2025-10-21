@echo off
echo ========================================
echo    TEST LOGIN FLOW RIEFSTORE
echo ========================================
echo.

echo Step 1: Setup database
npm run simple-test
echo.

echo Step 2: Start backend
start "Backend" cmd /k "npm run dev"
echo Waiting for backend...
timeout /t 5 /nobreak >nul

echo Step 3: Test login API
echo Testing admin login...
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo Step 4: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    LOGIN FLOW TEST READY!
echo ========================================
echo.
echo 1. Open: http://localhost:5173
echo 2. Login with: admin@riefstore.com / admin123
echo 3. Should redirect to dashboard automatically
echo.
echo Backend: http://localhost:3333
echo Frontend: http://localhost:5173
echo.
pause