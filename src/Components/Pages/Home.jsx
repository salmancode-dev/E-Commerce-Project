import products from "../Data/Products";
import ProductCard from "../ProductCard/ProductCard";

const Home = () => {
  return (
    <section className="bg-gray-100 min-h-screen">

      {/* HERO */}
      <div className="bg-white py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Welcome to Our Store
        </h1>
        <p className="mt-4 text-gray-600">
          Best products at best prices
        </p>
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-8">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 16).map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>

    </section>
  );
};

export default Home;
