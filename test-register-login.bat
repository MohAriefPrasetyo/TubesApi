@echo off
echo ========================================
echo    TEST REGISTER → LOGIN FLOW
echo ========================================
echo.

echo Step 1: Setup database
npm run simple-test
echo.

echo Step 2: Start backend
start "Backend" cmd /k "npm run dev"
echo Waiting for backend...
timeout /t 5 /nobreak >nul

echo Step 3: Test register API
echo Testing new user registration...
curl -X POST http://localhost:3333/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"test123\",\"role\":\"staff\"}"
echo.
echo.

echo Step 4: Test login with registered user
echo Testing login with registered user...
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\",\"password\":\"test123\"}"
echo.
echo.

echo Step 5: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    REGISTER → LOGIN FLOW TEST READY!
echo ========================================
echo.
echo TESTING STEPS:
echo 1. Open: http://localhost:5173
echo 2. Click "Register" tab
echo 3. Fill: Name, Email, Password, Role
echo 4. Click "Daftar" - should switch to Login tab
echo 5. Email should be pre-filled
echo 6. Enter password and click "Login"
echo 7. Should redirect to dashboard
echo.
echo Backend: http://localhost:3333
echo Frontend: http://localhost:5173
echo.
pause