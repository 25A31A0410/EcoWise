const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    emoji: {
      type: String,
      default: '🌱'
    },
    ecoScore: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true
    },
    plasticFree: {
      type: Boolean,
      default: false
    },
    reusable: {
      type: Boolean,
      default: false
    },
    refillable: {
      type: Boolean,
      default: false
    },
    packaging: {
      type: String,
      trim: true
    },
    // Preserves both array ingredient lists and string values such as 'Not applicable'
    ingredients: {
      type: mongoose.Schema.Types.Mixed,
      default: []
    },
    // Existing products use either materialInfo (items 1-3) or materials (items 4-25)
    materialInfo: {
      type: String,
      trim: true
    },
    materials: {
      type: String,
      trim: true
    },
    alternativeFor: {
      type: [String],
      default: undefined
    },
    whyBetter: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Product', productSchema)
