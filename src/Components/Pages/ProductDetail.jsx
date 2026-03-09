
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import products from "../Data/Products"; // ⚠️ path check karna
import { cartContext } from "../Context/ContextCart";
import Rating from "../ProductCard/Rating";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(cartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="p-10 text-center text-gray-500">
        Product not found
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-lg shadow">

        {/* Image */}
        <div className="flex items-center justify-center bg-gray-100 rounded">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

{/* new  */}
<div className="space-y-4">
  <p className="text-sm text-gray-500">{product.category}</p>

  <h1 className="text-3xl font-bold text-gray-800">
    {product.title}
  </h1>

  {/* Rating */}
  <div className="flex items-center gap-3">
    <Rating value={product.rating} />
    <span className="text-sm text-gray-500">
      ({product.reviews} reviews)
    </span>
  </div>

  <p className="text-2xl font-semibold text-gray-900">
    Rs {product.price}
  </p>

  {/* Description */}
  <p className="text-gray-600 leading-relaxed">
    {product.description}
  </p>

  {/* Stock */}
  <p
    className={`font-medium ${
      product.stock > 0 ? "text-green-600" : "text-red-500"
    }`}
  >
    {product.stock > 0
      ? `In stock (${product.stock} items left)`
      : "Out of stock"}
  </p>

  <button
    disabled={product.stock === 0}
    onClick={() => addToCart(product)}
    className={`px-6 py-3 rounded font-medium transition
      ${
        product.stock > 0
          ? "bg-yellow-400 hover:bg-yellow-500"
          : "bg-gray-300 cursor-not-allowed"
      }`}
  >
    Add to Cart
  </button>
</div>

{/* new  */}

      </div>
    </section>
  );
};

export default ProductDetail;
