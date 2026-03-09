          
import React, { useContext, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import products from "../Data/Products";
import { cartContext } from "../Context/ContextCart";

const Shop = () => {
  const { search } = useContext(cartContext); // Search value from context
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter products based on category AND search
  const filteredProducts = products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <section className="bg-gray-100 min-h-screen px-4 py-8">

      {/* Categories */}
      <div className="flex flex-wrap gap-3 mb-8 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded text-sm font-medium transition ${
              category === cat
                ? "bg-yellow-400 text-black"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Shop;
