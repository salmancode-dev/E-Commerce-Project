// import { useContext, useEffect } from "react";
// import { cartContext } from "../Context/ContextCart";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Checkout = () => {

//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     city: "",
//     postal: "",
//     address: ""
//   });

//   const isFromValid =
//    form.name &&
//    form.phone &&
//    form.city &&
//    form.postal &&
//    form.address;

//   const { cart, clearCart, placeOrder } = useContext(cartContext);

//   const [success, setSuccess] = useState(false);

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.qty,
//     0
//   );

//   const handlePlaceOrder = () => {
//   if (!isFromValid || cart.length === 0) return;

//   placeOrder({
//     total,
//     shipping: form
//   });

//   // setSuccess(true);   // success message
//   clearCart();  // cart empty
//   navigate("/success");      
// };

// return(
//     <section className="min-h-screen bg-gray-100 p-6">

// {success && (
//   <div className="mb-6 p-4 bg-green-100 text-green-700 rounded">
//     ✅ Order placed successfully!
//   </div>
// )}


//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">


//         {/* LEFT — SHIPPING FORM */}
//         <div className="lg:col-span-2 bg-white p-6 rounded shadow">
//           <h2 className="text-2xl font-bold mb-4">Shipping Details</h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="border p-2 rounded" />
//             <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="border p-2 rounded" />
//             <input placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="border p-2 rounded" />
//             <input placeholder="Postal Code" value={form.postal} onChange={e => setForm({...form, postal: e.target.value})} className="border p-2 rounded" />
//             <textarea
//               placeholder="Address"
//               value={form.address} onChange={e => setForm({...form, address: e.target.value})}
//               className="border p-2 rounded md:col-span-2"
//             />
//           </div>
//         </div>

//         {/* RIGHT — ORDER SUMMARY */}
//         <div className="bg-white p-6 rounded shadow h-fit">
//           <h3 className="text-xl font-bold mb-4">Order Summary</h3>

//           {cart.map(item => (
//             <div key={item.id} className="flex justify-between text-sm mb-2">
//               <span>{item.title} × {item.qty}</span>
//               <span>Rs {item.price * item.qty}</span>
//             </div>
//           ))}

//           <hr className="my-4" />

//           <p className="font-bold text-lg">
//             Total: Rs {total}
//           </p>

//           <button
//   onClick={handlePlaceOrder}
//   disabled={!isFromValid}
//   className={`w-full mt-4 py-2 rounded font-semibold ${isFromValid ? "bg-yellow-400 hover:bg-yellow-500" : "bg-gray-300 cursor-not-allowed"}`}
// >
//   Place Order
// </button>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default Checkout;
import { useContext, useState } from "react";
import { cartContext } from "../Context/ContextCart";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const {
    cart,
    placeOrder,
    discount,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
  } = useContext(cartContext);

  const navigate = useNavigate();

  /* =======================
     SHIPPING FORM STATE
  ======================= */
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    postal: "",
    address: "",
  });

  const [couponCode, setCouponCode] = useState("");

  /* =======================
     CART TOTAL
  ======================= */
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const finalTotal = Math.max(cartTotal - discount, 0);

  /* =======================
     HANDLERS
  ======================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.city ||
      !form.postal ||
      !form.address
    ) {
      alert("Please fill all fields");
      return;
    }

    placeOrder({
      ...form,
      total: finalTotal,
    });

    navigate("/orders");
  };

  /* =======================
     UI
  ======================= */
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">

        <h2 className="text-2xl font-bold mb-6">Checkout</h2>

        {/* SHIPPING FORM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            name="postal"
            placeholder="Postal Code"
            value={form.postal}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <textarea
            name="address"
            placeholder="Full Address"
            value={form.address}
            onChange={handleChange}
            className="border p-2 rounded col-span-1 md:col-span-2"
          />
        </div>

        {/* COUPON SECTION */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Have a Coupon?</h3>

          {!appliedCoupon ? (
            <div className="flex gap-2">
              <input
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="border p-2 rounded w-full"
              />
              <button
                onClick={() => applyCoupon(couponCode, cartTotal)}
                className="bg-black text-white px-4 rounded"
              >
                Apply
              </button>
            </div>
          ) : (
            <div className="flex justify-between items-center bg-green-100 p-3 rounded">
              <span className="text-green-700 font-semibold">
                Coupon Applied: {appliedCoupon.code}
              </span>
              <button
                onClick={removeCoupon}
                className="text-red-600 font-semibold"
              >
                Remove
              </button>
            </div>
          )}

          {couponError && (
            <p className="text-red-500 text-sm mt-1">{couponError}</p>
          )}
        </div>

        {/* ORDER SUMMARY */}
        <div className="border-t pt-4">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>Rs {cartTotal}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600 mb-2">
              <span>Discount</span>
              <span>- Rs {discount}</span>
            </div>
          )}

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>Rs {finalTotal}</span>
          </div>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded font-semibold transition"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;

