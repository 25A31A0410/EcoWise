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
          state: { notice: 'Account created! Please log in with your credentials.' }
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
    <div className="auth-page">
      <h1>Create EcoWise Account 🌱</h1>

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
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Create a password (min 6 characters)"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

export default Register
