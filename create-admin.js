import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const MONGO_URI = 'mongodb+srv://moharief2006_db_user:Akunmongodb21.@cluster0.g9bdyjx.mongodb.net/RiefStore?retryWrites=true&w=majority'

console.log('🔄 Connecting to MongoDB...')

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB')
    
    const UserSchema = new mongoose.Schema({
      name: String,
      email: { type: String, unique: true, lowercase: true },
      password: String,
      role: { type: String, default: 'staff' },
      isActive: { type: Boolean, default: true }
    }, { timestamps: true })
    
    const User = mongoose.models.User || mongoose.model('User', UserSchema)
    
    // Check if admin exists
    const existingAdmin = await User.findOne({ email: 'admin@riefstore.com' })
    
    if (existingAdmin) {
      console.log('ℹ️ Admin already exists')
      console.log('Admin data:', {
        name: existingAdmin.name,
        email: existingAdmin.email,
        role: existingAdmin.role,
        isActive: existingAdmin.isActive
      })
    } else {
      console.log('🆕 Creating admin user...')
      const adminPassword = await bcrypt.hash('admin123', 10)
      
      const admin = await User.create({
        name: 'Administrator',
        email: 'admin@riefstore.com',
        password: adminPassword,
        role: 'admin',
        isActive: true
      })
      
      console.log('✅ Admin created successfully!')
      console.log('Admin data:', {
        name: admin.name,
        email: admin.email,
        role: admin.role,
        isActive: admin.isActive
      })
    }
    
    // List all users
    const allUsers = await User.find()
    console.log('\n👥 All users in database:')
    allUsers.forEach(user => {
      console.log(`- ${user.name} (${user.email}) - Role: ${user.role} - Active: ${user.isActive}`)
    })
    
    console.log('\n🎯 LOGIN CREDENTIALS:')
    console.log('Email: admin@riefstore.com')
    console.log('Password: admin123')
    console.log('Role: admin')
    
    process.exit(0)
  })
  .catch(err => {
    console.error('❌ Connection failed:', err)
    process.exit(1)
  })