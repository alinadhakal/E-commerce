import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="text-center p-6">
    <h2 className="text-3xl font-bold text-red-600 mb-4">404 - Page Not Found</h2>
    <p className="mb-4">Oops! The page you're looking for doesn't exist.</p>
    <Link to="/" className="text-blue-500 underline">Go back to Home</Link>
  </div>
);

export default NotFound;