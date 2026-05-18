// =============================================
// Products.jsx — All products listing page
// =============================================
// Features:
//   - Live search by product name or brand
//   - Category filter buttons
//   - Responsive product grid
//   - Empty state when no results found

import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

// Props:
//   addToCart — passed to each ProductCard
function Products({ addToCart }) {
  // Tracks what the user has typed in the search box
  const [searchTerm, setSearchTerm] = useState('')

  // Tracks which category pill is selected ("All" by default)
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Filter the products array based on both search and category
  // This runs every render — no button needed, results update live
  const filteredProducts = products.filter((product) => {
    // Does this product belong to the selected category?
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory

    // Does product name OR brand contain the search term? (case-insensitive)
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase())

    // Product must pass BOTH checks to be shown
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ===== PAGE HEADER ===== */}
      <div className="bg-gradient-to-r from-pink-100 via-purple-50 to-orange-50 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-2 font-nunito">
            All Products 🛍️
          </h1>
          <p className="text-gray-500">
            Discover our curated collection of beauty essentials
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* ===== SEARCH BAR ===== */}
        {/* Controlled input — value comes from state, onChange updates state */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="🔍  Search products or brands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-96 px-5 py-3 rounded-2xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* ===== CATEGORY FILTER PILLS ===== */}
        {/* Each button updates selectedCategory state when clicked */}
        <div className="flex gap-3 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-pink-500 text-white border-pink-500 shadow-md'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-pink-400 hover:text-pink-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ===== RESULTS COUNT ===== */}
        <p className="text-gray-400 text-sm mb-6">
          Showing{' '}
          <span className="font-semibold text-gray-700">{filteredProducts.length}</span>{' '}
          products
          {searchTerm && (
            <span>
              {' '}for "<span className="text-pink-500 font-medium">{searchTerm}</span>"
            </span>
          )}
        </p>

        {/* ===== PRODUCTS GRID or EMPTY STATE ===== */}
        {filteredProducts.length > 0 ? (
          // Show grid when products match the filters
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        ) : (
          // Show cute empty state when nothing matches
          <div className="text-center py-24">
            <div className="text-7xl mb-5">🔍</div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">No products found!</h3>
            <p className="text-gray-400 mb-6">
              Try a different keyword or select a different category.
            </p>
            {/* Clear button resets both filters */}
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('All')
              }}
              className="bg-pink-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-pink-600 transition-colors shadow-md"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products
