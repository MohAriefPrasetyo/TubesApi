@echo off
echo ========================================
echo    COMPLETE TEST RIEFSTORE
echo ========================================
echo.

echo Step 1: Setup database
npm run simple-test
echo.

echo Step 2: Start backend (in new window)
start "Backend" cmd /k "npm run dev"
echo Waiting for backend to start...
timeout /t 8 /nobreak >nul

echo Step 3: Test API endpoints
call test-routes.bat

echo.
echo Step 4: Start frontend (in new window)
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"

echo.
echo ========================================
echo    ALL SERVICES STARTED!
echo ========================================
echo.
echo Backend: http://localhost:3333
echo Frontend: http://localhost:5173
echo.
echo Test login with:
echo admin@riefstore.com / admin123
echo.
pause