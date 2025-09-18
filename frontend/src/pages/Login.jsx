import React, { useState } from 'react';
   import { useNavigate } from 'react-router-dom';
   import { useForm } from 'react-hook-form';
   import api from '../utils/api';

   const Login = () => {
     const { register, handleSubmit, formState: { errors } } = useForm();
     const [error, setError] = useState(null);
     const navigate = useNavigate();

     const onSubmit = async (data) => {
       try {
         const res = await api.post('/auth/login', data);
         localStorage.setItem('token', res.data.token);
         navigate('/');
       } catch (err) {
         setError(err.response?.data?.message || 'Login failed');
       }
     };

     return (
       <div className="container mx-auto p-6 flex justify-center items-center min-h-screen">
         <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
           <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
           {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
             <div>
               <label className="block text-sm font-medium text-gray-700">Username</label>
               <input
                 type="text"
                 {...register('username', { required: true })}
                 className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                 placeholder="Username"
               />
               {errors.username && <p className="text-red-500 text-sm mt-1">Username is required</p>}
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700">Password</label>
               <input
                 type="password"
                 {...register('password', { required: true })}
                 className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                 placeholder="Password"
               />
               {errors.password && <p className="text-red-500 text-sm mt-1">Password is required</p>}
             </div>
             <div>
               <button
                 type="submit"
                 className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
               >
                 Login
               </button>
             </div>
           </form>
         </div>
       </div>
     );
   };

   export default Login;