import { useEffect, useState } from 'react'
import AmbientNatureLayer from '../components/AmbientNatureLayer'
import { getProducts } from '../services/api'
import calculateEcoScore from '../services/ecoScore'

function Compare() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [product1Id, setProduct1Id] = useState('')
  const [product2Id, setProduct2Id] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true)
        setError('')

        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        console.error(err)
        setError('Unable to load products from the EcoWise server.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const product1 = products.find(
    (product) => product.id === Number(product1Id)
  )
  const product2 = products.find(
    (product) => product.id === Number(product2Id)
  )

  const score1 = product1 ? calculateEcoScore(product1) : 0
  const score2 = product2 ? calculateEcoScore(product2) : 0

  return (
    <section className="compare-page">
      <div className="page-band-header">
        <AmbientNatureLayer variant="band" />
        <div className="eco-container">
          <span className="section-eyebrow">Side-by-Side Analysis</span>
          <h1>Compare Products</h1>
          <p>
            Compare products based on price, packaging, sustainability traits,
            and Eco Score.
          </p>
        </div>
      </div>

      <div className="compare-body">
        {loading && (
          <div className="state-card">
            <p>Loading products from the EcoWise server...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-card">
            <p className="status-message status-error" role="alert">
              {error}
            </p>
            <p>Please make sure the EcoWise backend is running.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="compare-selectors">
              <div className="compare-selector-card">
                <h3>Product 1</h3>
                <select
                  aria-label="Select Product 1"
                  value={product1Id}
                  onChange={(event) => setProduct1Id(event.target.value)}
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>

                {product1 && (
                  <div className="compare-preview-mini">
                    <span>{product1.emoji || '🌱'}</span>
                    <div>
                      <strong>{product1.name}</strong>
                      <div>
                        ₹{product1.price} · EcoScore {score1}/100
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="compare-selector-card">
                <h3>Product 2</h3>
                <select
                  aria-label="Select Product 2"
                  value={product2Id}
                  onChange={(event) => setProduct2Id(event.target.value)}
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>

                {product2 && (
                  <div className="compare-preview-mini">
                    <span>{product2.emoji || '🌱'}</span>
                    <div>
                      <strong>{product2.name}</strong>
                      <div>
                        ₹{product2.price} · EcoScore {score2}/100
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {product1 && product2 ? (
              <div className="comparison-table">
                <div className="comparison-row comparison-header">
                  <div>Feature</div>
                  <div>{product1.name}</div>
                  <div>{product2.name}</div>
                </div>

                <div className="comparison-row">
                  <div>Price</div>
                  <div>₹{product1.price}</div>
                  <div>₹{product2.price}</div>
                </div>

                <div className="comparison-row">
                  <div>Category</div>
                  <div>{product1.category}</div>
                  <div>{product2.category}</div>
                </div>

                <div className="comparison-row">
                  <div>Packaging</div>
                  <div>{product1.packaging}</div>
                  <div>{product2.packaging}</div>
                </div>

                <div className="comparison-row">
                  <div>Plastic-free</div>
                  <div>{product1.plasticFree ? 'Yes ♻️' : 'No'}</div>
                  <div>{product2.plasticFree ? 'Yes ♻️' : 'No'}</div>
                </div>

                <div className="comparison-row">
                  <div>Reusable</div>
                  <div>{product1.reusable ? 'Yes 🔄' : 'No'}</div>
                  <div>{product2.reusable ? 'Yes 🔄' : 'No'}</div>
                </div>

                <div className="comparison-row">
                  <div>Eco Score</div>
                  <div className={score1 >= score2 ? 'compare-winner-cell' : ''}>
                    {score1}/100
                  </div>
                  <div className={score2 >= score1 ? 'compare-winner-cell' : ''}>
                    {score2}/100
                  </div>
                </div>
              </div>
            ) : (
              <div className="state-card">
                <p>Select two products above to view their side-by-side comparison.</p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default Compare
