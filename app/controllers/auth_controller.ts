import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/users'
import hash from '@adonisjs/core/services/hash'
import jwt from 'jsonwebtoken'
import env from '#start/env'
import '#config/mongo'

export default class AuthController {
  async login({ request, response }: HttpContext) {
    try {
      console.log('=== LOGIN ATTEMPT ===')
      const body = request.body()
      console.log('Request body:', body)
      
      const { email, password } = request.only(['email', 'password'])
      console.log('Email:', email, 'Password length:', password?.length)
      
      if (!email || !password) {
        console.log('Missing email or password')
        return response.badRequest({
          success: false,
          message: 'Email dan password harus diisi'
        })
      }
      
      console.log('Searching for user with email:', email.toLowerCase())
      const user = await User.findOne({ email: email.toLowerCase() })
      console.log('User found:', !!user)
      
      if (!user) {
        console.log('User not found')
        return response.unauthorized({
          success: false,
          message: 'Email atau password salah'
        })
      }
      
      console.log('User data:', { name: user.name, email: user.email, role: user.role })
      console.log('Verifying password...')
      const isMatch = await hash.verify(user.password, password)
      console.log('Password match:', isMatch)
      
      if (!isMatch) {
        console.log('Password mismatch')
        return response.unauthorized({
          success: false,
          message: 'Email atau password salah'
        })
      }
      
      console.log('Generating JWT token...')
      const token = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        env.get('APP_KEY'),
        { expiresIn: '24h' }
      )
      
      console.log('Login successful for:', user.email)
      
      const responseData = {
        success: true,
        message: 'Login berhasil',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
          },
          token
        }
      }
      
      console.log('Sending response:', responseData)
      return response.ok(responseData)
    } catch (error) {
      console.error('LOGIN ERROR:', error)
      return response.internalServerError({
        success: false,
        message: 'Terjadi kesalahan saat login',
        error: error.message
      })
    }
  }
  
  async register({ request, response }: HttpContext) {
    try {
      console.log('Register attempt received')
      const { name, email, password, role } = request.only(['name', 'email', 'password', 'role'])
      
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return response.conflict({
          success: false,
          message: 'Email sudah terdaftar'
        })
      }
      
      const hashedPassword = await hash.make(password)
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: role || 'staff'
      })
      
      const token = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        env.get('APP_KEY'),
        { expiresIn: '24h' }
      )
      
      return response.created({
        success: true,
        message: 'Registrasi berhasil',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
          },
          token
        }
      })
    } catch (error) {
      console.error('Register error:', error)
      return response.internalServerError({
        success: false,
        message: 'Terjadi kesalahan saat registrasi'
      })
    }
  }
}  
//   async profile({ request, response }: HttpContext) {
//     try {
//       const user = request.user
//       return response.ok({
//         success: true,
//         data: { user }
//       })
//     } catch (error) {
//       return response.internalServerError({
//         success: false,
//         message: 'Terjadi kesalahan'
//       })
//     }
//   }
  
//   async logout({ response }: HttpContext) {
//     return response.ok({
//       success: true,
//       message: 'Logout berhasil'
//     })
//   }
// }
