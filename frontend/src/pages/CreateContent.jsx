import React, { useState } from 'react';
   import { useNavigate } from 'react-router-dom';
   import { useForm } from 'react-hook-form';
   import api from '../utils/api';
   import { contentSchemas, contentTypes } from '../utils/contentSchemas';

   const CreateContent = () => {
     const [selectedType, setSelectedType] = useState('');
     const [error, setError] = useState(null);
     const { register, handleSubmit, formState: { errors } } = useForm();
     const navigate = useNavigate();

     const onSubmit = async (data) => {
       try {
         const fields = { ...data };
         delete fields.contentType;
         for (const key in fields) {
           if (fields[key] instanceof FileList && fields[key].length > 0) {
             const file = fields[key][0];
             const base64 = await toBase64(file);
             fields[key] = { name: file.name, data: base64 };
           }
         }
         await api.post('/content', { type: selectedType, fields });
         navigate('/content');
       } catch (err) {
         console.error(err);
         setError(err.response?.data?.message || 'Error creating content');
       }
     };

     const toBase64 = (file) => new Promise((resolve, reject) => {
       const reader = new FileReader();
       reader.readAsDataURL(file);
       reader.onload = () => resolve(reader.result);
       reader.onerror = error => reject(error);
     });

     return (
       <div className="container mx-auto p-6">
         <h1 className="text-3xl font-bold mb-6">Create Content</h1>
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
                   {field.type === 'textarea' || field.type === 'richtext' ? (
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
                   ) : field.type === 'checkbox' ? (
                     <input
                       type="checkbox"
                       {...register(field.name)}
                       className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                     />
                   ) : field.type === 'radio' ? (
                     <div className="mt-1 space-y-2">
                       {field.options.map(option => (
                         <label key={option} className="flex items-center">
                           <input
                             type="radio"
                             value={option}
                             {...register(field.name, { required: field.required })}
                             className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                           />
                           <span className="ml-2">{option}</span>
                         </label>
                       ))}
                     </div>
                   ) : field.type === 'file' ? (
                     <input
                       type="file"
                       {...register(field.name, { required: field.required })}
                       className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                     />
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
               Create
             </button>
           </div>
         </form>
       </div>
     );
   };

   export default CreateContent;