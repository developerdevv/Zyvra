// =============================================
// CartItem.jsx — A single row in the cart
// =============================================
// Shows product image, name, price, and quantity controls.
// Receives the item and cart action functions as props.

// Props:
//   item           — cart item object (product + quantity)
//   increaseQty    — function to add 1 to this item's quantity
//   decreaseQty    — function to subtract 1 (removes item if qty reaches 0)
//   removeFromCart — function to delete this item completely from cart
function CartItem({ item, increaseQty, decreaseQty, removeFromCart }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex gap-4 items-center hover:shadow-md transition-shadow duration-200">

      {/* ===== PRODUCT THUMBNAIL ===== */}
      <div className="flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-xl"
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/${item.id + 10}/80/80`
          }}
        />
      </div>

      {/* ===== PRODUCT DETAILS ===== */}
      {/* min-w-0 is needed so text truncation (truncate) works inside flex */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-purple-400 font-semibold uppercase tracking-wide">
          {item.brand}
        </p>
        <h3 className="font-semibold text-gray-800 text-sm mt-0.5 truncate">
          {item.name}
        </h3>
        <p className="font-bold text-pink-500 mt-1">₹{item.price}</p>
      </div>

      {/* ===== QUANTITY CONTROLS + REMOVE ===== */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">

        {/* Quantity +/- row */}
        <div className="flex items-center gap-1.5 bg-gray-50 rounded-xl px-2 py-1">
          {/* Decrease quantity button */}
          <button
            onClick={() => decreaseQty(item.id)}
            className="w-7 h-7 bg-white rounded-lg shadow-sm flex items-center justify-center text-gray-600 hover:bg-pink-100 hover:text-pink-500 transition-all font-bold text-lg leading-none"
          >
            −
          </button>

          {/* Current quantity */}
          <span className="w-7 text-center font-semibold text-gray-800 text-sm">
            {item.quantity}
          </span>

          {/* Increase quantity button */}
          <button
            onClick={() => increaseQty(item.id)}
            className="w-7 h-7 bg-white rounded-lg shadow-sm flex items-center justify-center text-gray-600 hover:bg-pink-100 hover:text-pink-500 transition-all font-bold text-lg leading-none"
          >
            +
          </button>
        </div>

        {/* Line total for this item */}
        <p className="text-xs text-gray-400">
          Subtotal:{' '}
          <span className="font-semibold text-gray-700">₹{item.price * item.quantity}</span>
        </p>

        {/* Remove button */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-xs text-red-400 hover:text-red-600 transition-colors font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CartItem
