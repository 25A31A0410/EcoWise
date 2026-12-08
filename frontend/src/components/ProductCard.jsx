import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import calculateEcoScore from '../services/ecoScore'
import { getToken } from '../services/auth'

import {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
  syncWishlist
} from '../services/wishlist'

function ProductCard(props) {
  const product = props.product || props

  const {
    id,
    name,
    description,
    emoji,
    category,
    price,
    plasticFree,
    reusable,
    refillable
  } = product

  const navigate = useNavigate()
  const location = useLocation()

  const [wishlisted, setWishlisted] = useState(
    id ? isInWishlist(id) : false
  )
  const [wishlistUpdating, setWishlistUpdating] = useState(false)
  const [wishlistError, setWishlistError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function refreshWishlist() {
      if (getToken()) {
        try {
          await syncWishlist()
        } catch (error) {
          if (!cancelled) {
            console.error('Wishlist sync error:', error)
          }
        }
      }

      if (!cancelled) {
        setWishlisted(id ? isInWishlist(id) : false)
      }
    }

    refreshWishlist()

    return () => {
      cancelled = true
    }
  }, [id, location.pathname])

  useEffect(() => {
    function updateWishlistStatus() {
      setWishlisted(id ? isInWishlist(id) : false)
    }

    window.addEventListener('wishlistUpdated', updateWishlistStatus)

    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlistStatus)
    }
  }, [id])

  useEffect(() => {
    function checkWishlist() {
      setWishlisted(id ? isInWishlist(id) : false)
    }

    window.addEventListener('focus', checkWishlist)

    return () => {
      window.removeEventListener('focus', checkWishlist)
    }
  }, [id])

  const ecoScore = calculateEcoScore(product)

  async function handleWishlist() {
    if (!id || wishlistUpdating) {
      return
    }

    setWishlistUpdating(true)
    setWishlistError('')

    try {
      if (wishlisted) {
        await removeFromWishlist(id)
      } else {
        await addToWishlist(id)
      }
    } catch (error) {
      console.error('Wishlist update failed:', error)
      setWishlistError(error.message || 'Unable to update wishlist')
    } finally {
      setWishlistUpdating(false)
    }
  }

  function handleViewDetails() {
    if (!id) {
      return
    }
    navigate(`/product/${id}`)
  }

  return (
    <article className="product-card">
      <div className="product-card-visual">
        {category && <span className="product-category-tag">{category}</span>}
        <span className="product-ecoscore-badge">🌱 {ecoScore}/100</span>
        <div className="product-emoji">{emoji || '🌱'}</div>
      </div>

      <h2>{name || 'Product name unavailable'}</h2>

      <p className="product-card-desc">
        {description || 'Product description unavailable.'}
      </p>

      <div className="product-card-meta">
        <span className="product-price">₹{price ?? 'N/A'}</span>
        <span className="trait-chip">EcoScore {ecoScore}%</span>
      </div>

      <div className="product-score-bar-wrap" aria-hidden="true">
        <div className="product-score-bar-track">
          <div
            className="product-score-bar-fill"
            style={{ width: `${Math.min(100, Math.max(0, ecoScore))}%` }}
          />
        </div>
      </div>

      <div className="product-traits">
        <span className={`trait-chip${plasticFree ? '' : ' trait-chip-muted'}`}>
          {plasticFree ? '♻️ Plastic-free' : 'Plastic-free: No'}
        </span>
        <span className={`trait-chip${reusable ? '' : ' trait-chip-muted'}`}>
          {reusable ? '🔄 Reusable' : 'Reusable: No'}
        </span>
        {refillable && <span className="trait-chip">🔁 Refillable</span>}
      </div>

      <div className="product-card-actions">
        <button type="button" onClick={handleViewDetails}>
          View Details
        </button>

        <button
          type="button"
          className={`wishlist-button${wishlisted ? ' is-saved' : ''}`}
          onClick={handleWishlist}
          disabled={wishlistUpdating}
        >
          {wishlisted ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
        </button>
      </div>

      {wishlistError && (
        <p className="status-message status-error" role="alert">
          {wishlistError}
        </p>
      )}
    </article>
  )
}

export default ProductCard
