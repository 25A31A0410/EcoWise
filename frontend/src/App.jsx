import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import FeatureHighlights from './components/FeatureHighlights'
import CategorySection from './components/CategorySection'
import FeaturedProducts from './components/FeaturedProducts'
import Filter from './components/Filter'
import Recommendation from './components/Recommendation'
import RevealSection from './components/RevealSection'

import ProductDetails from './pages/ProductDetails'
import Compare from './pages/Compare'
import Wishlist from './pages/Wishlist'
import Register from './pages/Register'
import Login from './pages/Login'
import Profile from './pages/Profile'

function Home() {
  const location = useLocation()

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const [plasticFreeOnly, setPlasticFreeOnly] = useState(false)
  const [reusableOnly, setReusableOnly] = useState(false)
  const [maxPrice, setMaxPrice] = useState('')
  const [minEcoScore, setMinEcoScore] = useState('')

  useEffect(() => {
    if (location.hash === '#products' || location.hash === '#learn' || location.hash === '#recommendations') {
      const targetId = location.hash.slice(1)
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location.hash])

  function handleResetAllFilters() {
    setSelectedCategory('')
    setPlasticFreeOnly(false)
    setReusableOnly(false)
    setMaxPrice('')
    setMinEcoScore('')
  }

  return (
    <div>
      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <FeatureHighlights />

      <CategorySection
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <Filter
        plasticFreeOnly={plasticFreeOnly}
        setPlasticFreeOnly={setPlasticFreeOnly}
        reusableOnly={reusableOnly}
        setReusableOnly={setReusableOnly}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        minEcoScore={minEcoScore}
        setMinEcoScore={setMinEcoScore}
        onResetFilters={handleResetAllFilters}
      />

      <FeaturedProducts
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        plasticFreeOnly={plasticFreeOnly}
        reusableOnly={reusableOnly}
        maxPrice={maxPrice}
        minEcoScore={minEcoScore}
      />

      <Recommendation />

      <section id="learn" className="learn-section">
        <RevealSection className="eco-container">
          <div className="section-header">
            <span className="section-eyebrow">EcoScore Guide</span>
            <h2>How EcoWise Evaluates Every Product</h2>
            <p>
              Each product is scored transparently out of 100 points across five
              sustainability criteria.
            </p>
          </div>

          <div className="learn-grid">
            <div className="learn-pillar-card">
              <span className="learn-pillar-points">30 pts</span>
              <h3>Packaging</h3>
              <p>
                Rewards plastic-free and refillable packaging over conventional
                containers.
              </p>
            </div>
            <div className="learn-pillar-card">
              <span className="learn-pillar-points">25 pts</span>
              <h3>Reusable</h3>
              <p>
                Recognizes products built for repeated daily use instead of
                single-use disposal.
              </p>
            </div>
            <div className="learn-pillar-card">
              <span className="learn-pillar-points">20 pts</span>
              <h3>Refillable</h3>
              <p>
                Awards points when containers can be topped up rather than
                replaced.
              </p>
            </div>
            <div className="learn-pillar-card">
              <span className="learn-pillar-points">15 pts</span>
              <h3>Materials</h3>
              <p>
                Highlights bamboo, cotton, glass, stainless steel, and natural
                plant fibers.
              </p>
            </div>
            <div className="learn-pillar-card">
              <span className="learn-pillar-points">10 pts</span>
              <h3>Durability</h3>
              <p>
                Values long-lasting reusable and refillable designs that reduce
                replacement waste.
              </p>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
