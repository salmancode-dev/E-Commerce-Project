import { useContext } from "react"
import { cartContext } from "../Context/ContextCart"
import { Link } from "react-router-dom"

const ProductCard = ({ id, title, price, category, image }) => {
  const { addToCart } = useContext(cartContext)

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden">
      
      {/* IMAGE (clickable) */}
      <Link to={`/product/${id}`} className="block">
        <div className="h-48 bg-gray-100 flex items-center justify-center">
          <img
            src={image}
            alt={title}
            className="h-full object-cover p-4"
          />
        </div>
      </Link>

      <div className="p-4 space-y-2">
        <p className="text-sm text-gray-500">{category}</p>

        {/* TITLE (clickable) */}
        <Link to={`/product/${id}`}>
          <h3 className="font-semibold text-gray-800 line-clamp-2 hover:underline">
            {title}
          </h3>
        </Link>

        <p className="text-lg font-bold text-gray-900">Rs {price}</p>

        {/* ADD TO CART (not link) */}
        <button
          onClick={() => addToCart({ id, title, price, category, image })}
          className="w-full mt-3 bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded font-medium transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard














































// import React from 'react'
// import { useContext } from 'react'
// import { cartContext } from '../Context/ContextCart'
// import { Link } from 'react-router-dom'

// const ProductCard = ({ id, title, price, category, image }) => {
 
//   const {addToCart} = useContext(cartContext)

//   return (

//     <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden">
//       <div className="h-48 bg-gray-100 flex items-center justify-center">
//         <img src={image} alt={title} className="h-full object-cover p-4" />
//       </div>
//       <div className="p-4 space-y-2">
//         <p className="text-sm text-gray-500">{category}</p>
//         <h3 className="font-semibold text-gray-800 line-clamp-2">{title}</h3>
//         <p className="text-lg font-bold text-gray-900">Rs {price}</p>
        
//         <button onClick={() => addToCart({id, title, price, category, image})}
//          className="w-full mt-3 bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded font-medium transition">
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   )
// }

// export default ProductCard

