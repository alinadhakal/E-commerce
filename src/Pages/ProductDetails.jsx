import React from 'react';
import { useParams } from 'react-router-dom';
import { featuredProducts } from '../data'; 

import { useCart } from '../Store/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const product = featuredProducts.find(p => p.id === parseInt(id));

  console.log("URL ID:", id);
  console.log("Fetched Product:", product);

  if (!product) {
    return (
      <p className="text-center text-red-500 mt-10">
        Product not found.
      </p>
    );
  }

  return (
  <div className="max-w-3xl mx-auto p-6">
  <div className="flex flex-col md:flex-row gap-6">
    <img
      src={product.image}
      alt={product.name}
      className="h-60 w-full md:w-1/2 object-contain border rounded"
    />
    <div className="md:w-1/2">
      <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-700 mb-4">This is a placeholder description for {product.name}.</p>
      <p className="text-blue-600 font-bold text-xl mb-2">Rs. {product.price}</p>
      <p className="text-sm text-gray-500">Category: {product.category}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  </div>
</div>
   
  );
};

export default ProductDetails;