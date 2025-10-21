@echo off
echo ========================================
echo    RIEFSTORE PROFESSIONAL DASHBOARD
echo ========================================
echo.

echo Step 1: Setup database
npm run simple-test
echo.

echo Step 2: Start backend
start "Backend" cmd /k "npm run dev"
echo Waiting for backend...
timeout /t 5 /nobreak >nul

echo Step 3: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    PROFESSIONAL DASHBOARD READY!
echo ========================================
echo.
echo RIEFSTORE - Professional Stock Management
echo.
echo ADMIN ACCESS:
echo - Email: admin@riefstore.com
echo - Password: admin123
echo - Features: Full stock management control panel
echo.
echo STAFF ACCESS:
echo - Email: staff@riefstore.com
echo - Password: staff123
echo - Features: Stock overview and reporting
echo.
echo Frontend: http://localhost:5173
echo.
echo Professional dashboard without childish elements!
echo.
pause