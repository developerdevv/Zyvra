// =============================================
// ProductCard.jsx — Reusable product card
// =============================================
// Used on both the Home page and Products page.
// Receives a single product object and the addToCart function as props.

import { useState } from 'react'

// Props:
//   product  — a single product object from products.js
//   addToCart — function from App.jsx to add item to cart
function ProductCard({ product, addToCart }) {
  // "added" state gives visual feedback when user clicks Add to Cart
  const [added, setAdded] = useState(false)

  // When Add to Cart is clicked:
  // 1. Call addToCart with this product
  // 2. Briefly show "Added! ✓" text on the button
  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500) // Reset button after 1.5 seconds
  }

  // Calculate discount percentage from original vs current price
  const discount =
    product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null

  // Render star icons based on rating number
  const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`text-sm ${star <= Math.floor(rating) ? 'text-yellow-400' : 'text-gray-200'}`}
      >
        ★
      </span>
    ))
  }

  return (
    // Card container — hover lifts it up and adds stronger shadow
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-1.5">

      {/* ===== PRODUCT IMAGE AREA ===== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-400"
          // If image URL fails to load, fallback to a consistent placeholder
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/${product.id + 10}/400/400`
          }}
        />

        {/* Badge (Bestseller / Trending / etc.) */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}

        {/* "New" tag — only shows if no other badge */}
        {product.isNew && !product.badge && (
          <span className="absolute top-3 left-3 bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            New ✨
          </span>
        )}

        {/* Discount percentage badge in top-right corner */}
        {discount && (
          <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
      </div>

      {/* ===== PRODUCT INFO ===== */}
      <div className="p-4">

        {/* Brand name — small, purple, uppercase */}
        <p className="text-xs text-purple-400 font-semibold uppercase tracking-wider mb-1">
          {product.brand}
        </p>

        {/* Product name */}
        <h3 className="font-semibold text-gray-800 text-sm leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Star rating + review count */}
        <div className="flex items-center gap-1 mb-3">
          {renderStars(product.rating)}
          <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
        </div>

        {/* Price row: current price + crossed-out original */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="font-bold text-gray-800 text-lg">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-gray-400 text-sm line-through">₹{product.originalPrice}</span>
          )}
        </div>

        {/* Add to Cart button — changes text briefly when clicked */}
        <button
          onClick={handleAddToCart}
          className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 ${
            added
              ? 'bg-emerald-500 text-white'         // Green when just added
              : 'bg-pink-500 hover:bg-pink-600 text-white' // Pink by default
          }`}
        >
          {added ? 'Added! ✓' : 'Add to Cart 🛍️'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
