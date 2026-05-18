// =============================================
// App.jsx — Root component of the app
// =============================================
// This component does two important things:
//   1. Holds the CART STATE — all cart logic lives here
//   2. Sets up ROUTING — decides which page to show based on URL
//
// Why cart state is here:
//   Both Navbar (cart count badge) and Cart page (cart items)
//   need access to the cart. The easiest way to share state
//   between components is to put it in their common parent (App).
//   This is called "lifting state up".

import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'

function App() {
  // =============================================
  // CART STATE
  // cartItems is an array of product objects.
  // Each item also has a `quantity` field added when it enters the cart.
  // Example: { id: 1, name: "Serum", price: 899, quantity: 2, ... }
  // =============================================
  const [cartItems, setCartItems] = useState([])

  // ---- Also store a toast notification message ----
  // Shows a small popup at the bottom when an item is added
  const [toast, setToast] = useState('')

  // =============================================
  // addToCart — called when user clicks "Add to Cart"
  // =============================================
  // If the product is already in the cart → increase its quantity
  // If it's a new product → add it with quantity: 1
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id)

      if (existingItem) {
        // Product already in cart — just increase quantity
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      // Brand new product — add with quantity 1
      return [...prevItems, { ...product, quantity: 1 }]
    })

    // Show a toast notification for 2 seconds
    setToast(`${product.name} added to cart!`)
    setTimeout(() => setToast(''), 2000)
  }

  // =============================================
  // removeFromCart — removes a product entirely
  // =============================================
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    )
  }

  // =============================================
  // increaseQty — adds 1 to an item's quantity
  // =============================================
  const increaseQty = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  // =============================================
  // decreaseQty — subtracts 1 from an item's quantity
  // If quantity becomes 0, the item is removed from cart
  // =============================================
  const decreaseQty = (productId) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0) // Remove items with 0 quantity
    )
  }

  // =============================================
  // Derived values (calculated from cartItems)
  // =============================================

  // Total number of individual units across all cart items
  // Used for the badge number on the cart icon in Navbar
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  // Total price of everything in the cart
  // Used on the Cart page for the order summary
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    // min-h-screen + flex-col makes the footer stick to the bottom
    <div className="min-h-screen flex flex-col bg-[#fff8f0] font-poppins">

      {/* Navbar is outside <Routes> so it shows on every page */}
      <Navbar cartCount={cartCount} />

      {/* Main content area — flex-1 makes it fill remaining space */}
      <main className="flex-1">
        {/* Routes — only one <Route> renders at a time based on URL */}
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                removeFromCart={removeFromCart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
                totalPrice={totalPrice}
              />
            }
          />
        </Routes>
      </main>

      {/* Footer is outside <Routes> so it shows on every page */}
      <Footer />

      {/* ===== TOAST NOTIFICATION ===== */}
      {/* Only renders when toast state has a message */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gray-800 text-white text-sm px-5 py-3 rounded-2xl shadow-2xl z-50 flex items-center gap-2 animate-pulse">
          <span className="text-emerald-400 font-bold">✓</span>
          {toast}
        </div>
      )}
    </div>
  )
}

export default App
