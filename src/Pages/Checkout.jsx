// src/pages/Checkout.jsx
import React, { useState } from 'react';

const Checkout = () => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  // Dummy cart items (replace with actual cart state)
  const cartItems = [
    { id: 1, name: 'Product A', price: 500 },
    { id: 2, name: 'Product B', price: 300 },
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = (e) => {
    e.preventDefault();
    console.log('Order placed:', { name, address, phone, cartItems });
    alert('Order confirmed!');
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md mt-10 rounded">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Your Cart</h3>
        <ul className="divide-y">
          {cartItems.map(item => (
            <li key={item.id} className="py-2 flex justify-between">
              <span>{item.name}</span>
              <span>Rs. {item.price}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 font-bold text-right">Total: Rs. {total}</div>
      </div>

      <form onSubmit={handleOrder}>
        <input
          type="text"
          placeholder="Full Name"
          className="w-full mb-3 p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Address"
          className="w-full mb-3 p-2 border rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full mb-4 p-2 border rounded"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <button type="submit" className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
          Confirm Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;