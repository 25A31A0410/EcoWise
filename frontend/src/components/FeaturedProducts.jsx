import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import RevealSection from './RevealSection'

import { getProducts } from '../services/api'
import calculateEcoScore from '../services/ecoScore'

function FeaturedProducts({
  searchTerm,
  selectedCategory,
  plasticFreeOnly,
  reusableOnly,
  maxPrice,
  minEcoScore
}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      search === '' ||
      product.name?.toLowerCase().includes(search) ||
      product.description?.toLowerCase().includes(search) ||
      product.category?.toLowerCase().includes(search) ||
      product.materialInfo?.toLowerCase().includes(search) ||
      product.materials?.toLowerCase().includes(search)

    const matchesCategory =
      selectedCategory === '' || product.category === selectedCategory

    const matchesPlasticFree =
      !plasticFreeOnly || product.plasticFree === true

    const matchesReusable = !reusableOnly || product.reusable === true

    const matchesPrice =
      maxPrice === '' || product.price <= Number(maxPrice)

    const ecoScore = calculateEcoScore(product)

    const matchesEcoScore =
      minEcoScore === '' || ecoScore >= Number(minEcoScore)

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPlasticFree &&
      matchesReusable &&
      matchesPrice &&
      matchesEcoScore
    )
  })

  if (loading) {
    return (
      <section id="products" className="featured-products">
        <div className="eco-container">
          <div className="products-toolbar">
            <div>
              <h2>🌱 Featured Sustainable Products</h2>
              <p>Loading products from the EcoWise server...</p>
            </div>
          </div>
          <div className="state-card">
            <p>Fetching verified eco-friendly products...</p>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="products" className="featured-products">
        <div className="eco-container">
          <div className="products-toolbar">
            <div>
              <h2>🌱 Featured Sustainable Products</h2>
            </div>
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
    <section id="products" className="featured-products">
      <RevealSection className="eco-container">
        <div className="products-toolbar">
          <div>
            <h2>🌱 Featured Sustainable Products</h2>
            <p>
              {selectedCategory
                ? `Showing category: ${selectedCategory}`
                : 'Discover sustainable alternatives across everyday categories.'}
            </p>
          </div>
          <span className="products-count-badge">
            Showing {filteredProducts.length} of {products.length} products
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="state-card no-products">
            <h3>No products found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </RevealSection>
    </section>
  )
}

export default FeaturedProducts
