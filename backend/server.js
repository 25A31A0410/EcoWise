require('dotenv').config()
const connectDB = require('./config/db')

const express = require('express')
const cors = require('cors')

const productRoutes = require('./routes/productRoutes')
const userRoutes = require('./routes/userRoutes')
const wishlistRoutes = require('./routes/wishlistRoutes')

const {
  notFound,
  errorHandler
} = require('./middleware/errorMiddleware')

const app = express()

const PORT = process.env.PORT || 5000

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  ...(process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)
]

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, true)
      }

      const normalizedOrigin = origin.replace(/\/+$/, '')
      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true)
      }

      return callback(null, false)
    }
  })
)
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the EcoWise API 🌱'
  })
})

app.use('/api/products', productRoutes)

app.use('/api/users', userRoutes)

app.use('/api/wishlist', wishlistRoutes)

app.use(notFound)

app.use(errorHandler)

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`EcoWise backend running on http://localhost:${PORT}`)
  })
})