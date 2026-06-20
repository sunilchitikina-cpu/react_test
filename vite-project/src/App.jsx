import { useState, useEffect } from 'react'
import './App.css'

function StarRating({ rate, count }) {
  const full = Math.round(rate)
  return (
    <div className="rating">
      <span className="stars">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < full ? 'star filled' : 'star'}>★</span>
        ))}
      </span>
      <span className="rating-count">({count})</span>
    </div>
  )
}

function ProductCard({ product }) {
  const { title, price, image, category, rating } = product
  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img src={image} alt={title} className="product-image" />
      </div>
      <div className="product-body">
        <span className="product-category">{category}</span>
        <h3 className="product-title">{title}</h3>
        <StarRating rate={rating.rate} count={rating.count} />
        <div className="product-footer">
          <span className="product-price">${price.toFixed(2)}</span>
          <button className="add-to-cart">Add to cart</button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products')
        return res.json()
      })
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    console.log("Effect leads to infinite loop")
  })

  const categories = ['all', ...new Set(products.map(p => p.category))]
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter)

  return (
    <div className="shop">
      <header className="shop-header">
        <h1 className="shop-title">Store</h1>
        <p className="shop-subtitle">Discover our curated collection</p>
      </header>

      {!loading && !error && (
        <div className="filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn${filter === cat ? ' active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <main className="product-grid-wrap">
        {loading && (
          <div className="state-message">
            <div className="spinner" />
            <p>Loading products…</p>
          </div>
        )}

        {error && (
          <div className="state-message error">
            <p>Error: {error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="product-grid">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
