import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import './LoginDesktop.css';

const LoginDesktop = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'staff'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let response;
      if (activeTab === 'login') {
        response = await authService.login({
          email: formData.email,
          password: formData.password
        });
      } else {
        response = await authService.register(formData);
      }
      
      if (response.success) {
        if (activeTab === 'register') {
          console.log('✅ Registration successful');
          // Switch to login tab with registered email
          setActiveTab('login');
          setFormData(prev => ({
            name: '',
            email: prev.email,
            password: '',
            role: 'staff'
          }));
          setError('');
          setSuccess('Pendaftaran berhasil! Silakan masuk dengan akun yang baru dibuat.');
        } else {
          console.log('✅ Login successful, redirecting to dashboard');
          navigate('/dashboard', { replace: true });
        }
      } else {
        setError(response.message);
      }
    } catch (error) {
      setError(error.response?.data?.message || `Terjadi kesalahan saat ${activeTab === 'login' ? 'login' : 'registrasi'}`);
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setError('');
    setSuccess('');
    // Keep email when switching from register to login
    if (tab === 'login' && activeTab === 'register') {
      setFormData(prev => ({
        name: '',
        email: prev.email, // Keep email
        password: '',
        role: 'staff'
      }));
    } else {
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'staff'
      });
    }
  };

  return (
    <div className="login-desktop">
      <div className="login-container">
        <div className="login-header">
          <h1>RiefStore</h1>
          <p>Sistem Manajemen Stok Profesional</p>
        </div>
        
        <div className="tab-container">
          <button 
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => switchTab('login')}
          >
            Masuk
          </button>
          <button 
            className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => switchTab('register')}
          >
            Daftar
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          {activeTab === 'register' && (
            <div className="form-group">
              <label>Nama Lengkap</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Masukkan nama lengkap"
              />
            </div>
          )}
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Masukkan email"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder={activeTab === 'register' ? 'Minimal 6 karakter' : 'Masukkan password'}
            />
          </div>
          
          {activeTab === 'register' && (
            <div className="form-group">
              <label>Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}
          
          <button type="submit" disabled={loading} className="login-btn">
            {loading ? 'Memproses...' : (activeTab === 'login' ? 'Masuk' : 'Daftar')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginDesktop;