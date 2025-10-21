@echo off
echo ========================================
echo    STARTING RIEFSTORE BACKEND ONLY
echo ========================================
echo.

echo Setting up database...
npm run simple-test

echo.
echo Starting backend server...
npm run dev

pause