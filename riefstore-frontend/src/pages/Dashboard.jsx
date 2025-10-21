import { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import Layout from '../components/layout/Layout';
import './Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    lowStock: 0,
    todayTransactions: 0
  });

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  }, []);

  return (
    <Layout>
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Dashboard RiefStore</h1>
          <p>Selamat datang, {user?.name}!</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>{stats.totalProducts}</h3>
              <p>Total Produk</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⚠️</div>
            <div className="stat-info">
              <h3>{stats.lowStock}</h3>
              <p>Stok Menipis</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>{stats.todayTransactions}</h3>
              <p>Transaksi Hari Ini</p>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="content-card">
            <h2>Aktivitas Terbaru</h2>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-time">10:30</span>
                <span className="activity-text">Produk "Laptop Dell" ditambahkan ke inventory</span>
              </div>
              <div className="activity-item">
                <span className="activity-time">09:15</span>
                <span className="activity-text">Stok "Mouse Wireless" diperbarui</span>
              </div>
              <div className="activity-item">
                <span className="activity-time">08:45</span>
                <span className="activity-text">User baru "John Doe" terdaftar</span>
              </div>
            </div>
          </div>

          <div className="content-card">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <button className="action-btn">Tambah Produk</button>
              <button className="action-btn">Update Stok</button>
              <button className="action-btn">Lihat Laporan</button>
              <button className="action-btn">Kelola User</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;