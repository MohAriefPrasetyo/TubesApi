import { useState, useEffect } from 'react';
import { authService } from '../services/authService';

const TestPage = () => {
  const [authStatus, setAuthStatus] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const checkAuth = () => {
      const isAuth = authService.isAuthenticated();
      const currentUser = authService.getCurrentUser();
      const currentToken = localStorage.getItem('token');
      
      setAuthStatus(isAuth);
      setUser(currentUser);
      setToken(currentToken);
      
      console.log('Auth Status:', isAuth);
      console.log('User:', currentUser);
      console.log('Token:', currentToken ? 'Present' : 'Missing');
    };
    
    checkAuth();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h1>RiefStore - Debug Stok Sepatu</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Status Autentikasi:</h3>
        <p>Terautentikasi: {authStatus ? '✅ Ya' : '❌ Tidak'}</p>
        <p>Token: {token ? '✅ Ada' : '❌ Tidak Ada'}</p>
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Info Pengguna:</h3>
        {user ? (
          <div>
            <p>Nama: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Peran: {user.role}</p>
            <p>ID: {user.id}</p>
          </div>
        ) : (
          <p>❌ Tidak ada data pengguna</p>
        )}
      </div>
      
      <div>
        <h3>Aksi:</h3>
        <button onClick={() => window.location.href = '/login'}>
          Ke Halaman Masuk/Daftar
        </button>
        <button onClick={() => window.location.href = '/dashboard'} style={{ marginLeft: '10px' }}>
          Ke Dashboard
        </button>
        <button onClick={() => {
          authService.logout();
          window.location.reload();
        }} style={{ marginLeft: '10px' }}>
          Keluar
        </button>
      </div>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>Test Login Admin & Staff:</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '10px' }}>
          <div style={{ padding: '15px', background: '#e8f5e8', borderRadius: '8px', border: '2px solid #27ae60' }}>
            <h4>🔧 ADMIN LOGIN</h4>
            <p><strong>admin@riefstore.com</strong></p>
            <p><strong>Password: admin123</strong></p>
            <small>✅ CRUD: Tambah, Lihat, Edit, Hapus Stok</small>
          </div>
          <div style={{ padding: '15px', background: '#f8d7da', borderRadius: '8px', border: '2px solid #95a5a6' }}>
            <h4>👁️ STAFF LOGIN</h4>
            <p><strong>staff@riefstore.com</strong></p>
            <p><strong>Password: staff123</strong></p>
            <small>👀 View Only: Lihat Stok & Laporan</small>
          </div>
        </div>
        <div style={{ marginTop: '15px', padding: '10px', background: '#fff3cd', borderRadius: '5px' }}>
          <p><strong>💡 Cara Register Admin Baru:</strong></p>
          <small>1. Klik tab "Daftar" → 2. Pilih Role "Admin" → 3. Isi form → 4. Klik "Daftar"</small>
        </div>
      </div>
    </div>
  );
};

export default TestPage;