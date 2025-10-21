import mongoose from '#config/mongo'

const ShoeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    brand: {
      type: String,
      required: true,
      trim: true
    },
    sizes: [{
      size: {
        type: Number,
        required: true
      },
      stock: {
        type: Number,
        required: true,
        min: 0
      }
    }],
    price: {
      type: Number,
      required: true,
      min: 0
    },
    status: {
      type: String,
      enum: ['available', 'low_stock', 'out_of_stock'],
      default: 'available'
    }
  },
  {
    timestamps: true
  }
)

const Shoe = mongoose.models.Shoe || mongoose.model('Shoe', ShoeSchema)
export default Shoe