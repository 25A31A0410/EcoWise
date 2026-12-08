function Filter({
  plasticFreeOnly,
  setPlasticFreeOnly,
  reusableOnly,
  setReusableOnly,
  maxPrice,
  setMaxPrice,
  minEcoScore,
  setMinEcoScore,
  onResetFilters
}) {
  const hasActiveFilters =
    plasticFreeOnly ||
    reusableOnly ||
    maxPrice !== '' ||
    minEcoScore !== ''

  function handleReset() {
    if (onResetFilters) {
      onResetFilters()
      return
    }
    setPlasticFreeOnly(false)
    setReusableOnly(false)
    setMaxPrice('')
    setMinEcoScore('')
  }

  return (
    <section className="filters-section">
      <div className="eco-container">
        <div className="filter-panel">
          <div className="filter-panel-top">
            <h2>Filter Products</h2>
            {hasActiveFilters && (
              <button
                type="button"
                className="filter-reset-btn"
                onClick={handleReset}
              >
                Clear Filters
              </button>
            )}
          </div>

          <div className="filter-list">
            <label className="filter-pill">
              <input
                type="checkbox"
                checked={plasticFreeOnly}
                onChange={(event) =>
                  setPlasticFreeOnly(event.target.checked)
                }
              />
              <span>♻️ Plastic-free</span>
            </label>

            <label className="filter-pill">
              <input
                type="checkbox"
                checked={reusableOnly}
                onChange={(event) =>
                  setReusableOnly(event.target.checked)
                }
              />
              <span>🔄 Reusable</span>
            </label>

            <label className="filter-pill">
              <span>Maximum Price</span>
              <input
                type="number"
                placeholder="₹"
                value={maxPrice}
                onChange={(event) =>
                  setMaxPrice(event.target.value)
                }
              />
            </label>

            <label className="filter-pill">
              <span>Minimum Eco Score</span>
              <input
                type="number"
                placeholder="0–100"
                value={minEcoScore}
                onChange={(event) =>
                  setMinEcoScore(event.target.value)
                }
              />
            </label>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Filter
