import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../utils/api";
import { Pencil, Trash2 } from "lucide-react";

const ContentList = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const filterType = searchParams.get("type"); 

  const [contents, setContents] = useState([]);

  const fetchContent = async () => {
    try {
      const res = await api.get("/content");
      let data = res.data;

      if (filterType) {
        data = data.filter(
          (item) => item.type?.toLowerCase() === filterType.toLowerCase()
        );
      }
      setContents(data);
    } catch (err) {
      console.error("Error fetching content:", err);
    }
  };

  useEffect(() => {
    fetchContent();
  }, [filterType]);

  // Edit र Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await api.delete(`/content/${id}`);
      setContents((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  const handleEdit = (id) => {
    window.location.href = `/content/edit/${id}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        {filterType
          ? `${filterType.charAt(0).toUpperCase() + filterType.slice(1)} Contents`
          : "All Contents"}
      </h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full text-left text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 font-semibold">Type</th>
              <th className="px-6 py-3 font-semibold">Fields</th>
              <th className="px-6 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contents.map((item) => (
              <tr
                key={item._id}
                className="border-b last:border-none hover:bg-gray-50"
              >
                <td className="px-6 py-4 capitalize">{item.type}</td>
                <td className="px-6 py-4">
                  <pre className="whitespace-pre-wrap text-sm">
                    {JSON.stringify(item.fields, null, 2)}
                  </pre>
                </td>
                <td className="px-6 py-4 flex space-x-4">
                  <button
                    onClick={() => handleEdit(item._id)}
                    className="flex items-center text-blue-600 hover:text-blue-800"
                  >
                    <Pencil className="w-4 h-4 mr-1" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="flex items-center text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> Delete
                  </button>
                </td>
              </tr>
            ))}

            {contents.length === 0 && (
              <tr>
                <td colSpan="3" className="px-6 py-6 text-center text-gray-500">
                  No content found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContentList;
