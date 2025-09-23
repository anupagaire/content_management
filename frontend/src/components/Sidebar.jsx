import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Layout, FileText, Plus, LogOut, Zap, X } from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.pathname);

  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location.pathname]);

  const handleNavigation = (path) => {
    setActiveLink(path);
    navigate(path);
    setIsOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.sidebar') && !event.target.closest('.hamburger-btn')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isOpen, setIsOpen]);

  const navigationItems = [
    { path: '/', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { path: '/dashboard', label: 'Dashboard', icon: <Layout className="w-5 h-5" /> },
    { path: '/content', label: 'Content', icon: <FileText className="w-5 h-5" /> },
    { path: '/content/create', label: 'Create Content', icon: <Plus className="w-5 h-5" /> },
  ];

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300" />
      <aside
        className={`sidebar fixed top-0 left-0 h-full bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white shadow-2xl z-50 w-80 transform transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-blue-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-300 rounded-lg flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-blue-900" />
              </div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  CMS
                </h2>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              <X className="w-5 h-5 text-blue-300 hover:text-white" />
            </button>
          </div>
        </div>
        <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
              Navigation
            </h3>
            {navigationItems.map((item, index) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  activeLink === item.path
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                    : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                }`}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: isOpen ? 'slideInLeft 0.3s ease-out forwards' : '',
                }}
              >
                <div
                  className={`transition-all duration-200 ${
                    activeLink === item.path ? 'text-white' : 'text-blue-300 group-hover:text-white'
                  }`}
                >
                  {item.icon}
                </div>
                <span className="font-medium flex-1 text-left">{item.label}</span>
                {activeLink === item.path && (
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </div>
        </nav>
        <div className="p-6 border-t border-blue-700">
          <div className="mb-4 p-4 bg-blue-800 bg-opacity-50 rounded-xl">
            
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-blue-200 hover:bg-red-600 hover:text-white rounded-xl transition-all duration-200 group"
          >
            <LogOut className="w-5 h-5 group-hover:text-white transition-colors duration-200" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
        <div className="h-1 bg-gradient-to-r from-blue-400 via-blue-300 to-blue-400"></div>
      </aside>
      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;