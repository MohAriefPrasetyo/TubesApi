@echo off
echo ========================================
echo    RESTART RIEFSTORE BACKEND
echo ========================================
echo.

echo Stopping any running processes...
taskkill /f /im node.exe 2>nul

echo.
echo Setting up database...
npm run simple-test

echo.
echo Starting fresh backend...
npm run dev

pause