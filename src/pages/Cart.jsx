// =============================================
// Cart.jsx — Shopping cart page
// =============================================
// Shows:
//   - All items added to cart
//   - Quantity +/- controls for each item
//   - Order summary with total price
//   - Free shipping message
//   - Cute empty cart state when cart is empty

import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'

// Props:
//   cartItems      — array of products currently in the cart
//   removeFromCart — removes a product completely
//   increaseQty    — adds 1 to an item's quantity
//   decreaseQty    — removes 1 (deletes item if qty hits 0)
//   totalPrice     — total cost of all items (calculated in App.jsx)
function Cart({ cartItems, removeFromCart, increaseQty, decreaseQty, totalPrice }) {

  // ===== EMPTY CART STATE =====
  // If there are no items, show a friendly message instead of an empty page
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center max-w-sm">
          {/* Big emoji as illustration */}
          <div className="text-8xl mb-6">🛍️</div>
          <h2 className="text-2xl font-black text-gray-700 mb-3 font-nunito">
            Your cart is empty!
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Looks like you haven't added anything yet. Explore our collection and find something you'll love! 💕
          </p>
          <Link
            to="/products"
            className="inline-block bg-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-pink-600 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Start Shopping 🌸
          </Link>
        </div>
      </div>
    )
  }

  // Shipping is free when total is ₹499 or above
  const shippingFee = totalPrice >= 499 ? 0 : 50
  const grandTotal = totalPrice + shippingFee

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-5xl mx-auto">

        {/* ===== PAGE HEADING ===== */}
        <h1 className="text-3xl font-black text-gray-800 mb-8 font-nunito">
          My Cart 🛒{' '}
          <span className="text-base font-normal text-gray-400">
            ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
          </span>
        </h1>

        {/* Side-by-side layout on large screens, stacked on mobile */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ===== LEFT: CART ITEMS LIST ===== */}
          <div className="flex-1 flex flex-col gap-4">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>

          {/* ===== RIGHT: ORDER SUMMARY PANEL ===== */}
          {/* sticky top-24 keeps it visible as user scrolls through items */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">

              <h3 className="font-bold text-gray-800 text-lg mb-5">Order Summary</h3>

              {/* Line items for each product in cart */}
              <div className="space-y-2.5 mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-500">
                    {/* Truncate long names with flex and min-w-0 */}
                    <span className="truncate flex-1 mr-3 min-w-0">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-gray-700 flex-shrink-0">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Subtotal + Shipping rows */}
              <div className="border-t border-gray-100 pt-4 space-y-2.5">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-700">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Shipping</span>
                  <span className={shippingFee === 0 ? 'text-emerald-500 font-semibold' : 'font-medium text-gray-700'}>
                    {shippingFee === 0 ? 'Free 🎉' : `₹${shippingFee}`}
                  </span>
                </div>

                {/* Tip: show how much more to spend for free shipping */}
                {totalPrice < 499 && (
                  <p className="text-xs text-purple-400 bg-purple-50 rounded-lg px-3 py-2">
                    💡 Add ₹{499 - totalPrice} more for free shipping!
                  </p>
                )}
              </div>

              {/* Grand total row */}
              <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-800 text-base">Total</span>
                <span className="font-black text-pink-500 text-xl">₹{grandTotal}</span>
              </div>

              {/* Checkout CTA button */}
              <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3.5 rounded-2xl font-bold mt-6 hover:opacity-90 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg">
                Proceed to Checkout 💕
              </button>

              {/* Continue Shopping link */}
              <Link
                to="/products"
                className="block text-center text-sm text-gray-400 hover:text-pink-500 mt-4 transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Cart
