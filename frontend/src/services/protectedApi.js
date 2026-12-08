import { getToken } from './auth.js'

const API_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  'http://localhost:5000/api'

async function getProtectedData() {

  const token = getToken()

  if (!token) {
    return {
      response: { ok: false, status: 401 },
      data: { message: 'Access denied. Please log in.' }
    }
  }

  const response = await fetch(
    `${API_URL}/users/protected`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  const data = await response.json()

  return {
    response,
    data
  }
}

export default getProtectedData
