import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Success = () => {

   useEffect(() => {
  setTimeout(() => {
    navigate("/");
  }, 3000);
}, []);

    return(
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
         <h1 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Order Placed Successfully!
         </h1>
         <p className="text-gray-600">
            Thank you for shopping with us.
            </p>
            <Link to="/" className="bg-yellow-400 px-6 py-2 rounded font-semibold hover:bg-yellow-500 mt-4">
            Go To Home
            </Link>
        </div>
    )
}
export default Success;