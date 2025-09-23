import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, PenTool, Newspaper, BookOpen, Plus } from 'lucide-react';
import api from '../utils/api';

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await api.get('/content');
      const contents = res.data;
      const typeCounts = contents.reduce((acc, curr) => {
        acc[curr.type] = (acc[curr.type] || 0) + 1;
        return acc;
      }, {});
      setStats(typeCounts);
      setError(null);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch content statistics');
      setLoading(false);
    }
  };

  const getIconForType = (type) => {
    const icons = {
      article: <FileText className="w-8 h-8" />,
      blog: <PenTool className="w-8 h-8" />,
      news: <Newspaper className="w-8 h-8" />,
      tutorial: <BookOpen className="w-8 h-8" />,
      contact: <FileText className="w-8 h-8" />,
    };
    return icons[type] || <FileText className="w-8 h-8" />;
  };

  const getColorForType = (type, index) => {
    const colors = [
      'from-blue-500 to-blue-600',
      'from-purple-500 to-purple-600',
      'from-green-500 to-green-600',
      'from-orange-500 to-orange-600',
      'from-pink-500 to-pink-600',
      'from-indigo-500 to-indigo-600',
    ];
    return colors[index % colors.length];
  };

  const getTotalCount = () => {
    return Object.values(stats).reduce((total, count) => total + count, 0);
  };

  const LoadingSkeleton = () => (
    <div className="animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
              <div className="h-6 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-lg mr-4">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Dashboard
              </h1>
            </div>
          </div>

          {/* Quick Stats Summary */}
          {!loading && !error && (
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Content</h3>
                  <p className="text-3xl font-bold text-blue-600">{getTotalCount()}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-1">Error Loading Data</h3>
              <p className="text-red-600">{error}</p>
              <button
                onClick={fetchStats}
                className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingSkeleton />}

        {/* Content Statistics Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(stats).map(([type, count], index) => (
              <div
                key={type}
                onClick={() => navigate(`/content?type=${type}`)}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl border border-blue-100 p-6 transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-20 h-20 transform translate-x-6 -translate-y-6 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br ${getColorForType(type, index)} rounded-full`}></div>
                </div>

                {/* Card Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${getColorForType(type, index)} rounded-full flex items-center justify-center text-white shadow-lg`}>
                      {getIconForType(type)}
                    </div>
                    <div className="text-right">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-gray-700 capitalize group-hover:text-gray-900 transition-colors duration-200">
                      {type}
                    </h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-bold text-gray-900">{count}</span>
                      <span className="text-sm text-gray-500">items</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <svg className="w-4 h-4 mr-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      Active
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${getColorForType(type, index)} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </div>
            ))}

            <div
              onClick={() => navigate('/content/create')}
              className="group relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg hover:shadow-xl p-6 transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 transform translate-x-6 -translate-y-6 opacity-20">
                <div className="w-full h-full bg-white rounded-full"></div>
              </div>

              <div className="relative z-10 text-white">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <h3 className="text-lg font-semibold">Add Content</h3>
                  <p className="text-blue-100 text-sm">Create new content</p>
                  <div className="inline-flex items-center text-sm text-blue-100 group-hover:text-white transition-colors duration-200">
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Last updated: {new Date().toLocaleDateString()} • Refresh data automatically every 5 minutes
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;