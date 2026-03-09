
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { cartContext } from "../Context/ContextCart";
import Checkout from "./Checkout";

const Cart = () => {

  const navigate = useNavigate();

  const {
    cart,            // array of cart items
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart
  } = useContext(cartContext);

  // Empty cart
  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 font-extrabold text-2xl">
        Your cart is empty 🛒
      </div>
    );
  }

  // Total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <section className="bg-gray-100 min-h-screen p-4">
      <div className="max-w-7xl mx-auto bg-white rounded p-6 shadow">
        <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

        <div className="space-y-4">
          {cart.map(item => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-50 p-4 rounded gap-4"
            >
              {/* Left */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.category}</p>
                  <p className="font-bold text-gray-900">
                    Rs {item.price} × {item.qty} = Rs {item.price * item.qty}
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  −
                </button>

                <span className="font-semibold">{item.qty}</span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-3 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="text-right mt-6">
            <p className="text-xl font-bold">
              Total: Rs {totalPrice}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t pt-6 flex justify-between items-center">
  <div>
    <p className="text-gray-600">
      Items: {cart.reduce((s, i) => s + i.qty, 0)}
    </p>
    <p className="text-xl font-bold">
      Total: Rs {totalPrice}
    </p>
  </div>
<button
  onClick={clearCart}
  className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
>
  Clear Cart
</button>
  <button disabled={cart.length === 0} onClick={() => navigate("/checkout")} className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded font-semibold">
    Proceed to Checkout
  </button>
  

  

</div>

    </section>
  );
};

export default Cart;
