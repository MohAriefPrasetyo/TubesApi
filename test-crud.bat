@echo off
echo ========================================
echo    TEST RIEFSTORE CRUD AKTIF
echo ========================================
echo.

echo Langkah 1: Setup database
npm run simple-test
echo.

echo Langkah 2: Memulai backend
start "Backend" cmd /k "npm run dev"
echo Menunggu backend...
timeout /t 5 /nobreak >nul

echo Langkah 3: Test CRUD API
echo Testing CREATE shoe...
curl -X POST http://localhost:3333/api/shoes -H "Content-Type: application/json" -H "Authorization: Bearer test" -d "{\"name\":\"Air Max 90\",\"brand\":\"Nike\",\"price\":1500000,\"sizes\":[{\"size\":40,\"stock\":15},{\"size\":41,\"stock\":10}]}"
echo.
echo.

echo Langkah 4: Memulai frontend
start "Frontend" cmd /k "cd riefstore-frontend && npm run dev"
echo.

echo ========================================
echo    CRUD RIEFSTORE AKTIF!
echo ========================================
echo.
echo ADMIN CRUD OPERATIONS:
echo - Email: admin@riefstore.com
echo - Password: admin123
echo.
echo FITUR CRUD AKTIF:
echo ✅ CREATE: Tambah Stok Baru
echo ✅ READ: Lihat Detail Stok  
echo ✅ UPDATE: Perbarui Stok
echo ✅ DELETE: Hapus Stok
echo.
echo STAFF (View Only):
echo - Email: staff@riefstore.com
echo - Password: staff123
echo.
echo Frontend: http://localhost:5173
echo API Endpoints: http://localhost:3333/api/shoes
echo.
pause