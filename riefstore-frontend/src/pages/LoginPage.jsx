import Login from '../components/auth/Login';
import './LoginPage.css';

const LoginPage = () => {
  return (
    <div className="login-page">
      <div className="login-background">
        <div className="login-overlay">
          <div className="brand-section">
            <h1>RiefStore</h1>
            <p>Sistem Management Stok Gudang</p>
            <div className="features">
              <div className="feature">✓ Kelola Stok Barang</div>
              <div className="feature">✓ Monitor Transaksi</div>
              <div className="feature">✓ Laporan Real-time</div>
            </div>
          </div>
        </div>
      </div>
      <div className="login-form-section">
        <Login />
      </div>
    </div>
  );
};

export default LoginPage;