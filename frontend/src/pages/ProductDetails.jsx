import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import IngredientInfo from '../components/IngredientInfo'
import PackagingInfo from '../components/PackagingInfo'

import { getProductById } from '../services/api'
import calculateEcoScore, { calculateEcoScoreBreakdown } from '../services/ecoScore'
import { getToken } from '../services/auth'
import {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
  syncWishlist
} from '../services/wishlist'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [wishlisted, setWishlisted] = useState(false)
  const [wishlistUpdating, setWishlistUpdating] = useState(false)
  const [wishlistError, setWishlistError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchProduct() {
      try {
        setLoading(true)
        setError('')

        const data = await getProductById(id)

        if (getToken()) {
          try {
            await syncWishlist()
          } catch (syncErr) {
            console.error('Wishlist sync error:', syncErr)
          }
        }

        if (!cancelled) {
          setProduct(data)
          setWishlisted(data?.id ? isInWishlist(data.id) : false)
        }
      } catch (err) {
        console.error(err)
        if (!cancelled) {
          setError(err.message || 'Product not found')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [id])

  useEffect(() => {
    function handleWishlistUpdate() {
      if (product?.id) {
        setWishlisted(isInWishlist(product.id))
      }
    }

    window.addEventListener('wishlistUpdated', handleWishlistUpdate)
    return () => {
      window.removeEventListener('wishlistUpdated', handleWishlistUpdate)
    }
  }, [product?.id])

  async function handleWishlistToggle() {
    if (!product?.id || wishlistUpdating) {
      return
    }

    setWishlistUpdating(true)
    setWishlistError('')

    try {
      if (wishlisted) {
        await removeFromWishlist(product.id)
      } else {
        await addToWishlist(product.id)
      }
    } catch (err) {
      console.error('Wishlist update failed:', err)
      setWishlistError(err.message || 'Unable to update wishlist')
    } finally {
      setWishlistUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="state-card">
          <h1>🌱 EcoWise</h1>
          <p>Loading product...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="product-details-page">
        <div className="state-card">
          <h1>🌱 EcoWise</h1>
          <h2>Product not found</h2>
          <p>We could not find the requested product.</p>
          <button type="button" onClick={() => navigate('/')}>
            ← Back to Products
          </button>
        </div>
      </div>
    )
  }

  const ecoScore = calculateEcoScore(product)
  const breakdown = calculateEcoScoreBreakdown(product)

  const pillars = [
    { label: 'Packaging', score: breakdown.packaging, max: 30 },
    { label: 'Reusable', score: breakdown.reusable, max: 25 },
    { label: 'Refillable', score: breakdown.refillable, max: 20 },
    { label: 'Materials', score: breakdown.material, max: 15 },
    { label: 'Durability', score: breakdown.durability, max: 10 }
  ]

  return (
    <div className="product-details-page">
      <button
        type="button"
        className="back-button"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="product-details-card">
        <div className="product-details-hero">
          <div className="product-details-visual">
            <div className="product-details-emoji">
              {product.emoji || '🌱'}
            </div>
          </div>

          <div className="product-details-summary">
            {product.category && (
              <span className="section-eyebrow">{product.category}</span>
            )}
            <h1>{product.name}</h1>
            <p className="product-details-description">
              {product.description}
            </p>

            <div className="product-details-price-row">
              <span className="product-details-price">
                ₹{product.price ?? 'N/A'}
              </span>
              <span className="product-details-score">
                🌱 Eco Score: {ecoScore}/100
              </span>
            </div>

            <button
              type="button"
              className={`wishlist-button${wishlisted ? ' is-saved' : ''}`}
              onClick={handleWishlistToggle}
              disabled={wishlistUpdating}
            >
              {wishlisted ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
            </button>

            {wishlistError && (
              <p className="status-message status-error" role="alert">
                {wishlistError}
              </p>
            )}
          </div>
        </div>

        <div className="product-details-features">
          <div className="detail-stat-box">
            <span>Plastic-free</span>
            <strong>{product.plasticFree ? 'Yes ♻️' : 'No'}</strong>
          </div>
          <div className="detail-stat-box">
            <span>Reusable</span>
            <strong>{product.reusable ? 'Yes 🔄' : 'No'}</strong>
          </div>
          <div className="detail-stat-box">
            <span>Refillable</span>
            <strong>{product.refillable ? 'Yes 🔁' : 'No'}</strong>
          </div>
          <div className="detail-stat-box">
            <span>Packaging</span>
            <strong>{product.packaging || 'Information not available'}</strong>
          </div>
        </div>

        <div className="eco-score-breakdown">
          <h2>EcoScore Breakdown ({ecoScore}/100)</h2>
          <div className="score-breakdown-grid">
            {pillars.map((pillar) => (
              <div className="score-pillar-item" key={pillar.label}>
                <div className="score-pillar-top">
                  <span>{pillar.label}</span>
                  <span>
                    {pillar.score}/{pillar.max}
                  </span>
                </div>
                <div className="product-score-bar-track">
                  <div
                    className="product-score-bar-fill"
                    style={{
                      width: `${Math.round((pillar.score / pillar.max) * 100)}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="product-details-reason">
          <h2>🌱 Why EcoWise includes this product</h2>
          <p>
            {product.whyBetter ||
              'This product is included based on its available sustainability and product information.'}
          </p>
        </div>
      </div>

      <div className="details-info-grid">
        <IngredientInfo product={product} />
        <PackagingInfo product={product} />
      </div>

      <div className="product-details-note">
        <strong>ℹ️ Important:</strong>
        <p>
          Product information can change depending on the manufacturer,
          formulation, packaging or product version. Always check the current
          product information before making a purchase.
        </p>
      </div>
    </div>
  )
}

export default ProductDetails
