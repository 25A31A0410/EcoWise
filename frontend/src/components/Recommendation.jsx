import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AmbientNatureLayer from './AmbientNatureLayer'
import RevealSection from './RevealSection'
import { getProducts } from '../services/api'
import getRecommendations from '../services/recommendation'
import calculateEcoScore from '../services/ecoScore'

function Recommendation() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [category, setCategory] = useState('')
  const [plasticFree, setPlasticFree] = useState(false)
  const [reusable, setReusable] = useState(false)
  const [maxPrice, setMaxPrice] = useState('')
  const [minEcoScore, setMinEcoScore] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true)
        setError('')

        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        console.error(err)
        setError('Unable to load recommendations from the EcoWise server.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const recommendations = getRecommendations(products, {
    category,
    plasticFree,
    reusable,
    maxPrice,
    minEcoScore
  })

  if (loading) {
    return (
      <section id="recommendations" className="recommendation-band">
        <div className="eco-container recommendation-section">
          <div className="section-header">
            <span className="section-eyebrow">Smart Match</span>
            <h2>🌱 Find Products for You</h2>
            <p>Loading recommendations from the EcoWise server...</p>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="recommendations" className="recommendation-band">
        <div className="eco-container recommendation-section">
          <div className="section-header">
            <span className="section-eyebrow">Smart Match</span>
            <h2>🌱 Find Products for You</h2>
          </div>
          <div className="state-card">
            <p className="status-message status-error" role="alert">
              {error}
            </p>
            <p>Please make sure the EcoWise backend is running.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="recommendations" className="recommendation-band">
      <AmbientNatureLayer variant="band" />
      <RevealSection className="eco-container recommendation-section">
        <div className="section-header">
          <span className="section-eyebrow">Personalized Discovery</span>
          <h2>🌱 Find Products for You</h2>
          <p>
            Tell EcoWise what you are looking for and we will find matching
            products.
          </p>
        </div>

        <div className="recommendation-form">
          <label>
            <span>Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Personal Care">Personal Care</option>
              <option value="Haircare">Haircare</option>
              <option value="Period Care">Period Care</option>
              <option value="Home">Home</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Stationery">Stationery</option>
            </select>
          </label>

          <label className="recommendation-checkbox">
            <input
              type="checkbox"
              checked={plasticFree}
              onChange={(event) => setPlasticFree(event.target.checked)}
            />
            <span>Plastic-free</span>
          </label>

          <label className="recommendation-checkbox">
            <input
              type="checkbox"
              checked={reusable}
              onChange={(event) => setReusable(event.target.checked)}
            />
            <span>Reusable</span>
          </label>

          <label>
            <span>Maximum Price</span>
            <input
              type="number"
              placeholder="₹"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            />
          </label>

          <label>
            <span>Minimum Eco Score</span>
            <input
              type="number"
              placeholder="0–100"
              value={minEcoScore}
              onChange={(event) => setMinEcoScore(event.target.value)}
            />
          </label>
        </div>

        <div className="recommendation-results">
          <h3 className="recommendation-results-title">
            Matching Products ({recommendations.length})
          </h3>

          {recommendations.length === 0 ? (
            <div className="state-card">
              <p>
                No products currently match your preferences. Try changing some
                filters.
              </p>
            </div>
          ) : (
            <div className="recommendation-list">
              {recommendations.map((product) => (
                <div className="recommendation-card" key={product.id}>
                  <div className="recommendation-card-top">
                    <span className="recommendation-emoji">
                      {product.emoji || '🌱'}
                    </span>
                    <span className="trait-chip">
                      🌱 {calculateEcoScore(product)}/100
                    </span>
                  </div>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <p>
                    <strong>Price:</strong> ₹{product.price}
                  </p>
                  <p>
                    <strong>Plastic-free:</strong>{' '}
                    {product.plasticFree ? 'Yes ♻️' : 'No'} ·{' '}
                    <strong>Reusable:</strong>{' '}
                    {product.reusable ? 'Yes 🔄' : 'No'}
                  </p>

                  <div className="recommendation-card-link">
                    <Link to={`/product/${product.id}`} className="btn-secondary">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </RevealSection>
    </section>
  )
}

export default Recommendation
