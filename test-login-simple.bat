@echo off
echo ========================================
echo    TEST LOGIN SEDERHANA
echo ========================================
echo.

echo Pastikan backend running...
timeout /t 2 /nobreak >nul

echo.
echo Test 1: Root endpoint
curl http://localhost:3333/
echo.
echo.

echo Test 2: Admin login
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo Test 3: Staff login
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"staff@riefstore.com\",\"password\":\"staff123\"}"
echo.
echo.

echo Test 4: Register test user
curl -X POST http://localhost:3333/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"test123\",\"role\":\"admin\"}"
echo.
echo.

echo Test 5: Login with test user
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@test.com\",\"password\":\"test123\"}"
echo.
echo.

pause