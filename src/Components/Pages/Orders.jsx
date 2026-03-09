
import { useContext } from "react";
import { cartContext } from "../Context/ContextCart";
import { Link } from "react-router-dom";

const Orders = () => {
  const { orders } = useContext(cartContext);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No orders yet.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>

      {orders.map(order => (
        <Link key={order.id} to={`/orders/${order.id}`}>
          <div className="bg-white p-4 mb-6 rounded shadow hover:shadow-md cursor-pointer transition">

            <p className="text-sm text-gray-500 mb-2">
              Order #{order.id} • {order.date}
              <span
  className={`text-xs px-2 py-1 rounded font-semibold
    ${order.status === "processing" && "bg-yellow-100 text-yellow-700"}
    ${order.status === "pending" && "bg-orange-100 text-orange-700"}
    ${order.status === "delivered" && "bg-green-100 text-green-700"}
  `}
>
  {order.status}
</span>

            </p>

            {order.items.map(item => (
              <div key={item.id} className="flex justify-between text-sm mb-1">
                <span>{item.title} x {item.qty}</span>
                <span>Rs {item.price * item.qty}</span>
              </div>
            ))}

            <p className="font-bold mt-3">
              Total: Rs {order.total}
            </p>

          </div>
        </Link>
      ))}
    </div>
  );
};

export default Orders;
