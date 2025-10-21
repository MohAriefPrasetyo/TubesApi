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
    
    // Clear existing users
    await User.deleteMany({})
    console.log('🗑️ Cleared existing users')
    
    console.log('Creating users with bcrypt...')
    
    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10)
    const admin = await User.create({
      name: 'Administrator',
      email: 'admin@riefstore.com',
      password: adminPassword,
      role: 'admin'
    })
    console.log('✅ Admin created:', admin.email)
    
    // Create staff user
    const staffPassword = await bcrypt.hash('staff123', 10)
    const staff = await User.create({
      name: 'Staff User',
      email: 'staff@riefstore.com',
      password: staffPassword,
      role: 'staff'
    })
    console.log('✅ Staff created:', staff.email)
    
    // List all users
    const users = await User.find()
    console.log(`\n👥 Total users: ${users.length}`)
    users.forEach(user => {
      console.log(`- ${user.name} (${user.email}) - ${user.role}`)
    })
    
    console.log('\n🎉 Setup completed successfully!')
    process.exit(0)
  })
  .catch(err => {
    console.error('❌ Connection failed:', err)
    process.exit(1)
  })