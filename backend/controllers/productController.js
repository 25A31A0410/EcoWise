const Product = require('../models/Product')

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

async function getAllProducts(req, res, next) {
  try {
    const products = await Product.find({}).sort({ id: 1 }).lean()
    return res.json({ products })
  } catch (error) {
    return next(error)
  }
}

async function searchProducts(req, res, next) {
  try {
    const query = typeof req.query.q === 'string' ? req.query.q.trim() : ''

    if (!query) {
      const products = await Product.find({}).sort({ id: 1 }).lean()
      return res.json({ products })
    }

    const regex = new RegExp(escapeRegex(query), 'i')
    const results = await Product.find({
      $or: [
        { name: regex },
        { category: regex },
        { description: regex },
        { materialInfo: regex },
        { materials: regex }
      ]
    })
      .sort({ id: 1 })
      .lean()

    return res.json({ products: results })
  } catch (error) {
    return next(error)
  }
}

async function getProductById(req, res, next) {
  try {
    const id = Number(req.params.id)

    if (!Number.isInteger(id)) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    const product = await Product.findOne({ id }).lean()

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    return res.json(product)
  } catch (error) {
    return next(error)
  }
}

module.exports = {
  getAllProducts,
  searchProducts,
  getProductById
}