import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">MERN CMS</h1>
        <div className="flex space-x-4">
          <Link to="/" className="hover:bg-gray-700 px-3 py-2 rounded">Home</Link>
          <Link to="/dashboard" className="hover:bg-gray-700 px-3 py-2 rounded">Dashboard</Link>
          <Link to="/content" className="hover:bg-gray-700 px-3 py-2 rounded">Content</Link>
          <Link to="/content/create" className="hover:bg-gray-700 px-3 py-2 rounded">Create Content</Link>
          <Link to="/contact" className="hover:bg-gray-700 px-3 py-2 rounded">Contact</Link>
          <button
            onClick={handleLogout}
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;