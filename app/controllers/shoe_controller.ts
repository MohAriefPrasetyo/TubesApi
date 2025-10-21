import type { HttpContext } from '@adonisjs/core/http'
import Shoe from '#models/shoes'

export default class ShoeController {
  // GET /api/shoes - Ambil semua sepatu
  async index({ response }: HttpContext) {
    try {
      const shoes = await Shoe.find()
      return response.json(shoes)
    } catch (error) {
      console.error('Error getting shoes:', error)
      return response.status(500).json({ message: 'Gagal mengambil data sepatu' })
    }
  }

  // GET /api/shoes/:id - Ambil satu sepatu
  async show({ params, response }: HttpContext) {
    try {
      const shoe = await Shoe.findById(params.id)
      if (!shoe) {
        return response.status(404).json({ message: 'Sepatu tidak ditemukan' })
      }
      return response.json(shoe)
    } catch (error) {
      console.error('Error getting shoe:', error)
      return response.status(500).json({ message: 'Gagal mengambil data sepatu' })
    }
  }

  // POST /api/shoes - Tambah sepatu baru
  async store({ request, response }: HttpContext) {
    try {
      const { name, brand, price, sizes } = request.only(['name', 'brand', 'price', 'sizes'])
      
      console.log('Creating shoe with data:', { name, brand, price, sizes })
      
      if (!name || !brand || !price) {
        return response.status(400).json({ message: 'Nama, brand, dan harga harus diisi' })
      }
      
      const shoe = new Shoe({
        name,
        brand,
        price: parseInt(price),
        sizes: sizes || [{ size: 40, stock: 0 }],
        status: 'available'
      })

      await shoe.save()
      console.log('Shoe created successfully:', shoe)
      
      return response.status(201).json({
        message: 'Sepatu berhasil ditambahkan',
        data: shoe
      })
    } catch (error) {
      console.error('Error creating shoe:', error)
      return response.status(500).json({ 
        message: 'Gagal menambahkan sepatu',
        error: error.message 
      })
    }
  }

  // PUT /api/shoes/:id - Update sepatu
  async update({ params, request, response }: HttpContext) {
    try {
      const { name, brand, price, sizes } = request.only(['name', 'brand', 'price', 'sizes'])
      
      const shoe = await Shoe.findByIdAndUpdate(
        params.id,
        { name, brand, price, sizes },
        { new: true }
      )

      if (!shoe) {
        return response.status(404).json({ message: 'Sepatu tidak ditemukan' })
      }

      return response.json({
        message: 'Sepatu berhasil diperbarui',
        data: shoe
      })
    } catch (error) {
      console.error('Error updating shoe:', error)
      return response.status(500).json({ message: 'Gagal memperbarui sepatu' })
    }
  }

  // DELETE /api/shoes/:id - Hapus sepatu
  async destroy({ params, response }: HttpContext) {
    try {
      const shoe = await Shoe.findByIdAndDelete(params.id)
      
      if (!shoe) {
        return response.status(404).json({ message: 'Sepatu tidak ditemukan' })
      }

      return response.json({
        message: 'Sepatu berhasil dihapus',
        data: shoe
      })
    } catch (error) {
      console.error('Error deleting shoe:', error)
      return response.status(500).json({ message: 'Gagal menghapus sepatu' })
    }
  }
}