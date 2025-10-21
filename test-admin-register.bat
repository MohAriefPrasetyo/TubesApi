@echo off
echo ========================================
echo    TEST ADMIN REGISTRATION
echo ========================================
echo.

echo Testing admin registration via API...
echo.

echo 1. Register new admin user:
curl -X POST http://localhost:3333/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"New Admin\",\"email\":\"newadmin@riefstore.com\",\"password\":\"admin123\",\"role\":\"admin\"}"
echo.
echo.

echo 2. Login with new admin:
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"newadmin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo 3. Login with original admin:
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

pause