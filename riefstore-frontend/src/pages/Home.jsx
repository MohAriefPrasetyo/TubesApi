import { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import Layout from '../components/layout/Layout';
import './Home.css';

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  }, []);

  return (
    <Layout>
      <div className="home">
        <div className="welcome-section">
          <h1>Selamat Datang di RiefStore</h1>
          <p>Halo, {user?.name}! Sistem Management Stok Gudang</p>
        </div>

        <div className="menu-grid">
          <div className="menu-card">
            <div className="menu-icon">📦</div>
            <h3>Kelola Produk</h3>
            <p>Tambah, edit, dan hapus produk</p>
            <button className="menu-btn">Buka</button>
          </div>

          <div className="menu-card">
            <div className="menu-icon">📊</div>
            <h3>Kelola Stok</h3>
            <p>Monitor dan update stok barang</p>
            <button className="menu-btn">Buka</button>
          </div>

          <div className="menu-card">
            <div className="menu-icon">📋</div>
            <h3>Transaksi</h3>
            <p>Catat transaksi masuk dan keluar</p>
            <button className="menu-btn">Buka</button>
          </div>

          <div className="menu-card">
            <div className="menu-icon">📈</div>
            <h3>Laporan</h3>
            <p>Lihat laporan dan statistik</p>
            <button className="menu-btn">Buka</button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;