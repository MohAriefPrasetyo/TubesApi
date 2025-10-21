import mongoose from '#config/mongo'

// Clear existing model if exists
if (mongoose.models.User) {
  delete mongoose.models.User
}

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: {
      type: String,
      unique: true,
      lowercase: true
    },
    password: String,
    role: {
      type: String,
      enum: ['admin', 'staff'],
      default: 'staff'
    },
    isActive: {
      type: Boolean,
      default: true
    },
    lastLogin: Date
  },
  {
    timestamps: true
  }
)

export default mongoose.model('User', UserSchema)