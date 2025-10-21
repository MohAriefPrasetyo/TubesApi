@echo off
echo Testing RiefStore Routes...
echo.

echo 1. Test root route:
curl http://localhost:3333/
echo.
echo.

echo 2. Test login route:
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"
echo.
echo.

echo 3. Test register route:
curl -X POST http://localhost:3333/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"test123\"}"
echo.
echo.

pause