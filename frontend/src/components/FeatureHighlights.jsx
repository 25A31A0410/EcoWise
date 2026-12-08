import { Link } from 'react-router-dom'
import AmbientNatureLayer from './AmbientNatureLayer'
import RevealSection from './RevealSection'

function FeatureHighlights() {
  return (
    <section className="features-band" aria-label="EcoWise core features">
      <AmbientNatureLayer variant="band" />
      <RevealSection className="eco-container">
        <div className="section-header">
          <span className="section-eyebrow">Why EcoWise</span>
          <h2>Everything You Need for Smarter Swaps</h2>
          <p>
            Evaluate products transparently, compare options side by side, and
            save your favorites across devices.
          </p>
        </div>

        <div className="features-grid">
          <Link to="/#products" className="feature-card">
            <span className="feature-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3L19 7V12C19 16.5 16 20 12 21C8 20 5 16.5 5 12V7L12 3Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M9 12L11.2 14.2L15.5 9.8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3>EcoScore</h3>
            <p>
              Every item is scored out of 100 across packaging, reusability,
              refillability, and material quality.
            </p>
            <span className="feature-link-text">Browse scored products →</span>
          </Link>

          <Link to="/compare" className="feature-card">
            <span className="feature-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="7" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="4" width="7" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
            <h3>Compare</h3>
            <p>
              Put any two sustainable products side by side on price, packaging,
              traits, and EcoScore.
            </p>
            <span className="feature-link-text">Compare products →</span>
          </Link>

          <Link to="/wishlist" className="feature-card">
            <span className="feature-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 20.5C12 20.5 4 15.2 4 9.5C4 6.9 6 5 8.4 5C10 5 11.3 5.8 12 7C12.7 5.8 14 5 15.6 5C18 5 20 6.9 20 9.5C20 15.2 12 20.5 12 20.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3>Wishlist</h3>
            <p>
              Save everyday swaps as a guest or log in to sync your personal
              wishlist in MongoDB.
            </p>
            <span className="feature-link-text">Open wishlist →</span>
          </Link>

          <Link to="/#learn" className="feature-card">
            <span className="feature-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M12 10.5V16M12 7.5H12.01"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <h3>Learn</h3>
            <p>
              Understand how EcoWise calculates EcoScores, ingredient details,
              and packaging insights.
            </p>
            <span className="feature-link-text">See how it works →</span>
          </Link>
        </div>
      </RevealSection>
    </section>
  )
}

export default FeatureHighlights
