import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import ProductCard from '../components/ProductCard'
import AmbientNatureLayer from '../components/AmbientNatureLayer'
import { getToken } from '../services/auth'
import { fetchWishlistProducts } from '../services/wishlist'

function Wishlist() {
  const [wishlistProducts, setWishlistProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const isLoggedIn = Boolean(getToken())

  useEffect(() => {
    let cancelled = false

    async function loadWishlist() {
      try {
        const savedProducts = await fetchWishlistProducts()

        if (!cancelled) {
          setWishlistProducts(savedProducts)
          setError('')
        }
      } catch (err) {
        console.error('Unable to load wishlist:', err)

        if (!cancelled) {
          setError(
            err.message ||
              'Unable to load your wishlist from the EcoWise server.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadWishlist()

    function handleWishlistUpdate() {
      loadWishlist()
    }

    window.addEventListener('wishlistUpdated', handleWishlistUpdate)

    return () => {
      cancelled = true
      window.removeEventListener('wishlistUpdated', handleWishlistUpdate)
    }
  }, [])

  return (
    <div className="wishlist-page">
      <div className="page-band-header">
        <AmbientNatureLayer variant="band" />
        <div className="eco-container">
          <span className="section-eyebrow">Saved Choices</span>
          <h1>❤️ My Wishlist</h1>
          <p>
            Keep track of sustainable swaps you want to revisit or compare.
          </p>
          <span className="wishlist-mode-pill">
            {isLoggedIn
              ? '☁️ Synced with your EcoWise account'
              : '💾 Saved locally as guest'}
          </span>
        </div>
      </div>

      <div className="wishlist-body">
        {loading && (
          <div className="state-card">
            <p>Loading your wishlist...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-card">
            <p className="status-message status-error" role="alert">
              {error}
            </p>
            <p>Please make sure the EcoWise backend is running.</p>
          </div>
        )}

        {!loading && !error && wishlistProducts.length === 0 && (
          <div className="empty-wishlist">
            <h2>Your wishlist is empty</h2>
            <p>Add products from EcoWise to save them here.</p>
            <Link to="/#products" className="btn-primary">
              Browse Products
            </Link>
          </div>
        )}

        {!loading && !error && wishlistProducts.length > 0 && (
          <div className="wishlist-grid">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
