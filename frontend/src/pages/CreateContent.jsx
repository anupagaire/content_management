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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-lg mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
            Create Content
          </h1>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6">
            <h2 className="text-xl font-semibold text-white">Content Details</h2>
            <p className="text-blue-100 mt-1">Fill in the information below to create your content</p>
          </div>

          <div className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Content Type Selection */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Content Type
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-4 py-3 pl-4 pr-10 text-gray-700 bg-white border-2 border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 appearance-none"
                    required
                  >
                    <option value="">Choose your content type...</option>
                    {contentTypes.map(type => (
                      <option key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Dynamic Fields */}
              {selectedType && contentSchemas[selectedType] && (
                <div className="space-y-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent"></div>
                    <span className="px-4 text-sm font-medium text-gray-500 bg-white">Form Fields</span>
                    <div className="flex-1 h-px bg-gradient-to-l from-blue-200 to-transparent"></div>
                  </div>
                  
                  <div className="grid gap-6">
                    {contentSchemas[selectedType].map(field => (
                      <div key={field.name} className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                          {field.label}
                          {field.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        
                        {field.type === 'textarea' || field.type === 'richtext' ? (
                          <textarea
                            {...register(field.name, { required: field.required })}
                            className="w-full px-4 py-3 text-gray-700 bg-white border-2 border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 resize-y min-h-[120px]"
                            placeholder={`Enter ${field.label.toLowerCase()}...`}
                          />
                        ) : field.type === 'select' ? (
                          <div className="relative">
                            <select
                              {...register(field.name, { required: field.required })}
                              className="w-full px-4 py-3 text-gray-700 bg-white border-2 border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 appearance-none"
                            >
                              <option value="">Select {field.label.toLowerCase()}...</option>
                              {field.options.map(option => (
                                <option key={option} value={option}>{option}</option>
                              ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </div>
                          </div>
                        ) : field.type === 'checkbox' ? (
                          <label className="flex items-center space-x-3 cursor-pointer">
                            <div className="relative">
                              <input
                                type="checkbox"
                                {...register(field.name)}
                                className="sr-only"
                              />
                              <div className="w-6 h-6 bg-white border-2 border-gray-200 rounded-md shadow-sm transition-all duration-200"></div>
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200">
                                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <span className="text-gray-700 select-none">{field.label}</span>
                          </label>
                        ) : field.type === 'radio' ? (
                          <div className="space-y-3">
                            {field.options.map(option => (
                              <label key={option} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                  type="radio"
                                  value={option}
                                  {...register(field.name, { required: field.required })}
                                  className="w-5 h-5 text-blue-600 border-2 border-gray-200 focus:ring-blue-500 focus:ring-4 focus:ring-blue-100"
                                />
                                <span className="text-gray-700 select-none">{option}</span>
                              </label>
                            ))}
                          </div>
                        ) : field.type === 'file' ? (
                          <div className="relative">
                            <input
                              type="file"
                              {...register(field.name, { required: field.required })}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-blue-300 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
                              <div className="text-center">
                                <svg className="w-8 h-8 text-blue-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <p className="text-blue-600 font-medium">Click to upload file</p>
                                <p className="text-blue-400 text-sm">or drag and drop</p>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <input
                            type={field.type}
                            {...register(field.name, { required: field.required })}
                            className="w-full px-4 py-3 text-gray-700 bg-white border-2 border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                            placeholder={`Enter ${field.label.toLowerCase()}...`}
                          />
                        )}
                        
                        {errors[field.name] && (
                          <p className="text-red-500 text-sm flex items-center mt-1">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {field.label} is required
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-6 border-t border-gray-100">
                <button
                  type="submit"
                  disabled={!selectedType}
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:from-blue-600 hover:to-blue-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105 disabled:hover:scale-100"
                >
                  {selectedType ? (
                    <span className="flex items-center justify-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Create Content
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      Select Content Type First
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

      
      </div>
    </div>
  );
};

export default CreateContent;