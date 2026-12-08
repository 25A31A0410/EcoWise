const LEAF_ITEMS = [
  { id: 'leaf-1', cls: 'eco-leaf eco-leaf-1', color: '#087A3D', size: 28 },
  { id: 'leaf-2', cls: 'eco-leaf eco-leaf-2', color: '#2F8F4E', size: 22 },
  { id: 'leaf-3', cls: 'eco-leaf eco-leaf-3', color: '#174D2A', size: 24 },
  { id: 'leaf-4', cls: 'eco-leaf eco-leaf-4', color: '#58A95F', size: 20 },
  { id: 'leaf-5', cls: 'eco-leaf eco-leaf-5', color: '#087A3D', size: 26 }
]

const PARTICLE_CLASSES = [
  'eco-particle eco-particle-1',
  'eco-particle eco-particle-2',
  'eco-particle eco-particle-3',
  'eco-particle eco-particle-4',
  'eco-particle eco-particle-5',
  'eco-particle eco-particle-6'
]

function LeafSvg({ color, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M19 4C12.5 4 7 8.5 7 15C7 16.5 7.3 17.8 7.8 19C9 19.3 10.3 19.5 11.7 19.5C17.2 19.5 19.8 14.3 19.8 6.8V4H19Z"
        fill={color}
      />
      <path
        d="M6.5 18.5C9 15 12.2 12.2 16 10"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function AmbientNatureLayer({ variant = 'band' }) {
  const leaves = variant === 'footer' ? LEAF_ITEMS.slice(0, 3) : LEAF_ITEMS
  const particles = variant === 'footer' ? PARTICLE_CLASSES.slice(0, 4) : PARTICLE_CLASSES

  return (
    <div
      className={`eco-ambient-layer eco-ambient-${variant}`}
      aria-hidden="true"
    >
      {variant === 'hero' && <span className="hero-ambient-glow" />}

      {leaves.map((leaf) => (
        <span key={leaf.id} className={leaf.cls}>
          <LeafSvg
            color={variant === 'footer' ? '#A8D5A0' : leaf.color}
            size={leaf.size}
          />
        </span>
      ))}

      {particles.map((particleClass) => (
        <span key={particleClass} className={particleClass} />
      ))}
    </div>
  )
}

export default AmbientNatureLayer
