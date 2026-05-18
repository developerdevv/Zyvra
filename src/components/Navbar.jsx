// =============================================
// Navbar.jsx — Top navigation bar
// =============================================
// Shows on every page. Receives cartCount as a prop
// so it can display how many items are in the cart.

import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiShoppingBag, FiMenu, FiX } from 'react-icons/fi'

// Props:
//   cartCount — total number of items in the cart (number)
function Navbar({ cartCount }) {
  // Controls whether the mobile menu is open or closed
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">

        {/* ===== BRAND LOGO ===== */}
        <Link to="/" className="flex items-center gap-1">
          <span className="font-black text-2xl font-nunito tracking-wide">
            <span className="text-pink-500">T</span>
            <span className="text-purple-400">I</span>
            <span className="text-pink-400">R</span>
            <span className="text-purple-500">A</span>
          </span>
          <span className="text-xs text-gray-400 font-medium mt-1">beauty</span>
        </Link>

        {/* ===== DESKTOP NAV LINKS ===== */}
        {/* hidden on mobile (hidden), shown on md+ screens (md:flex) */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? 'text-pink-500 font-semibold border-b-2 border-pink-400 pb-0.5'
                : 'text-gray-500 hover:text-pink-500 font-medium transition-colors duration-200'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive
                ? 'text-pink-500 font-semibold border-b-2 border-pink-400 pb-0.5'
                : 'text-gray-500 hover:text-pink-500 font-medium transition-colors duration-200'
            }
          >
            Products
          </NavLink>
        </div>

        {/* ===== RIGHT SIDE: CART ICON + HAMBURGER ===== */}
        <div className="flex items-center gap-4">

          {/* Cart icon — shows item count badge when cart has items */}
          <Link to="/cart" className="relative p-1">
            <FiShoppingBag className="text-2xl text-gray-600 hover:text-pink-500 transition-colors" />
            {/* Badge only shows when cartCount > 0 */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Hamburger button — only visible on mobile */}
          <button
            className="md:hidden text-gray-600 hover:text-pink-500 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {/* Switch icon based on menu state */}
            {isMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* ===== MOBILE DROPDOWN MENU ===== */}
      {/* Only renders when isMenuOpen is true */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-pink-50 px-5 py-4 flex flex-col gap-3">
          <NavLink
            to="/"
            className="text-gray-600 hover:text-pink-500 font-medium py-2 flex items-center gap-2 transition-colors"
            onClick={() => setIsMenuOpen(false)} // Close menu on link click
          >
            🏠 Home
          </NavLink>
          <NavLink
            to="/products"
            className="text-gray-600 hover:text-pink-500 font-medium py-2 flex items-center gap-2 transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            🛍️ Products
          </NavLink>
          <NavLink
            to="/cart"
            className="text-gray-600 hover:text-pink-500 font-medium py-2 flex items-center gap-2 transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            🛒 Cart ({cartCount})
          </NavLink>
        </div>
      )}
    </nav>
  )
}

export default Navbar
