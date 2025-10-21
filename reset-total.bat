@echo off
echo ========================================
echo    RESET TOTAL RIEFSTORE
echo ========================================
echo.

echo Membunuh semua proses Node.js...
taskkill /f /im node.exe 2>nul
timeout /t 3 /nobreak >nul

echo.
echo Membersihkan cache npm...
npm cache clean --force

echo.
echo Install ulang dependencies backend...
npm install

echo.
echo Install ulang dependencies frontend...
cd riefstore-frontend
npm install
cd ..

echo.
echo Setup database dari awal...
node -e "
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb+srv://moharief2006_db_user:Akunmongodb21.@cluster0.g9bdyjx.mongodb.net/RiefStore?retryWrites=true&w=majority')
.then(async () => {
  console.log('Connected to MongoDB');
  
  const UserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, default: 'staff' },
    isActive: { type: Boolean, default: true }
  }, { timestamps: true });
  
  const User = mongoose.model('User', UserSchema);
  
  await User.deleteMany({});
  console.log('Cleared all users');
  
  const adminPassword = await bcrypt.hash('admin123', 10);
  const staffPassword = await bcrypt.hash('staff123', 10);
  
  await User.create({
    name: 'Administrator',
    email: 'admin@riefstore.com',
    password: adminPassword,
    role: 'admin'
  });
  
  await User.create({
    name: 'Staff User',
    email: 'staff@riefstore.com',
    password: staffPassword,
    role: 'staff'
  });
  
  console.log('Created admin and staff users');
  process.exit(0);
})
.catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
"

echo.
echo Starting backend...
start "Backend" cmd /k "npm run dev"

echo.
echo Menunggu backend siap...
timeout /t 10 /nobreak >nul

echo.
echo Starting frontend...
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"

echo.
echo ========================================
echo    RESET SELESAI!
echo ========================================
echo.
echo LOGIN CREDENTIALS:
echo.
echo ADMIN:
echo Email: admin@riefstore.com
echo Password: admin123
echo.
echo STAFF:
echo Email: staff@riefstore.com
echo Password: staff123
echo.
echo Frontend: http://localhost:5173
echo Backend: http://localhost:3333
echo.
pause