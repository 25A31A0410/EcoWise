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
    price,
    plasticFree,
    reusable,
    refillable
  } = product


  const navigate = useNavigate()
  const location = useLocation()


  const [wishlisted, setWishlisted] =
    useState(
      id ? isInWishlist(id) : false
    )

  const [wishlistUpdating, setWishlistUpdating] =
    useState(false)

  const [wishlistError, setWishlistError] =
    useState('')


  /*
    Sync wishlist from backend when logged in
    and update status across route changes.
  */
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
        setWishlisted(
          id ? isInWishlist(id) : false
        )
      }
    }

    refreshWishlist()

    return () => {
      cancelled = true
    }

  }, [id, location.pathname])


  /*
    Listen for wishlist changes made
    by another component.
  */
  useEffect(() => {

    function updateWishlistStatus() {

      setWishlisted(
        id ? isInWishlist(id) : false
      )

    }


    window.addEventListener(
      'wishlistUpdated',
      updateWishlistStatus
    )


    return () => {

      window.removeEventListener(
        'wishlistUpdated',
        updateWishlistStatus
      )

    }

  }, [id])


  /*
    Check again when the browser window
    becomes active.
  */
  useEffect(() => {

    function checkWishlist() {

      setWishlisted(
        id ? isInWishlist(id) : false
      )

    }


    window.addEventListener(
      'focus',
      checkWishlist
    )


    return () => {

      window.removeEventListener(
        'focus',
        checkWishlist
      )

    }

  }, [id])


  const ecoScore =
    calculateEcoScore(product)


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

    <div className="product-card">

      <div className="product-emoji">
        {emoji || '🌱'}
      </div>


      <h2>
        {name || 'Product name unavailable'}
      </h2>


      <p>
        {description ||
          'Product description unavailable.'}
      </p>


      <p>
        <strong>Price:</strong>{' '}
        ₹{price ?? 'N/A'}
      </p>


      <p>
        <strong>Eco Score:</strong>{' '}
        {ecoScore}/100
      </p>


      <p>
        <strong>Plastic-free:</strong>{' '}
        {plasticFree
          ? 'Yes ♻️'
          : 'No'}
      </p>


      <p>
        <strong>Reusable:</strong>{' '}
        {reusable
          ? 'Yes 🔄'
          : 'No'}
      </p>


      {refillable && (

        <p>
          <strong>Refillable:</strong>{' '}
          Yes 🔁
        </p>

      )}


      <button
        onClick={handleViewDetails}
      >
        View Details
      </button>


      <button
        className="wishlist-button"
        onClick={handleWishlist}
        disabled={wishlistUpdating}
      >

        {wishlisted
          ? '❤️ Remove from Wishlist'
          : '🤍 Add to Wishlist'}

      </button>

      {wishlistError && (
        <p className="status-message status-error" role="alert">
          {wishlistError}
        </p>
      )}

    </div>

  )

}


export default ProductCard