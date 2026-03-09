
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { cartContext } from "../Context/ContextCart";
import Invoice from "../Invoice";
import { useNavigate } from "react-router-dom";

const OrderDetail = () => {
  const { id } = useParams();
  const { orders, cancelOrder } = useContext(cartContext);
  const navigate = useNavigate()

  const order = orders.find(o => o.id === Number(id));

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Order Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* PRINT AREA START */}
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow print-area">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Invoice</h2>
            <p className="text-sm text-gray-500">Order #{order.id}</p>
            <p className="text-sm text-gray-500">{order.date}</p>
          </div>

          {/* <span className="px-3 py-1 rounded text-sm font-semibold bg-yellow-100 text-yellow-700">
            {order.status}
          </span> */}
           <span className={`px-3 py-1 rounded text-sm font-semibold ${
            order.status === "pending" ? "bg-yellow-100 text-yellow-700" :
            order.status === "processing" ? "bg-blue-100 text-blue-700" :
            order.status === "delivered" ? "bg-green-100 text-green-700" :
            "bg-red-100 text-red-700"
          }`}>
            {order.status}
          </span>
        </div>

        {/* SHIPPING */}
        <div className="mb-6">
          <h3 className="font-semibold mb-1">Shipping Details</h3>
          <p className="text-sm text-gray-700">
            {order.shipping.name}<br />
            {order.shipping.phone}<br />
            {order.shipping.city} - {order.shipping.postal}<br />
            {order.shipping.address}
          </p>
        </div>

        {/* ITEMS */}
        <div>
          <h3 className="font-semibold mb-2">Items</h3>

          {order.items.map(item => (
            <div
              key={item.id}
              className="flex justify-between text-sm border-b py-2"
            >
              <span>{item.title} × {item.qty}</span>
              <span>Rs {item.price * item.qty}</span>
            </div>
          ))}

          <div className="flex justify-between font-bold text-lg mt-4">
            <span>Total</span>
            <span>Rs {order.total}</span>
          </div>
        </div>

        {/* BUTTONS (NOT PRINTED) */}
        <div className="mt-6 flex gap-3 print:hidden">
  <Invoice order={order} />

  <button
    onClick={() => {
      window.print();
      // Print complete hone ke baad home redirect
      setTimeout(() => {
        navigate("/"); // Redirect to Home
      }, 500); // 0.5 sec delay to ensure print dialog opens
    }}
    className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded"
  >
    🖨 Print Invoice
  </button>
</div>


        {/* CANCEL ORDER */}
        {order.status !== "delivered" && order.status !== "cancelled" && (
          <button
            onClick={() => cancelOrder(order.id)}
            className="mt-4 w-40 bg-red-500 hover:bg-red-600 text-white py-2 rounded font-semibold transition print:hidden"
          >
            Cancel Order
          </button>
        )}

      </div>
      {/* PRINT AREA END */}
    </div>
  );
};

export default OrderDetail;




// import { useParams, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { cartContext } from "../Context/ContextCart";
// import Invoice from "../Invoice";

// const OrderDetail = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { orders, cancelOrder } = useContext(cartContext);

//   const order = orders.find(o => o.id === Number(id));

//   if (!order) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-500">
//         Order Not Found
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">

//         {/* HEADER */}
//         <div className="flex justify-between items-center mb-6">
//           <div>
//             <h2 className="text-2xl font-bold">Invoice</h2>
//             <p className="text-sm text-gray-500">Order #{order.id}</p>
//             <p className="text-sm text-gray-500">{order.date}</p>
//           </div>

//           <span className={`px-3 py-1 rounded text-sm font-semibold ${
//             order.status === "pending" ? "bg-yellow-100 text-yellow-700" :
//             order.status === "processing" ? "bg-blue-100 text-blue-700" :
//             order.status === "delivered" ? "bg-green-100 text-green-700" :
//             "bg-red-100 text-red-700"
//           }`}>
//             {order.status}
//           </span>
//         </div>

//         {/* SHIPPING */}
//         <div className="mb-6">
//           <h3 className="font-semibold mb-1">Shipping Details</h3>
//           <p className="text-sm text-gray-700">
//             {order.shipping.name}<br />
//             {order.shipping.phone}<br />
//             {order.shipping.city} - {order.shipping.postal}<br />
//             {order.shipping.address}
//           </p>
//         </div>

//         {/* ITEMS */}
//         <div>
//           <h3 className="font-semibold mb-2">Items</h3>
//           {order.items.map(item => (
//             <div
//               key={item.id}
//               className="flex justify-between text-sm border-b py-2"
//             >
//               <span>{item.title} × {item.qty}</span>
//               <span>Rs {item.price * item.qty}</span>
//             </div>
//           ))}

//           <div className="flex justify-between font-bold text-lg mt-4">
//             <span>Total</span>
//             <span>Rs {order.total}</span>
//           </div>
//         </div>

//         {/* ACTION BUTTONS */}
//         <div className="mt-6 flex gap-3 print:hidden">

//           {/* Cancel Order */}
//           {order.status !== "delivered" && order.status !== "cancelled" && (
//             <button
//               onClick={() => cancelOrder(order.id)}
//               className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold transition"
//             >
//               Cancel Order
//             </button>
//           )}

//           {/* Print Invoice + redirect home */}
//           <button
//             onClick={() => {
//               window.print();
//               setTimeout(() => {
//                 navigate("/"); // redirect home after print
//               }, 500);
//             }}
//             className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded"
//           >
//             🖨 Print Invoice
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// };

// export default OrderDetail;
