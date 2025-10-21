import api from './api';

export const shoeService = {
  // CREATE - Tambah sepatu baru
  create: async (shoeData) => {
    try {
      console.log('🆕 Creating shoe:', shoeData);
      const response = await api.post('/api/shoes', shoeData);
      console.log('✅ Shoe created:', response.data);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('❌ Create shoe error:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // READ - Ambil semua sepatu
  getAll: async () => {
    try {
      console.log('📋 Getting all shoes');
      const response = await api.get('/api/shoes');
      console.log('✅ Shoes retrieved:', response.data);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('❌ Get shoes error:', error);
      return { success: false, data: [], error: error.response?.data || error.message };
    }
  },

  // READ - Ambil satu sepatu
  getById: async (id) => {
    console.log('👁️ Getting shoe by ID:', id);
    const response = await api.get(`/api/shoes/${id}`);
    console.log('✅ Shoe retrieved:', response.data);
    return response.data;
  },

  // UPDATE - Update sepatu
  update: async (id, shoeData) => {
    try {
      console.log('✏️ Updating shoe:', id, shoeData);
      const response = await api.put(`/api/shoes/${id}`, shoeData);
      console.log('✅ Shoe updated:', response.data);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('❌ Update shoe error:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // DELETE - Hapus sepatu
  delete: async (id) => {
    try {
      console.log('🗑️ Deleting shoe:', id);
      const response = await api.delete(`/api/shoes/${id}`);
      console.log('✅ Shoe deleted:', response.data);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('❌ Delete shoe error:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  }
};