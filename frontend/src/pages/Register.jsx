import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../services/auth'

function Register() {
  const navigate = useNavigate()
  const redirectTimerRef = useRef(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current)
      }
    }
  }, [])

  const handleRegister = async (event) => {
    event.preventDefault()
    setError('')
    setSuccessMessage('')
    setLoading(true)

    try {
      const { response, data } = await registerUser(name, email, password)

      if (!response.ok) {
        setError(data.message || 'Unable to register user')
        return
      }

      setName('')
      setEmail('')
      setPassword('')
      setSuccessMessage('Registration successful! Redirecting to login...')

      redirectTimerRef.current = setTimeout(() => {
        navigate('/login', {
          state: {
            notice: 'Account created! Please log in with your credentials.'
          }
        })
      }, 1000)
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
          🌿
        </div>
        <h1>Create EcoWise Account</h1>
        <p className="auth-subtitle">
          Save sustainable favorites and keep your wishlist synced.
        </p>

        {error && (
          <p className="status-message status-error" role="alert">
            {error}
          </p>
        )}

        {successMessage && (
          <p className="status-message status-success" role="status">
            {successMessage} <Link to="/login">Go to Login</Link>
          </p>
        )}

        <form onSubmit={handleRegister}>
          <div className="auth-field">
            <label htmlFor="register-name">Full Name</label>
            <input
              id="register-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">Email</label>
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              placeholder="Create a password (min 6 characters)"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="auth-footer-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
