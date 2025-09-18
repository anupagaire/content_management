import React, { useEffect, useState } from 'react';
   import { useNavigate, useParams } from 'react-router-dom';
   import { useForm } from 'react-hook-form';
   import api from '../utils/api';
   import { contentSchemas, contentTypes } from '../utils/contentSchemas';

   const EditContent = () => {
     const { id } = useParams();
     const [selectedType, setSelectedType] = useState('');
     const [error, setError] = useState(null);
     const { register, handleSubmit, formState: { errors }, reset } = useForm();
     const navigate = useNavigate();

     useEffect(() => {
       fetchContent();
     }, []);

     const fetchContent = async () => {
       try {
         const res = await api.get(`/content/${id}`);
         setSelectedType(res.data.type);
         reset(res.data.fields);
         setError(null);
       } catch (err) {
         console.error(err);
         setError('Failed to fetch content');
       }
     };

     const onSubmit = async (data) => {
       try {
         const fields = { ...data };
         delete fields.contentType;
         await api.put(`/content/${id}`, { type: selectedType, fields });
         navigate('/content');
       } catch (err) {
         console.error(err);
         setError(err.response?.data?.message || 'Error updating content');
       }
     };

     return (
       <div className="container mx-auto p-6">
         <h1 className="text-3xl font-bold mb-6">Edit Content</h1>
         {error && <p className="text-red-500 mb-4">{error}</p>}
         <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
           <div>
             <label className="block text-sm font-medium text-gray-700">Content Type</label>
             <select
               value={selectedType}
               onChange={(e) => setSelectedType(e.target.value)}
               className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
               required
             >
               <option value="">Select a type</option>
               {contentTypes.map(type => (
                 <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
               ))}
             </select>
           </div>

           {selectedType && contentSchemas[selectedType] && (
             <div className="space-y-4">
               {contentSchemas[selectedType].map(field => (
                 <div key={field.name}>
                   <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                   {field.type === 'textarea' ? (
                     <textarea
                       {...register(field.name, { required: field.required })}
                       className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                       rows="4"
                       placeholder={field.label}
                     />
                   ) : field.type === 'select' ? (
                     <select
                       {...register(field.name, { required: field.required })}
                       className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                     >
                       <option value="">Select {field.label}</option>
                       {field.options.map(option => (
                         <option key={option} value={option}>{option}</option>
                       ))}
                     </select>
                   ) : (
                     <input
                       type={field.type}
                       {...register(field.name, { required: field.required })}
                       className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                       placeholder={field.label}
                     />
                   )}
                   {errors[field.name] && (
                     <p className="text-red-500 text-sm mt-1">{field.label} is required</p>
                   )}
                 </div>
               ))}
             </div>
           )}

           <div>
             <button
               type="submit"
               disabled={!selectedType}
               className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
             >
               Update
             </button>
           </div>
         </form>
       </div>
     );
   };

   export default EditContent;