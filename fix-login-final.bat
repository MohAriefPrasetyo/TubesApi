@echo off
echo ========================================
echo RIEFSTORE - PERBAIKAN LOGIN FINAL
echo ========================================

echo.
echo [1/4] Menghentikan server...
taskkill /f /im node.exe 2>nul

echo.
echo [2/4] Membersihkan database...
cd /d "e:\TubesApi"
node -e "
const { MongoClient } = require('mongodb');
async function reset() {
  const client = new MongoClient('mongodb://localhost:27017');
  await client.connect();
  const db = client.db('riefstore');
  await db.collection('users').deleteMany({});
  await db.collection('shoes').deleteMany({});
  console.log('Database dibersihkan');
  await client.close();
}
reset().catch(console.error);
"

echo.
echo [3/4] Membuat user admin...
timeout /t 2 /nobreak >nul
node -e "
const { MongoClient } = require('mongodb');
const bcrypt = require('bcrypt');
async function createAdmin() {
  const client = new MongoClient('mongodb://localhost:27017');
  await client.connect();
  const db = client.db('riefstore');
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await db.collection('users').insertOne({
    name: 'Admin RiefStore',
    email: 'admin@riefstore.com',
    password: hashedPassword,
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date()
  });
  console.log('Admin user dibuat');
  await client.close();
}
createAdmin().catch(console.error);
"

echo.
echo [4/4] Memulai server...
timeout /t 2 /nobreak >nul
start cmd /k "cd /d e:\TubesApi && npm run dev"

echo.
echo ========================================
echo SELESAI! Server dimulai di port 3333
echo Login: admin@riefstore.com / admin123
echo ========================================
pause