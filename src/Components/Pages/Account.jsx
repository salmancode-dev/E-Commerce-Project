import { useState } from "react";

const Account = () => {
  const [isLogin, setIsLogin] = useState(true);
  
  return(
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-lg shadow p-8">
        {/* Title  */}
        <h2 className="text-2xl font-bold text-center mb-6">
{isLogin ? "Sign In" : "Create Account"}
        </h2>


        {/* Form  */}
        <form className="space-y-4">
          {!isLogin && (
            <input type="text"
            placeholder="Full Name"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring"
            />
          )}

          <input type="email"
          placeholder="Email"
          className="w-full border px-4 py-2 rounded focus:outline-none focus:ring"
          />

          <input type="password"
          placeholder="Password"
          className="ww-full border px-4 py-2 rounded focus:outline-none focus:ring"
          />

          <button type="button" className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded transition">
            {isLogin? "Sign In" : "Register"}
          </button>
        </form>

        {/* Toggle  */}
        <p className="text-sm text-center text-gray-600 mt-6">
          {isLogin? "Don't have an account?" : "Already have an account?"}
          <button className="ml-1 text-yellow-500 font-medium hover:underline" onClick={() => setIsLogin(!isLogin)}>
{isLogin? "Register" : "Sign In"}
          </button>
        </p>
      </div>
    </section>
  )
}
export default Account