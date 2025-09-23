import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Menu, X, Zap } from 'lucide-react';

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      {/* Mobile Header with Hamburger Icon */}
      <div className="lg:hidden flex items-center justify-between bg-blue-900 text-white p-4">
        <div className="flex items-center space-x-3">
          <Zap className="w-6 h-6 text-blue-400" />
          <h1 className="text-xl font-bold">CMS</h1>
        </div>
        <button
          className="hamburger-btn p-2 rounded-lg hover:bg-blue-800 transition-colors duration-300"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </button>
      </div>

      <Navbar />

      {/* Sidebar for Mobile */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content */}
      <main className="container mx-auto p-6">{children}</main>
    </div>
  );
};

export default MainLayout;