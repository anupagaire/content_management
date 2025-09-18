import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-gray-800 text-white p-6 fixed h-full">
      <h2 className="text-2xl font-bold mb-6">MERN CMS</h2>
      <nav className="space-y-4">
        <Link to="/" className="block hover:bg-gray-700 p-2 rounded">Home</Link>
        <Link to="/dashboard" className="block hover:bg-gray-700 p-2 rounded">Dashboard</Link>
        <Link to="/content" className="block hover:bg-gray-700 p-2 rounded">Content</Link>
        <Link to="/content/create" className="block hover:bg-gray-700 p-2 rounded">Create Content</Link>
        <Link to="/contact" className="block hover:bg-gray-700 p-2 rounded">Contact</Link>
        <button
          onClick={handleLogout}
          className="block w-full text-left hover:bg-gray-700 p-2 rounded"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;