import React, { useEffect, useState } from 'react';
   import api from '../utils/api';

   const Dashboard = () => {
     const [stats, setStats] = useState({});
     const [error, setError] = useState(null);

     useEffect(() => {
       fetchStats();
     }, []);

     const fetchStats = async () => {
       try {
         const res = await api.get('/content');
         const contents = res.data;
         const typeCounts = contents.reduce((acc, curr) => {
           acc[curr.type] = (acc[curr.type] || 0) + 1;
           return acc;
         }, {});
         setStats(typeCounts);
         setError(null);
       } catch (err) {
         console.error(err);
         setError('Failed to fetch content statistics');
       }
     };

     return (
       <div className="container mx-auto p-6">
         <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
         {error && <p className="text-red-500 mb-4">{error}</p>}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {Object.entries(stats).map(([type, count]) => (
             <div key={type} className="bg-white shadow-md rounded-lg p-6">
               <h2 className="text-xl font-semibold capitalize">{type}</h2>
               <p className="text-2xl">{count} items</p>
             </div>
           ))}
         </div>
       </div>
     );
   };

   export default Dashboard;