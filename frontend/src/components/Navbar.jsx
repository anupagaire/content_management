import React from 'react';
import { Home, Layout, FileText, Plus, LogOut, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const navItems = [
    { to: '/', label: 'Dashboard', icon: Home },
    { to: '/content', label: 'Content', icon: FileText },
    { to: '/content/create', label: 'Create', icon: Plus },
  ];

  return (
    <nav className="bg-blue-800 text-white   hidden lg:block">
      <div className="container mx-auto px-3 py-2 sm:py-3 md:py-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <Zap className="w-8 h-8 text-blue-400 " />
            </div>
            <h1 className="text-3xl font-bold text-white">
              CMS
            </h1>
          </div>

          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  className="group relative flex items-center space-x-2 px-4 py-2 rounded-xl hover:bg-blue-800 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                >
                  <IconComponent className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors duration-300" />
                  <span className="text-lg font-medium text-blue-100 group-hover:text-white transition-colors duration-300">
                    {item.label}
                  </span>
                </a>
              );
            })}
            <button
              onClick={handleLogout}
              className="group relative flex items-center space-x-2 px-4 py-2 ml-4 rounded-xl bg-red-600 hover:bg-red-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 border border-red-400/30"
            >
              <LogOut className="w-4 h-4 text-white transition-transform duration-300 " />
              <span className="text-sm font-medium text-white">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;