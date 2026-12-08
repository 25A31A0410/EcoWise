import { Link } from 'react-router-dom'
import AmbientNatureLayer from './AmbientNatureLayer'

function Hero({ searchTerm, setSearchTerm }) {
  function handleSearchSubmit(event) {
    event.preventDefault()
    const productsEl = document.getElementById('products')
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero-section">
      <AmbientNatureLayer variant="hero" />
      <div className="eco-container hero-grid">
        <div className="hero-content">
          <span className="hero-badge">
            <span>🌿</span>
            <span>Sustainable Product Discovery</span>
          </span>

          <h1>Discover Better. Choose Greener.</h1>

          <p className="hero-description">
            Explore everyday alternatives scored across packaging, reusability,
            refillability, and natural materials—so every swap is clearer and
            kinder to the planet.
          </p>

          <div className="hero-actions">
            <a href="#products" className="btn-primary">
              Explore Products
            </a>
            <Link to="/compare" className="btn-secondary">
              Compare Products
            </Link>
          </div>

          <div className="hero-search-card">
            <form className="search-box" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                aria-label="Search sustainable products"
                placeholder="Search bamboo, glass, refillable, cotton..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  className="filter-reset-btn"
                  onClick={() => setSearchTerm('')}
                >
                  Clear
                </button>
              )}
              <button type="submit">Search</button>
            </form>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-visual-card">
            <svg
              className="hero-visual-svg"
              viewBox="0 0 280 240"
              fill="none"
              role="img"
              aria-label="Green globe surrounded by botanical leaves"
            >
              <circle cx="140" cy="118" r="88" fill="#CBE7C8" />
              <circle cx="140" cy="118" r="68" fill="#A8D5A0" />
              <circle cx="140" cy="118" r="54" fill="#087A3D" />
              <path
                d="M110 92C122 86 138 92 142 104C146 116 130 122 126 134C122 144 108 148 98 136C92 122 98 98 110 92Z"
                fill="#73C07D"
              />
              <path
                d="M156 82C170 86 184 102 182 122C180 138 164 148 154 138C144 128 152 114 148 102C144 90 148 80 156 82Z"
                fill="#8FD196"
              />
              <path
                className="hero-leaf-sway"
                d="M66 154C66 118 92 98 122 96C106 116 102 142 118 164C94 170 72 166 66 154Z"
                fill="#174D2A"
              />
              <path
                className="hero-leaf-sway-alt"
                d="M214 150C212 116 188 98 160 98C176 118 180 142 164 164C188 168 208 164 214 150Z"
                fill="#2D8B4E"
              />
              <path
                className="hero-leaf-sway"
                d="M140 42C146 26 164 20 176 26C170 42 154 50 140 42Z"
                fill="#087A3D"
              />
              <path
                className="hero-leaf-sway-alt"
                d="M140 42C132 28 116 24 106 32C112 46 126 52 140 42Z"
                fill="#4CA760"
              />
              <circle cx="72" cy="64" r="7" fill="#087A3D" fillOpacity="0.3" />
              <circle cx="212" cy="68" r="10" fill="#087A3D" fillOpacity="0.2" />
            </svg>

            <div className="hero-visual-chips">
              <span className="hero-chip">🌱 EcoScore 0–100</span>
              <span className="hero-chip">♻️ Plastic-Free Picks</span>
              <span className="hero-chip">🔁 Refill &amp; Reuse</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
