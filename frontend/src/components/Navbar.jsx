import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getToken, logoutUser } from '../services/auth'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(getToken()))

  useEffect(() => {
    function syncAuthState() {
      setIsLoggedIn(Boolean(getToken()))
    }

    syncAuthState()

    window.addEventListener('ecowiseAuthChanged', syncAuthState)
    window.addEventListener('ecowiseLogout', syncAuthState)

    return () => {
      window.removeEventListener('ecowiseAuthChanged', syncAuthState)
      window.removeEventListener('ecowiseLogout', syncAuthState)
    }
  }, [location.pathname])

  function handleLogout() {
    logoutUser()
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <nav aria-label="Primary navigation">
      <h2>
        <Link to="/" className="nav-brand">
          🌱 EcoWise
        </Link>
      </h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/#products">Products</Link>
        <Link to="/compare">Compare</Link>
        <Link to="/wishlist">❤️ Wishlist</Link>

        {isLoggedIn ? (
          <>
            <Link to="/profile">Profile</Link>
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
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
