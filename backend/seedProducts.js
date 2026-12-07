const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true })

const mongoose = require('mongoose')
const connectDB = require('./config/db')
const Product = require('./models/Product')
const products = require('./data/products')

async function seedProducts() {
  try {
    await connectDB()

    const operations = products.map((product) => {
      const unsetFields = {}
      if (!Object.prototype.hasOwnProperty.call(product, 'materialInfo')) {
        unsetFields.materialInfo = ''
      }
      if (!Object.prototype.hasOwnProperty.call(product, 'materials')) {
        unsetFields.materials = ''
      }
      if (!Object.prototype.hasOwnProperty.call(product, 'alternativeFor')) {
        unsetFields.alternativeFor = ''
      }

      const updateDoc = { $set: product }
      if (Object.keys(unsetFields).length > 0) {
        updateDoc.$unset = unsetFields
      }

      return {
        updateOne: {
          filter: { id: product.id },
          update: updateDoc,
          upsert: true
        }
      }
    })

    const result = await Product.bulkWrite(operations, { ordered: true })
    const totalCount = await Product.countDocuments()

    console.log(
      `Seed complete: processed=${products.length}, inserted=${result.upsertedCount}, updated=${result.modifiedCount}, matched=${result.matchedCount}, totalInDB=${totalCount}`
    )
  } catch (error) {
    console.error('Product seed failed:', error.message)
    process.exitCode = 1
  } finally {
    await mongoose.disconnect()
  }
}

seedProducts()
