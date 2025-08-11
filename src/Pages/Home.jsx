import React from 'react';
import { Link } from 'react-router-dom';
import { categories, featuredProducts } from '../data';


const Home = () => {
  return (
    <div className="px-4 py-6 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 min-h-screen">
      {/* Hero Banner */}
      <section
        className="relative bg-cover bg-center h-[300px] rounded-xl overflow-hidden mb-10"
        style={{ backgroundImage: 'url(https://via.placeholder.com/1200x300?text=Shop+Now)' }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white text-center px-4">
          <h1 className="text-4xl font-bold mb-2">Welcome to AlinaMart 🛍️</h1>
          <p className="text-lg mb-4">Trendy fashion, smart gadgets, and more — all in one place.</p>
          <Link
            to="/products"
            className="bg-pink-500 hover:bg-pink-600 px-6 py-2 rounded-full text-white font-semibold shadow-lg transition"
          >
            Start Shopping
          </Link>
        </div>
      </section>

      {/* Category Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories?.map((cat)  => (
            <Link
              key={cat.name}
              to={cat.path}
              className="relative group rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-40 object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 flex items-center justify-center">
                <span className="text-white text-xl font-bold">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featuredProducts?.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-4"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{product.name}</h3>
              <p className="text-pink-600 font-bold">{product.price}</p>
             <Link
  to={`/products/${product.id}`}
  className="mt-3 inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full transition"
>
  View Details
</Link>
               
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;