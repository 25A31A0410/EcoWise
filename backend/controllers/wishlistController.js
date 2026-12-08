const User = require('../models/User')
const Product = require('../models/Product')

function parseProductId(rawId) {
  const productId = Number(rawId)
  if (!Number.isInteger(productId) || productId <= 0) {
    return null
  }
  return productId
}

async function getWishlist(req, res, next) {
  try {
    const user = await User.findById(req.userId).lean()

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    const wishlistIds = Array.isArray(user.wishlist) ? user.wishlist : []

    const products = wishlistIds.length
      ? await Product.find({ id: { $in: wishlistIds } }).sort({ id: 1 }).lean()
      : []

    return res.json({
      wishlist: wishlistIds,
      products
    })
  } catch (error) {
    return next(error)
  }
}

async function addToWishlist(req, res, next) {
  try {
    const productId = parseProductId(req.params.productId)

    if (!productId) {
      return res.status(400).json({
        message: 'Invalid product ID'
      })
    }

    const productExists = await Product.exists({ id: productId })
    if (!productExists) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    const existingUser = await User.findById(req.userId).select('wishlist').lean()
    if (!existingUser) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    const alreadyInWishlist =
      Array.isArray(existingUser.wishlist) &&
      existingUser.wishlist.includes(productId)

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { $addToSet: { wishlist: productId } },
      { returnDocument: 'after' }
    ).lean()

    return res.status(alreadyInWishlist ? 200 : 201).json({
      message: alreadyInWishlist
        ? 'Product is already in your wishlist'
        : 'Product added to wishlist',
      alreadyInWishlist,
      wishlist: Array.isArray(updatedUser?.wishlist) ? updatedUser.wishlist : []
    })
  } catch (error) {
    return next(error)
  }
}

async function removeFromWishlist(req, res, next) {
  try {
    const productId = parseProductId(req.params.productId)

    if (!productId) {
      return res.status(400).json({
        message: 'Invalid product ID'
      })
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { $pull: { wishlist: productId } },
      { returnDocument: 'after' }
    ).lean()

    if (!updatedUser) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    return res.json({
      message: 'Product removed from wishlist',
      wishlist: Array.isArray(updatedUser.wishlist) ? updatedUser.wishlist : []
    })
  } catch (error) {
    return next(error)
  }
}

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist
}
