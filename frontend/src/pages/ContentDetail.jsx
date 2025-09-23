// src/pages/ContentDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AlertCircle, FileText } from 'lucide-react';
import api from '../utils/api';

const ContentDetail = () => {
  const { id } = useParams();
  const [content, setContent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await api.get(`/content/${id}`);
        setContent(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch content');
      }
    };
    fetchContent();
  }, [id]);

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3">
        <AlertCircle className="w-5 h-5 text-red-500" />
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  if (!content) return <p className="p-6 text-gray-500">Loading…</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 max-w-3xl mx-auto">
        <div className="flex items-center mb-4">
          <FileText className="w-6 h-6 text-blue-500 mr-2" />
          <h1 className="text-2xl font-bold">{content.type} Detail</h1>
        </div>

        {/* Render all fields */}
        <pre className="text-gray-700 whitespace-pre-wrap">
          {JSON.stringify(content.fields, null, 2)}
        </pre>

        <Link
          to="/dashboard"
          className="mt-6 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default ContentDetail;
