@echo off
echo ========================================
echo    QUICK START RIEFSTORE
echo ========================================
echo.

echo Setting up database...
npm run simple-test

echo.
echo Starting backend...
start "Backend" cmd /k "npm run dev"

echo.
echo Wait 5 seconds for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo Starting frontend...
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"

echo.
echo ========================================
echo    RIEFSTORE STARTED!
echo ========================================
echo.
echo Backend: http://localhost:3333
echo Frontend: http://localhost:5173
echo.
echo Login credentials:
echo admin@riefstore.com / admin123
echo staff@riefstore.com / staff123
echo.
pause