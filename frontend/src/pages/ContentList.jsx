import React, { useEffect, useState } from 'react';
   import { Link } from 'react-router-dom';
   import api from '../utils/api';
   import { contentSchemas } from '../utils/contentSchemas';

   const ContentList = () => {
     const [contents, setContents] = useState([]);
     const [typeFilter, setTypeFilter] = useState('');
     const [error, setError] = useState(null);

     useEffect(() => {
       fetchContents();
     }, [typeFilter]);

     const fetchContents = async () => {
       try {
         const res = await api.get(`/content${typeFilter ? `?type=${typeFilter}` : ''}`);
         setContents(res.data);
         setError(null);
       } catch (err) {
         console.error(err);
         setError('Failed to fetch content');
       }
     };

     const deleteContent = async (id) => {
       if (window.confirm('Are you sure?')) {
         try {
           await api.delete(`/content/${id}`);
           fetchContents();
         } catch (err) {
           console.error(err);
           setError(err.response?.data?.message || 'Error deleting content');
         }
       }
     };

     const renderFields = (fields, type) => {
       const schema = contentSchemas[type] || [];
       return schema.map(field => {
         let value = fields[field.name] || 'N/A';
         if (field.type === 'file' && value?.name) {
           value = value.name;
         } else if (field.type === 'checkbox') {
           value = value ? 'Yes' : 'No';
         }
         return (
           <span key={field.name} className="block">
             <strong>{field.label}:</strong> {value}
           </span>
         );
       });
     };

     return (
       <div className="container mx-auto p-6">
         <h1 className="text-3xl font-bold mb-6">Content List</h1>
         {error && <p className="text-red-500 mb-4">{error}</p>}
         <div className="mb-4">
           <Link to="/content/create" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Create New Content</Link>
         </div>
         <div className="mb-4">
           <label className="block text-sm font-medium text-gray-700">Filter by Type</label>
           <input
             value={typeFilter}
             onChange={(e) => setTypeFilter(e.target.value)}
             className="mt-1 block w-full sm:w-1/3 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
             placeholder="e.g., blog, contact"
           />
         </div>
         <div className="bg-white shadow-md rounded-lg overflow-hidden">
           <table className="min-w-full divide-y divide-gray-200">
             <thead className="bg-gray-50">
               <tr>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fields</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
               </tr>
             </thead>
             <tbody className="bg-white divide-y divide-gray-200">
               {contents.map(content => (
                 <tr key={content._id}>
                   <td className="px-6 py-4 whitespace-nowrap">{content.type}</td>
                   <td className="px-6 py-4">{renderFields(content.fields, content.type)}</td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <Link to={`/content/edit/${content._id}`} className="text-blue-500 hover:text-blue-700 mr-4">Edit</Link>
                     <button onClick={() => deleteContent(content._id)} className="text-red-500 hover:text-red-700">Delete</button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
       </div>
     );
   };

   export default ContentList;