@echo off
echo ========================================
echo    TEST ROLE-BASED DASHBOARD
echo ========================================
echo.

echo Step 1: Setup database with different roles
npm run simple-test
echo.

echo Step 2: Create additional test users
curl -X POST http://localhost:3333/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Manager User\",\"email\":\"manager@riefstore.com\",\"password\":\"manager123\",\"role\":\"manager\"}"
echo.
curl -X POST http://localhost:3333/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Staff User\",\"email\":\"staff2@riefstore.com\",\"password\":\"staff123\",\"role\":\"staff\"}"
echo.

echo Step 3: Start backend
start "Backend" cmd /k "npm run dev"
echo Waiting for backend...
timeout /t 5 /nobreak >nul

echo Step 4: Start frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    ROLE-BASED DASHBOARD TEST READY!
echo ========================================
echo.
echo TEST ACCOUNTS:
echo.
echo ADMIN (Full CRUD Access):
echo - Email: admin@riefstore.com
echo - Password: admin123
echo - Features: All CRUD operations, User management, Full reports
echo.
echo MANAGER (View + Limited Access):
echo - Email: manager@riefstore.com  
echo - Password: manager123
echo - Features: View stock, Manager reports
echo.
echo STAFF (View Only):
echo - Email: staff@riefstore.com
echo - Password: staff123
echo - Features: View stock only
echo.
echo Frontend: http://localhost:5173
echo.
echo Test by logging in with different roles!
echo.
pause