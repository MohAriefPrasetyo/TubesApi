import mongoose from 'mongoose'

const MONGO_URI = 'mongodb+srv://moharief2006_db_user:Akunmongodb21.@cluster0.g9bdyjx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
const MONGO_DB_NAME = 'RiefStore'

console.log('🔄 Testing MongoDB connection...')

mongoose.connect(MONGO_URI, { dbName: MONGO_DB_NAME })
  .then(() => {
    console.log('✅ MongoDB connection successful!')
    console.log('📊 Database:', MONGO_DB_NAME)
    
    // Test query
    const UserSchema = new mongoose.Schema({
      name: String,
      email: String,
      password: String,
      role: String,
      isActive: Boolean,
      lastLogin: Date
    }, { timestamps: true })
    
    const User = mongoose.model('User', UserSchema)
    
    User.find().then(users => {
      console.log(`👥 Found ${users.length} users in database`)
      users.forEach(user => {
        console.log(`- ${user.name} (${user.email}) - ${user.role}`)
      })
      process.exit(0)
    }).catch(err => {
      console.error('❌ Error querying users:', err)
      process.exit(1)
    })
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err)
    process.exit(1)
  })