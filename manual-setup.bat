@echo off
echo ========================================
echo    MANUAL SETUP RIEFSTORE DATABASE
echo ========================================
echo.

echo Step 1: Testing database connection...
npm run test-db
echo.

echo Step 2: Creating default users...
npm run create-users
echo.

echo ========================================
echo    SETUP COMPLETED!
echo ========================================
echo.
echo Default accounts created:
echo Admin: admin@riefstore.com / admin123
echo Staff: staff@riefstore.com / staff123
echo.
echo Now you can run: start-riefstore.bat
echo.
pause