import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getToken, logoutUser } from '../services/auth'
import { getWishlist, syncWishlist } from '../services/wishlist'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(getToken()))
  const [wishlistCount, setWishlistCount] = useState(() => getWishlist().length)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function syncNavState() {
      setIsLoggedIn(Boolean(getToken()))
      setWishlistCount(getWishlist().length)
      setMenuOpen(false)
    }

    syncNavState()

    if (getToken()) {
      syncWishlist().catch(() => {})
    }

    function syncWishlistCount() {
      setWishlistCount(getWishlist().length)
    }

    window.addEventListener('ecowiseAuthChanged', syncNavState)
    window.addEventListener('ecowiseLogout', syncNavState)
    window.addEventListener('wishlistUpdated', syncWishlistCount)
    window.addEventListener('wishlistCacheReady', syncWishlistCount)

    return () => {
      window.removeEventListener('ecowiseAuthChanged', syncNavState)
      window.removeEventListener('ecowiseLogout', syncNavState)
      window.removeEventListener('wishlistUpdated', syncWishlistCount)
      window.removeEventListener('wishlistCacheReady', syncWishlistCount)
    }
  }, [location.pathname, location.hash])

  function handleLogout() {
    logoutUser()
    setIsLoggedIn(false)
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <header className="site-nav">
      <nav className="nav-inner" aria-label="Primary navigation">
        <Link to="/" className="nav-brand">
          <span className="nav-brand-badge" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M19 4C12 4 6.5 8.5 6.5 15.5C6.5 17 6.8 18.4 7.3 19.6C8.6 19.9 10 20 11.5 20C17.5 20 20 14.5 20 6.5V4H19Z"
                fill="currentColor"
                fillOpacity="0.92"
              />
              <path
                d="M5 19C7.5 15.5 11.5 12.5 16 10"
                stroke="#087A3D"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>EcoWise</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav-links"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕ Close' : '☰ Menu'}
        </button>

        <div
          id="primary-nav-links"
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
        >
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/#products" className="nav-link">
            Products
          </Link>
          <Link to="/compare" className="nav-link">
            Compare
          </Link>
          <Link to="/wishlist" className="nav-link">
            <span>❤️ Wishlist</span>
            {wishlistCount > 0 && (
              <span className="nav-count-pill">{wishlistCount}</span>
            )}
          </Link>

          {isLoggedIn ? (
            <>
              <Link to="/profile" className="nav-link">
                Profile
              </Link>
              <button
                type="button"
                className="nav-logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-cta-link">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
