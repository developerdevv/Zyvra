// =============================================
// Footer.jsx — Bottom section of every page
// =============================================
// Shows brand info, quick navigation links,
// and social media icon buttons.

import { Link } from 'react-router-dom'
import { FiInstagram, FiTwitter, FiYoutube, FiFacebook } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-50 to-purple-50 border-t border-pink-100 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Three-column grid on desktop, single column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">

          {/* ===== BRAND COLUMN ===== */}
          <div>
            <div className="flex items-center gap-1 mb-3">
              <span className="font-black text-2xl font-nunito">
                <span className="text-pink-500">T</span>
                <span className="text-purple-400">I</span>
                <span className="text-pink-400">R</span>
                <span className="text-purple-500">A</span>
              </span>
              <span className="text-gray-400 text-xs font-medium mt-1">beauty</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your one-stop destination for all things beauty. Discover, glow, and feel your best every single day. 💕
            </p>
          </div>

          {/* ===== QUICK LINKS COLUMN ===== */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-gray-400 hover:text-pink-500 text-sm transition-colors duration-200">
                Home
              </Link>
              <Link to="/products" className="text-gray-400 hover:text-pink-500 text-sm transition-colors duration-200">
                All Products
              </Link>
              <Link to="/cart" className="text-gray-400 hover:text-pink-500 text-sm transition-colors duration-200">
                My Cart
              </Link>
            </div>
          </div>

          {/* ===== SOCIAL MEDIA COLUMN ===== */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {/* Each social icon is a circle button with hover effect */}
              <a
                href="#"
                className="w-9 h-9 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 hover:bg-pink-500 hover:text-white transition-all duration-200"
                aria-label="Instagram"
              >
                <FiInstagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-purple-100 rounded-full flex items-center justify-center text-purple-500 hover:bg-purple-500 hover:text-white transition-all duration-200"
                aria-label="Twitter"
              >
                <FiTwitter size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-red-100 rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200"
                aria-label="YouTube"
              >
                <FiYoutube size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-200"
                aria-label="Facebook"
              >
                <FiFacebook size={16} />
              </a>
            </div>
            <p className="text-gray-400 text-xs mt-4">
              Tag us <span className="text-pink-400 font-medium">#TIRABeauty</span> for a chance to be featured!
            </p>
          </div>
        </div>

        {/* ===== BOTTOM BAR ===== */}
        <div className="border-t border-pink-200 pt-6 text-center text-xs text-gray-400">
          <p>© 2024 TIRA Beauty. Made with 💕 for beauty lovers everywhere.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
