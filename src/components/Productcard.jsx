import React, { useContext } from 'react';
import { CartContext } from '../Store/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border p-4 rounded">
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p>Rs. {product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-blue-500 text-white px-4 py-1 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;