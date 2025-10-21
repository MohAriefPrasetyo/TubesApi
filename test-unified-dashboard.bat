@echo off
echo ========================================
echo    RIEFSTORE UNIFIED DASHBOARD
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
echo    UNIFIED DASHBOARD READY!
echo ========================================
echo.
echo RIEFSTORE - Consistent Dashboard Design
echo.
echo ADMIN ACCESS:
echo - Email: admin@riefstore.com
echo - Password: admin123
echo - Actions: Add, View, Update, Remove, Reports, Settings
echo.
echo STAFF ACCESS:
echo - Email: staff@riefstore.com
echo - Password: staff123
echo - Actions: View, Reports (limited)
echo.
echo Both roles now have the same layout!
echo Frontend: http://localhost:5173
echo.
pause