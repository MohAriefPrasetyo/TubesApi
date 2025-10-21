@echo off
echo Testing add shoe endpoint...

REM Get token first
echo Getting token...
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}" > token.json

REM Extract token (manual for now)
echo.
echo Please copy the token from token.json and paste it below:
set /p TOKEN="Enter token: "

echo.
echo Testing add shoe...
curl -X POST http://localhost:3333/api/shoes ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer %TOKEN%" ^
  -d "{\"name\":\"Test Shoe\",\"brand\":\"Nike\",\"price\":1500000,\"sizes\":[{\"size\":40,\"stock\":10},{\"size\":41,\"stock\":5}]}"

echo.
pause