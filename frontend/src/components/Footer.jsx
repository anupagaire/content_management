import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; 2025 MERN CMS. All rights reserved.</p>
        <div className="mt-4 md:mt-0 space-x-4">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/contact" className="hover:text-gray-300">Contact</Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;