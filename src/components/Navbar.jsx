// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="text-xl font-bold text-blue-600">
        <Link to="/">🛍️ MyShop</Link>
      </div>
      <ul className="flex space-x-6 text-gray-700 font-medium">
        <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
        <li><Link to="/products" className="hover:text-blue-500">Products</Link></li>
        <li><Link to="/cart" className="hover:text-blue-500">Cart</Link></li>
        <li><Link to="/checkout" className="hover:text-blue-500">Checkout</Link></li>
        <li><Link to="/signin" className="hover:text-blue-500">Sign In</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;