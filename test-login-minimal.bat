@echo off
echo ========================================
echo TEST LOGIN MINIMAL - RIEFSTORE
echo ========================================

echo.
echo Testing login endpoint...
curl -X POST http://localhost:3333/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"

echo.
echo.
echo ========================================
echo Jika muncul token, login berhasil!
echo ========================================
pause