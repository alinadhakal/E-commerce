// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-6 mt-10 border-t">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* About Section */}
        <div>
          <h3 className="font-semibold mb-2">About Us</h3>
          <p className="text-sm">
            MyShop is your go-to destination for quality products at great prices. We’re committed to fast delivery and customer satisfaction.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="text-sm space-y-1">
            <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
            <li><Link to="/products" className="hover:text-blue-500">Products</Link></li>
            <li><Link to="/cart" className="hover:text-blue-500">Cart</Link></li>
            <li><Link to="/checkout" className="hover:text-blue-500">Checkout</Link></li>
            <li><Link to="/signin" className="hover:text-blue-500">Sign In</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p className="text-sm">📍 Kamal Gaupalika-2, Jhapa, Nepal</p>
          <p className="text-sm">📞 +977-9829955288</p>
          <p className="text-sm">📧 alinadhakal664@gmail.com</p>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-6">
        &copy; {new Date().getFullYear()} MyShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;