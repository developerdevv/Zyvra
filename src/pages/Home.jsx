// =============================================
// Home.jsx — The landing / home page
// =============================================
// Sections:
//   1. Hero Banner
//   2. Categories
//   3. Featured Products (first 4)
//   4. Promo Banner
//   5. New Arrivals (last 4)

import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

// Props:
//   addToCart — passed down to each ProductCard so items can be added to cart
function Home({ addToCart }) {
  // Show only the first 4 products in "Featured" section
  const featuredProducts = products.slice(0, 4)

  // Show the last 4 products in "New Arrivals" section
  const newArrivals = products.slice(8, 12)

  // Category list for the category cards section
  const categories = [
    { name: 'Skincare',  icon: '🌿', bg: 'bg-green-50',  text: 'text-green-600',  border: 'border-green-200' },
    { name: 'Makeup',    icon: '💄', bg: 'bg-pink-50',   text: 'text-pink-600',   border: 'border-pink-200' },
    { name: 'Fragrance', icon: '🌸', bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
    { name: 'Body Care', icon: '✨', bg: 'bg-amber-50',  text: 'text-amber-600',  border: 'border-amber-200' },
    { name: 'Hair Care', icon: '💆', bg: 'bg-sky-50',    text: 'text-sky-600',    border: 'border-sky-200' },
    { name: 'Nail Care', icon: '💅', bg: 'bg-rose-50',   text: 'text-rose-600',   border: 'border-rose-200' },
  ]

  return (
    <div>

      {/* ================================================
          SECTION 1: HERO BANNER
      ================================================ */}
      <section className="bg-gradient-to-br from-pink-100 via-purple-50 to-orange-50 py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

          {/* Left side: headline, subtitle, CTA buttons, stats */}
          <div className="flex-1 text-center md:text-left">

            {/* Small promo tag above the headline */}
            <span className="inline-block bg-pink-200 text-pink-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              ✨ New Collection 2024
            </span>

            {/* Main heading */}
            <h1 className="text-4xl md:text-5xl font-black text-gray-800 leading-tight mb-5 font-nunito">
              Glow Up With <br />
              <span className="text-pink-500">TIRA Beauty</span> 💕
            </h1>

            {/* Subtitle paragraph */}
            <p className="text-gray-500 text-lg mb-8 leading-relaxed max-w-lg">
              Discover premium skincare, makeup, and fragrances curated just for you.
              Because you deserve to feel beautiful every day.
            </p>

            {/* Call-to-action buttons */}
            <div className="flex gap-4 justify-center md:justify-start flex-wrap">
              <Link
                to="/products"
                className="bg-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-pink-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Shop Now
              </Link>
              <Link
                to="/products"
                className="border-2 border-purple-400 text-purple-500 px-8 py-3 rounded-full font-semibold hover:bg-purple-500 hover:text-white transition-all duration-300"
              >
                Explore All
              </Link>
            </div>

            {/* Stat pills below buttons */}
            <div className="flex gap-8 mt-10 justify-center md:justify-start">
              {[
                { number: '500+', label: 'Products' },
                { number: '50K+', label: 'Customers' },
                { number: '100%', label: 'Authentic' },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <p className="font-bold text-gray-800 text-xl">{stat.number}</p>
                  <p className="text-gray-400 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side: hero image with decorative glow */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative">
              {/* Blurry background glow circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full blur-3xl opacity-30 scale-110" />

              {/* Main hero image */}
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop"
                alt="TIRA Beauty products collection"
                className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-3xl shadow-2xl"
                onError={(e) => {
                  e.target.src = 'https://picsum.photos/seed/beauty/500/500'
                }}
              />

              {/* Floating rating badge on the image */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <div>
                  <p className="text-xs text-gray-400 leading-none">Avg Rating</p>
                  <p className="font-bold text-gray-800 text-sm leading-tight">4.8 / 5</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================
          SECTION 2: SHOP BY CATEGORY
      ================================================ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Section heading */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-800 mb-2 font-nunito">
              Shop by Category
            </h2>
            <p className="text-gray-400">Find exactly what you're looking for</p>
          </div>

          {/* Category grid — 2 columns on mobile, 6 on desktop */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to="/products"
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 ${cat.bg} ${cat.text} ${cat.border} hover:scale-105 hover:shadow-md transition-all duration-200`}
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="font-semibold text-xs text-center">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================
          SECTION 3: FEATURED PRODUCTS
      ================================================ */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Section heading row with "View All" link */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-gray-800 font-nunito">Featured Products</h2>
              <p className="text-gray-400 mt-1">Handpicked just for you ✨</p>
            </div>
            <Link to="/products" className="text-pink-500 font-semibold hover:text-pink-600 text-sm hidden sm:block">
              View All →
            </Link>
          </div>

          {/* Product cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>

          {/* Mobile-only "View All" button */}
          <div className="text-center mt-8 sm:hidden">
            <Link
              to="/products"
              className="inline-block border-2 border-pink-400 text-pink-500 px-8 py-2.5 rounded-full font-semibold hover:bg-pink-500 hover:text-white transition-all"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================
          SECTION 4: PROMO BANNER
      ================================================ */}
      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Gradient promotional card */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 md:p-14 text-white text-center relative overflow-hidden">

            {/* Decorative background circles (just visual flair) */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white opacity-5 rounded-full translate-x-1/4 translate-y-1/4 pointer-events-none" />

            {/* Badge */}
            <span className="inline-block bg-white bg-opacity-20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
              🎉 Limited Time Offer
            </span>

            <h3 className="text-3xl md:text-4xl font-black mb-4 font-nunito">
              Get 20% Off Your First Order!
            </h3>

            <p className="text-purple-100 mb-6 text-lg">
              Use code:{' '}
              <span className="font-bold bg-white text-purple-600 px-4 py-1 rounded-full">
                GLOWUP20
              </span>
            </p>

            <Link
              to="/products"
              className="inline-block bg-white text-purple-600 font-bold px-8 py-3 rounded-full hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Grab the Deal 💕
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================
          SECTION 5: NEW ARRIVALS
      ================================================ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-gray-800 font-nunito">New Arrivals</h2>
              <p className="text-gray-400 mt-1">Fresh drops just for you 🌸</p>
            </div>
            <Link to="/products" className="text-pink-500 font-semibold hover:text-pink-600 text-sm hidden sm:block">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
