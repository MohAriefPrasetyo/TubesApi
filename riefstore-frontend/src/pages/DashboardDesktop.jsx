import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { shoeService } from '../services/shoeService';
import './DashboardDesktop.css';

const DashboardDesktop = () => {
  const [user, setUser] = useState(null);
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalShoes: 0,
    totalBrands: 0,
    lowStock: 0,
    totalSizes: 0
  });
  
  // Role-based stats untuk sepatu
  const getRoleBasedStats = () => {
    if (user?.role === 'admin') {
      return {
        totalShoes: stats.totalShoes,
        totalBrands: stats.totalBrands,
        lowStock: stats.lowStock,
        totalSizes: stats.totalSizes
      };
    } else {
      // Staff only see basic shoe stats
      return {
        totalShoes: stats.totalShoes,
        totalBrands: 'N/A',
        lowStock: stats.lowStock,
        totalSizes: 'N/A'
      };
    }
  };
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    console.log('📊 Dashboard loaded for user:', currentUser);
    setUser(currentUser);
    loadShoes();
  }, []);

  const loadShoes = async () => {
    try {
      setLoading(true);
      const response = await shoeService.getAll();
      if (response.success) {
        setShoes(response.data);
        updateStats(response.data);
      }
    } catch (error) {
      console.error('Error loading shoes:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStats = (shoesData) => {
    const brands = [...new Set(shoesData.map(shoe => shoe.brand))];
    const lowStockShoes = shoesData.filter(shoe => {
      const totalStock = shoe.sizes.reduce((sum, size) => sum + size.stock, 0);
      return totalStock < 10;
    });
    const allSizes = [...new Set(shoesData.flatMap(shoe => shoe.sizes.map(s => s.size)))];
    
    setStats({
      totalShoes: shoesData.length,
      totalBrands: brands.length,
      lowStock: lowStockShoes.length,
      totalSizes: allSizes.length
    });
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'create', 'edit', 'view', 'delete'
  const [selectedShoe, setSelectedShoe] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    sizes: [{ size: 40, stock: 10 }]
  });

  // CRUD Handlers
  const handleCreate = () => {
    setFormData({ name: '', brand: '', price: '', sizes: [{ size: 40, stock: 10 }] });
    setModalType('create');
    setShowModal(true);
  };

  const handleView = () => {
    setModalType('view');
    setShowModal(true);
  };

  const handleEdit = (shoe = null) => {
    const shoeToEdit = shoe || shoes[0];
    if (!shoeToEdit) {
      alert('Tidak ada sepatu untuk diedit');
      return;
    }
    setSelectedShoe(shoeToEdit);
    setFormData({
      name: shoeToEdit.name,
      brand: shoeToEdit.brand,
      price: shoeToEdit.price.toString(),
      sizes: shoeToEdit.sizes
    });
    setModalType('edit');
    setShowModal(true);
  };

  const handleDelete = (shoe = null) => {
    const shoeToDelete = shoe || shoes[0];
    if (!shoeToDelete) {
      alert('Tidak ada sepatu untuk dihapus');
      return;
    }
    setSelectedShoe(shoeToDelete);
    setModalType('delete');
    setShowModal(true);
  };

  const submitForm = async () => {
    try {
      if (modalType === 'create') {
        const response = await shoeService.create({
          ...formData,
          price: parseInt(formData.price)
        });
        console.log('Create response:', response);
        if (response.success) {
          alert('Sepatu berhasil ditambahkan!');
          loadShoes();
        } else {
          alert('Gagal menambahkan sepatu: ' + (response.error?.message || 'Unknown error'));
          return;
        }
      } else if (modalType === 'edit') {
        const response = await shoeService.update(selectedShoe._id, {
          ...formData,
          price: parseInt(formData.price)
        });
        console.log('Update response:', response);
        alert('Sepatu berhasil diperbarui!');
        loadShoes();
      } else if (modalType === 'delete') {
        const response = await shoeService.delete(selectedShoe._id);
        console.log('Delete response:', response);
        alert('Sepatu berhasil dihapus!');
        loadShoes();
      }
      setShowModal(false);
    } catch (error) {
      console.error('Submit error:', error);
      alert('Terjadi kesalahan: ' + (error.response?.data?.message || error.message));
    }
  };

  const addSize = () => {
    setFormData({
      ...formData,
      sizes: [...formData.sizes, { size: 40, stock: 0 }]
    });
  };

  const updateSize = (index, field, value) => {
    const newSizes = [...formData.sizes];
    newSizes[index][field] = parseInt(value);
    setFormData({ ...formData, sizes: newSizes });
  };

  const removeSize = (index) => {
    const newSizes = formData.sizes.filter((_, i) => i !== index);
    setFormData({ ...formData, sizes: newSizes });
  };

  return (
    <div className="dashboard-desktop">
      <header className="desktop-header">
        <div className="header-left">
          <h1>RiefStore - Sistem Manajemen Stok</h1>
        </div>
        <div className="header-right">
          <span>Selamat datang, {user?.name || 'User'} ({user?.role || 'staff'})</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <main className="desktop-main">
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon shoes"></div>
            <div className="stat-info">
              <h3>{getRoleBasedStats().totalShoes}</h3>
              <p>Total Sepatu</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon brands"></div>
            <div className="stat-info">
              <h3>{getRoleBasedStats().totalBrands}</h3>
              <p>Merek Sepatu {user?.role !== 'admin' && '(Khusus Admin)'}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon warning"></div>
            <div className="stat-info">
              <h3>{getRoleBasedStats().lowStock}</h3>
              <p>Stok Menipis</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon sizes"></div>
            <div className="stat-info">
              <h3>{getRoleBasedStats().totalSizes}</h3>
              <p>Variasi Ukuran {user?.role !== 'admin' && '(Khusus Admin)'}</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <div className="content-card">
            <h2>Ringkasan Stok Saat Ini</h2>
            <div className="stock-info">
              {loading ? (
                <p>Memuat data stok...</p>
              ) : shoes.length > 0 ? (
                shoes.slice(0, 4).map((shoe) => {
                  const totalStock = shoe.sizes.reduce((sum, size) => sum + size.stock, 0);
                  const availableSizes = shoe.sizes.map(s => s.size).join(', ');
                  const status = totalStock < 10 ? 'low' : 'available';
                  
                  return (
                    <div key={shoe._id} className="stock-item">
                      <h4>{shoe.brand} {shoe.name}</h4>
                      <p>Ukuran Tersedia: {availableSizes}</p>
                      <p>Jumlah Stok: {totalStock} pasang</p>
                      <p>Status: <span className={`status ${status}`}>
                        {status === 'low' ? 'Stok Menipis' : 'Tersedia'}
                      </span></p>
                    </div>
                  );
                })
              ) : (
                <p>Belum ada data stok sepatu</p>
              )}
            </div>
          </div>
          
          <div className="content-card">
            <h2>Aksi yang Tersedia</h2>
            <div className="actions">
              {user?.role === 'admin' ? (
                <>
                  <button className="action-btn add" onClick={handleCreate}>Tambah Stok Baru</button>
                  <button className="action-btn view" onClick={handleView}>Lihat Detail Stok</button>
                  <button className="action-btn edit" onClick={() => handleEdit()}>Perbarui Stok</button>
                  <button className="action-btn delete" onClick={() => handleDelete()}>Hapus Stok</button>
                </>
              ) : (
                <>
                  <button className="action-btn view" onClick={handleView}>Lihat Detail Stok</button>
                  <button className="action-btn report">Buat Laporan</button>
                </>
              )}
            </div>
            <p className="access-note">
              Anda login sebagai <strong>{user?.role === 'admin' ? 'Admin' : 'Staff'}</strong>. 
              {user?.role === 'admin' ? 'Akses penuh untuk manajemen stok.' : 'Akses terbatas hanya untuk melihat informasi stok.'}
            </p>
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {modalType === 'create' && 'Tambah Sepatu Baru'}
                {modalType === 'edit' && 'Edit Sepatu'}
                {modalType === 'view' && 'Detail Stok Sepatu'}
                {modalType === 'delete' && 'Hapus Sepatu'}
              </h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              {modalType === 'view' && (
                <div className="shoes-list">
                  {shoes.map((shoe) => {
                    const totalStock = shoe.sizes.reduce((sum, size) => sum + size.stock, 0);
                    return (
                      <div key={shoe._id} className="shoe-item">
                        <h4>{shoe.brand} {shoe.name}</h4>
                        <p>Harga: Rp {shoe.price.toLocaleString()}</p>
                        <p>Total Stok: {totalStock} pasang</p>
                        <div className="sizes-info">
                          {shoe.sizes.map((size, idx) => (
                            <span key={idx} className="size-badge">
                              UK {size.size}: {size.stock}
                            </span>
                          ))}
                        </div>
                        {user?.role === 'admin' && (
                          <div className="shoe-actions">
                            <button onClick={() => handleEdit(shoe)} className="btn-edit">Edit</button>
                            <button onClick={() => handleDelete(shoe)} className="btn-delete">Hapus</button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              
              {(modalType === 'create' || modalType === 'edit') && (
                <form className="shoe-form">
                  <div className="form-group">
                    <label>Nama Sepatu:</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Contoh: Air Max 90"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Brand:</label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={(e) => setFormData({...formData, brand: e.target.value})}
                      placeholder="Contoh: Nike"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Harga:</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      placeholder="Contoh: 1500000"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Ukuran & Stok:</label>
                    {formData.sizes.map((size, index) => (
                      <div key={index} className="size-input">
                        <input
                          type="number"
                          placeholder="Ukuran"
                          value={size.size}
                          onChange={(e) => updateSize(index, 'size', e.target.value)}
                        />
                        <input
                          type="number"
                          placeholder="Stok"
                          value={size.stock}
                          onChange={(e) => updateSize(index, 'stock', e.target.value)}
                        />
                        {formData.sizes.length > 1 && (
                          <button type="button" onClick={() => removeSize(index)} className="remove-size">×</button>
                        )}
                      </div>
                    ))}
                    <button type="button" onClick={addSize} className="add-size">+ Tambah Ukuran</button>
                  </div>
                </form>
              )}
              
              {modalType === 'delete' && selectedShoe && (
                <div className="delete-confirmation">
                  <p>Apakah Anda yakin ingin menghapus sepatu:</p>
                  <h4>{selectedShoe.brand} {selectedShoe.name}</h4>
                  <p>Tindakan ini tidak dapat dibatalkan.</p>
                </div>
              )}
            </div>
            
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>Batal</button>
              {modalType !== 'view' && (
                <button className="btn-submit" onClick={submitForm}>
                  {modalType === 'create' && 'Tambah'}
                  {modalType === 'edit' && 'Simpan'}
                  {modalType === 'delete' && 'Hapus'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardDesktop;