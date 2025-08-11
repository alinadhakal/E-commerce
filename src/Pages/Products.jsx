import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { featuredProducts } from '../data';
import { useCart } from '../Store/CartContext';

const Products = () => {
  const location = useLocation();
  const { addToCart } = useCart();
  const params = new URLSearchParams(location.search);
  const category = params.get('category')?.toLowerCase();

  const filteredProducts = category
    ? featuredProducts.filter(p => p.category.toLowerCase() === category)
    : featuredProducts;

  const categoryTitle = category
    ? category === 'men'
      ? "Men's Clothing"
      : category === 'women'
      ? "Women's Clothing"
      : category === 'electronics'
      ? "Electronics"
      : "Products"
    : "All Products";

  return (
    <div className="px-4 py-6 min-h-screen bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
        {categoryTitle}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow hover:shadow-xl transition hover:scale-[1.02] hover:bg-blue-50 dark:hover:bg-gray-800"
          >
            <Link to={`/products/${product.id}`} className="block">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                {product.name}
              </h3>
              <p className="text-pink-600 font-bold">Rs. {product.price}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
              <p className="mt-2 text-sm text-blue-500 hover:underline">View Details</p>
            </Link>

            {/* 🛒 Add to Cart Button */}
            <button
              onClick={() => addToCart(product)}
              className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;