@echo off
echo ========================================
echo    TEST LOGIN MANUAL
echo ========================================
echo.

echo Testing backend API endpoints...
echo.

echo 1. Test root endpoint:
curl http://localhost:3333/
echo.
echo.

echo 2. Test admin login:
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo 3. Test staff login:
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"staff@riefstore.com\",\"password\":\"staff123\"}"
echo.
echo.

echo 4. Test register new user:
curl -X POST http://localhost:3333/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"test123\",\"role\":\"staff\"}"
echo.
echo.

pause