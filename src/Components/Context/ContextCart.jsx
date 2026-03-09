
// import { createContext, useEffect, useState } from "react";

// export const cartContext = createContext(null);

// const CartProvider = ({ children }) => {


//   const [orders, setOrders] = useState(()=>{
//     const saved = localStorage.getItem("orders");
//     return saved ? JSON.parse(saved) : [];
//   });
  
// useEffect(()=>{
//   localStorage.setItem("orders", JSON.stringify(orders));
// }, [orders]);

// const placeOrder = (orderData) =>{
//   setOrders(prev => [
//     ...prev,
//     {
//       id: Date.now(),
//       date: new Date().toLocaleString(),
//       items: cart,
//       total: orderData.total,
//       shipping: orderData,
//       status: "processing"
//     }
//   ]);
// };

// // ✅ CANCEL ORDER
// const cancelOrder = (orderId) => {
//   setOrders(prev =>
//     prev.map(order =>
//       order.id === orderId && order.status !== "delivered"
//         ? { ...order, status: "cancelled" }
//         : order
//     )
//   );
// };

//   // Clear Cart 
//   const clearCart = () => {
//     setCart([]);
//   };

//   // ✅ cart state
//   const [cart, setCart] = useState(() => {
//     const saved = localStorage.getItem("cart");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // ✅ save to localStorage
//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//  // ✅ search state
//   const [search, setSearch] = useState("");


//   // ✅ ADD TO CART (FIXED)
//   const addToCart = (product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id);

//       if (existing) {
//         return prev.map(item =>
//           item.id === product.id
//             ? { ...item, qty: item.qty + 1 }
//             : item
//         );
//       }

//       return [...prev, { ...product, qty: 1 }];
//     });
//   };

//   // ✅ INCREASE
//   const increaseQty = (id) => {
//     setCart(prev =>
//       prev.map(item =>
//         item.id === id
//           ? { ...item, qty: item.qty + 1 }
//           : item
//       )
//     );
//   };

//   // ✅ DECREASE
//   const decreaseQty = (id) => {
//     setCart(prev =>
//       prev
//         .map(item =>
//           item.id === id
//             ? { ...item, qty: item.qty - 1 }
//             : item
//         )
//         .filter(item => item.qty > 0)
//     );
//   };

//   // ✅ REMOVE
//   const removeFromCart = (id) => {
//     setCart(prev => prev.filter(item => item.id !== id));
//   };

//   return (
//     <cartContext.Provider
//       value={{
//         cart,
//         addToCart,        // ⭐ VERY IMPORTANT
//         increaseQty,
//         decreaseQty,
//         removeFromCart,
//         search,
//         setSearch,
//         clearCart,
//         orders,
//         placeOrder,
//         cancelOrder
//       }}
//     >
//       {children}
//     </cartContext.Provider>
//   );
// };

// export default CartProvider;





import { createContext, useEffect, useState } from "react";

export const cartContext = createContext(null);

const CartProvider = ({ children }) => {

  /* =======================
     CART STATE
  ======================= */
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* =======================
     ORDERS STATE
  ======================= */
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  /* =======================
     COUPON STATES ✅
  ======================= */
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");

  /* ===== Fake Coupons DB ===== */
  const coupons = [
    { code: "SAVE10", type: "percent", value: 10 },
    { code: "SAVE20", type: "percent", value: 20 },
    { code: "FLAT500", type: "flat", value: 500 },
  ];

  /* =======================
     COUPON FUNCTIONS ✅
  ======================= */
  const applyCoupon = (code, cartTotal) => {
    setCouponError("");

    const coupon = coupons.find(
      c => c.code.toLowerCase() === code.toLowerCase()
    );

    if (!coupon) {
      setCouponError("Invalid coupon code");
      return;
    }

    if (appliedCoupon) {
      setCouponError("Coupon already applied");
      return;
    }

    let discountAmount = 0;

    if (coupon.type === "percent") {
      discountAmount = Math.floor((cartTotal * coupon.value) / 100);
    } else {
      discountAmount = coupon.value;
    }

    setAppliedCoupon(coupon);
    setDiscount(discountAmount);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setDiscount(0);
    setCouponError("");
  };

  /* =======================
     CART FUNCTIONS
  ======================= */
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter(item => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    removeCoupon(); // ✅ cart clear ho to coupon bhi remove
  };

  /* =======================
     ORDER FUNCTIONS
  ======================= */
  const placeOrder = (orderData) => {
    setOrders(prev => [
      ...prev,
      {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: cart,
        total: orderData.total,
        shipping: orderData,
        status: "processing",
      },
    ]);

    clearCart();
  };

  const cancelOrder = (orderId) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId && order.status !== "delivered"
          ? { ...order, status: "cancelled" }
          : order
      )
    );
  };

  /* =======================
     SEARCH
  ======================= */
  const [search, setSearch] = useState("");

  return (
    <cartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,

        orders,
        placeOrder,
        cancelOrder,

        // ✅ COUPON EXPORT
        appliedCoupon,
        discount,
        couponError,
        applyCoupon,
        removeCoupon,

        search,
        setSearch,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};

export default CartProvider;
