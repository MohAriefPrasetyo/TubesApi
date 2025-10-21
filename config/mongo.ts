import env from '#start/env'
import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.get('MONGO_URI') || '', {
      dbName: env.get('MONGO_DB_NAME'),
    })
    console.log('✅ MongoDB connected to:', conn.connection.name)
    console.log('🔗 Host:', conn.connection.host)
  } catch (err) {
    console.error('❌ MongoDB connection error:', err)
    process.exit(1)
  }
}

connectDB()

export default mongoose
