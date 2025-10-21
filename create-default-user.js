import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

// Connect to MongoDB
const MONGO_URI = 'mongodb+srv://moharief2006_db_user:Akunmongodb21.@cluster0.g9bdyjx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
const MONGO_DB_NAME = 'RiefStore'

mongoose.connect(MONGO_URI, { dbName: MONGO_DB_NAME })
  .then(() => console.log('✅ MongoDB connected for user creation'))
  .catch((err) => console.error('❌ MongoDB connection error:', err))

// User Schema
const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ['admin', 'staff', 'manager'],
      default: 'staff'
    },
    isActive: {
      type: Boolean,
      default: true
    },
    lastLogin: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
)

const User = mongoose.models.User || mongoose.model('User', UserSchema)

async function createDefaultUser() {
  try {
    // Cek apakah user admin sudah ada
    const existingAdmin = await User.findOne({ email: 'admin@riefstore.com' })
    
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10)
      
      await User.create({
        name: 'Administrator',
        email: 'admin@riefstore.com',
        password: hashedPassword,
        role: 'admin'
      })
      
      console.log('✅ Default admin user created:')
      console.log('Email: admin@riefstore.com')
      console.log('Password: admin123')
      console.log('Role: admin')
    } else {
      console.log('ℹ️ Admin user already exists')
    }
    
    // Cek apakah user staff sudah ada
    const existingStaff = await User.findOne({ email: 'staff@riefstore.com' })
    
    if (!existingStaff) {
      const hashedPassword = await bcrypt.hash('staff123', 10)
      
      await User.create({
        name: 'Staff User',
        email: 'staff@riefstore.com',
        password: hashedPassword,
        role: 'staff'
      })
      
      console.log('✅ Default staff user created:')
      console.log('Email: staff@riefstore.com')
      console.log('Password: staff123')
      console.log('Role: staff')
    } else {
      console.log('ℹ️ Staff user already exists')
    }
    
    console.log('\n🎉 Default users setup completed!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error creating default users:', error)
    process.exit(1)
  }
}

createDefaultUser()