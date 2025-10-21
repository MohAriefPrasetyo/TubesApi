@echo off
echo ========================================
echo    START RIEFSTORE SEDERHANA
echo ========================================
echo.

echo Kill proses lama...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Setup users sederhana...
node -e "
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb+srv://moharief2006_db_user:Akunmongodb21.@cluster0.g9bdyjx.mongodb.net/RiefStore')
.then(async () => {
  const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    isActive: Boolean
  });
  
  const User = mongoose.model('User', UserSchema);
  await User.deleteMany({});
  
  await User.create({
    name: 'Admin',
    email: 'admin@riefstore.com',
    password: await bcrypt.hash('admin123', 10),
    role: 'admin',
    isActive: true
  });
  
  await User.create({
    name: 'Staff',
    email: 'staff@riefstore.com',
    password: await bcrypt.hash('staff123', 10),
    role: 'staff',
    isActive: true
  });
  
  console.log('Users created');
  process.exit(0);
});
"

echo.
echo Start backend...
start "Backend" cmd /k "npm run dev"
timeout /t 8 /nobreak >nul

echo.
echo Test login...
curl -X POST http://localhost:3333/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@riefstore.com\",\"password\":\"admin123\"}"

echo.
echo.
echo Start frontend...
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"

echo.
echo ========================================
echo    RIEFSTORE SEDERHANA READY!
echo ========================================
echo.
echo ADMIN: admin@riefstore.com / admin123
echo STAFF: staff@riefstore.com / staff123
echo.
echo Frontend: http://localhost:5173
echo.
pause