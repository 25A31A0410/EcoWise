import RevealSection from './RevealSection'

const CATEGORIES = [
  {
    value: '',
    label: 'All Categories',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    value: 'Personal Care',
    label: 'Personal Care',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 5H15V8H9V5Z" stroke="currentColor" strokeWidth="2" />
        <rect x="7" y="8" width="10" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    value: 'Haircare',
    label: 'Haircare',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 4C9.5 7.5 7 10.5 7 14C7 16.8 9.2 19 12 19C14.8 19 17 16.8 17 14C17 10.5 14.5 7.5 12 4Z"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    )
  },
  {
    value: 'Period Care',
    label: 'Period Care',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 4V7M12 17V20M4 12H7M17 12H20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    value: 'Home',
    label: 'Home',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 11L12 4L20 11V19C20 19.6 19.6 20 19 20H5C4.4 20 4 19.6 4 19V11Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
  {
    value: 'Kitchen',
    label: 'Kitchen',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M6 12H18V14C18 17.3 15.3 20 12 20C8.7 20 6 17.3 6 14V12Z" stroke="currentColor" strokeWidth="2" />
        <path d="M9 8V5M12 8V4M15 8V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    value: 'Lifestyle',
    label: 'Lifestyle',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M6 9H18L19 20H5L6 9Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 9V7C9 5.3 10.3 4 12 4C13.7 4 15 5.3 15 7V9" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    value: 'Stationery',
    label: 'Stationery',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M15 5L19 9L9 19H5V15L15 5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
]

function CategorySection({ selectedCategory = '', setSelectedCategory }) {
  return (
    <section className="categories-section">
      <RevealSection className="eco-container">
        <div className="section-header">
          <span className="section-eyebrow">Popular Categories</span>
          <h2>Explore Sustainable Categories</h2>
          <p>
            Select a category to filter everyday essentials from our catalog.
          </p>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.value

            return (
              <button
                key={category.label}
                type="button"
                className={`category-card${isActive ? ' active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category.value)}
              >
                <span className="category-svg-wrap" aria-hidden="true">
                  {category.icon}
                </span>
                <span>{category.label}</span>
              </button>
            )
          })}
        </div>
      </RevealSection>
    </section>
  )
}

export default CategorySection
