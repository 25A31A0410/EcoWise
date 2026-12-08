import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/auth'
import { mergeGuestWishlist } from '../services/wishlist'

function Login() {
  const location = useLocation()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [statusMessage, setStatusMessage] = useState(
    () => location.state?.notice || ''
  )

  const handleLogin = async (event) => {
    event.preventDefault()
    setError('')
    setStatusMessage('')
    setLoading(true)

    try {
      const { response, data } = await loginUser(email, password)

      if (!response.ok) {
        setError(data.message || 'Login failed')
        return
      }

      localStorage.setItem('ecowise_token', data.token)
      localStorage.setItem('ecowise_user', JSON.stringify(data.user))

      window.dispatchEvent(new Event('ecowiseAuthChanged'))

      try {
        await mergeGuestWishlist()
      } catch (mergeError) {
        console.error('Guest wishlist merge warning:', mergeError)
      }

      setStatusMessage('Login successful!')
      navigate('/profile')
    } catch (err) {
      console.error(err)
      setError('Unable to connect to EcoWise server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-page">
        <div className="auth-icon-circle" aria-hidden="true">
          🌱
        </div>
        <h1>Welcome Back to EcoWise</h1>
        <p className="auth-subtitle">
          Log in to sync your wishlist across devices.
        </p>

        {statusMessage && (
          <p className="status-message status-success" role="status">
            {statusMessage}
          </p>
        )}

        {error && (
          <p className="status-message status-error" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-footer-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
