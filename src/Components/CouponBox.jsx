import { useState, useContext } from "react";
import { cartContext } from "../Context/ContextCart";

const CouponBox = ({ cartTotal }) => {
  const {
    applyCoupon,
    removeCoupon,
    appliedCoupon,
    couponError,
    discount,
  } = useContext(cartContext);

  const [code, setCode] = useState("");

  return (
    <div className="mt-6 border-t pt-4">

      <h4 className="font-semibold mb-2">Apply Coupon</h4>

      {/* INPUT */}
      {!appliedCoupon && (
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={() => applyCoupon(code, cartTotal)}
            className="bg-black text-white px-4 rounded"
          >
            Apply
          </button>
        </div>
      )}

      {/* ERROR */}
      {couponError && (
        <p className="text-red-500 text-sm mt-2">{couponError}</p>
      )}

      {/* APPLIED COUPON */}
      {appliedCoupon && (
        <div className="flex justify-between items-center bg-green-50 p-3 rounded mt-3">
          <div>
            <p className="text-sm font-semibold text-green-700">
              Coupon Applied: {appliedCoupon.code}
            </p>
            <p className="text-sm text-green-600">
              You saved Rs {discount}
            </p>
          </div>
          <button
            onClick={removeCoupon}
            className="text-red-500 text-sm font-semibold"
          >
            Remove
          </button>
        </div>
      )}

    </div>
  );
};

export default CouponBox;