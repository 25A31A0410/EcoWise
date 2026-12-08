import { Link } from 'react-router-dom'
import AmbientNatureLayer from './AmbientNatureLayer'

function Footer() {
  return (
    <footer className="site-footer">
      <AmbientNatureLayer variant="footer" />
      <div className="eco-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>🌱 EcoWise</h3>
            <p>
              A sustainability discovery platform helping you evaluate everyday
              products by packaging, reusability, refillability, and materials.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/#products">Products</Link>
              <Link to="/compare">Compare</Link>
              <Link to="/wishlist">Wishlist</Link>
              <Link to="/#learn">EcoScore Guide</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Account</h4>
            <div className="footer-links">
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
              <Link to="/profile">Profile</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>EcoWise Sustainability Discovery</span>
          <span>Packaging · Reusable · Refillable · Materials · Durability</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
