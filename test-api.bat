@echo off
echo Testing RiefStore API...
echo.

echo 1. Testing server health...
curl -X GET http://localhost:3333/health
echo.
echo.

echo 2. Testing register...
curl -X POST http://localhost:3333/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"test123\",\"role\":\"staff\"}"
echo.
echo.

echo 3. Testing login...
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

pause