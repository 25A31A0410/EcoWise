import { getProducts } from './api.js'
import { getToken } from './auth.js'

const WISHLIST_KEY = 'ecowise_wishlist'
const API_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  'http://localhost:5000/api'

let cachedToken = null
let cachedUserWishlist = null
let inFlightSync = null
let inFlightMerge = null
let isPageUnloading = false

function clearUserWishlistCache() {
  cachedToken = null
  cachedUserWishlist = null
  inFlightSync = null
  inFlightMerge = null
}

if (typeof window !== 'undefined') {
  window.addEventListener('ecowiseLogout', clearUserWishlistCache)
  window.addEventListener('pagehide', () => {
    isPageUnloading = true
  })
  window.addEventListener('pageshow', () => {
    isPageUnloading = false
  })
}

function getGuestWishlist() {
  const savedWishlist = localStorage.getItem(WISHLIST_KEY)

  if (!savedWishlist) {
    return []
  }

  try {
    const parsed = JSON.parse(savedWishlist)
    if (!Array.isArray(parsed)) {
      return []
    }
    return [...new Set(parsed.map(Number).filter((id) => Number.isInteger(id) && id > 0))]
  } catch {
    return []
  }
}

function saveGuestWishlist(wishlist) {
  const uniqueWishlist = [...new Set(wishlist.map(Number).filter((id) => Number.isInteger(id) && id > 0))]
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(uniqueWishlist))

  window.dispatchEvent(new Event('wishlistUpdated'))
}

function getWishlist() {
  const token = getToken()

  if (!token) {
    if (cachedToken !== null) {
      clearUserWishlistCache()
    }
    return getGuestWishlist()
  }

  if (cachedToken !== token) {
    clearUserWishlistCache()
    return []
  }

  return Array.isArray(cachedUserWishlist) ? cachedUserWishlist : []
}

function isInWishlist(productId) {
  const wishlist = getWishlist()
  return wishlist.includes(productId)
}

async function fetchDbWishlist(token) {
  const response = await fetch(`${API_URL}/wishlist`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to load wishlist')
  }

  const wishlist = Array.isArray(data.wishlist) ? data.wishlist : []
  const products = Array.isArray(data.products) ? data.products : []

  cachedToken = token
  cachedUserWishlist = wishlist

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('wishlistCacheReady'))
  }

  return { wishlist, products }
}

async function mergeGuestWishlist() {
  const token = getToken()
  if (!token) {
    return getGuestWishlist()
  }

  if (inFlightMerge) {
    return inFlightMerge
  }

  inFlightMerge = (async () => {
    const guestIds = getGuestWishlist()
    const { wishlist: dbWishlist } = await fetchDbWishlist(token)

    if (guestIds.length === 0) {
      window.dispatchEvent(new Event('wishlistUpdated'))
      return dbWishlist
    }

    const missingIds = guestIds.filter((id) => !dbWishlist.includes(id))
    let latestWishlist = dbWishlist
    const unmergedIds = []

    for (const productId of missingIds) {
      try {
        const response = await fetch(`${API_URL}/wishlist/${productId}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const data = await response.json()

        if (response.ok && Array.isArray(data.wishlist)) {
          latestWishlist = data.wishlist
        } else if (response.status !== 400 && response.status !== 404) {
          unmergedIds.push(productId)
        }
      } catch {
        unmergedIds.push(productId)
      }
    }

    if (unmergedIds.length === 0) {
      localStorage.removeItem(WISHLIST_KEY)
    } else {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(unmergedIds))
    }

    cachedToken = token
    cachedUserWishlist = latestWishlist
    window.dispatchEvent(new Event('wishlistUpdated'))

    if (unmergedIds.length > 0) {
      throw new Error('Some guest wishlist items could not be synced yet and were preserved locally.')
    }

    return latestWishlist
  })()

  try {
    return await inFlightMerge
  } finally {
    inFlightMerge = null
  }
}

async function syncWishlist(force = false) {
  const token = getToken()

  if (!token) {
    clearUserWishlistCache()
    return getGuestWishlist()
  }

  if (cachedToken !== token) {
    clearUserWishlistCache()
  }

  if (getGuestWishlist().length > 0) {
    return mergeGuestWishlist()
  }

  if (!force && cachedToken === token && Array.isArray(cachedUserWishlist)) {
    return cachedUserWishlist
  }

  if (inFlightSync) {
    return inFlightSync
  }

  inFlightSync = (async () => {
    try {
      const { wishlist } = await fetchDbWishlist(token)
      window.dispatchEvent(new Event('wishlistUpdated'))
      return wishlist
    } catch (error) {
      if (isPageUnloading || error?.name === 'AbortError') {
        return Array.isArray(cachedUserWishlist) ? cachedUserWishlist : []
      }
      throw error
    }
  })()

  try {
    return await inFlightSync
  } finally {
    inFlightSync = null
  }
}

async function fetchWishlistProducts() {
  const token = getToken()

  if (!token) {
    clearUserWishlistCache()
    const products = await getProducts()
    const savedIds = getGuestWishlist()
    return products.filter((product) => savedIds.includes(product.id))
  }

  if (cachedToken !== token) {
    clearUserWishlistCache()
  }

  if (getGuestWishlist().length > 0) {
    await mergeGuestWishlist()
  }

  const { products } = await fetchDbWishlist(token)
  return products
}

async function addToWishlist(productId) {
  const token = getToken()

  if (!token) {
    const wishlist = getGuestWishlist()
    if (!wishlist.includes(productId)) {
      wishlist.push(productId)
      saveGuestWishlist(wishlist)
    }
    return getGuestWishlist()
  }

  const response = await fetch(`${API_URL}/wishlist/${productId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to add product to wishlist')
  }

  const updatedWishlist = Array.isArray(data.wishlist) ? data.wishlist : []
  cachedToken = token
  cachedUserWishlist = updatedWishlist

  window.dispatchEvent(new Event('wishlistUpdated'))
  return updatedWishlist
}

async function removeFromWishlist(productId) {
  const token = getToken()

  if (!token) {
    const wishlist = getGuestWishlist()
    const updatedWishlist = wishlist.filter((id) => id !== productId)
    saveGuestWishlist(updatedWishlist)
    return updatedWishlist
  }

  const response = await fetch(`${API_URL}/wishlist/${productId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to remove product from wishlist')
  }

  const updatedWishlist = Array.isArray(data.wishlist) ? data.wishlist : []
  cachedToken = token
  cachedUserWishlist = updatedWishlist

  window.dispatchEvent(new Event('wishlistUpdated'))
  return updatedWishlist
}

export {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
  syncWishlist,
  mergeGuestWishlist,
  fetchWishlistProducts,
  clearUserWishlistCache
}
