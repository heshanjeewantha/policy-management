import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import userService from '../../services/userService';
import AdminDashboardCards from '../../components/dashboard/AdminDashboardCards';
import Loader from '../../components/common/Loader';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPolicies: 0,
    completionRate: 0,
    certificatesIssued: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // In a real application, you would have an API endpoint
        // that returns all these stats in one call
        // For now, we'll just get the user count
        const usersResponse = await userService.getAllUsers();
        
        setStats({
          totalUsers: usersResponse.count || 0,
          totalPolicies: 5, // Placeholder
          completionRate: 68, // Placeholder
          certificatesIssued: 12 // Placeholder
        });
        
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">{error}</p>
        <button
          className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user.name}!</p>
      </div>

      <AdminDashboardCards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Activities</h2>
          <p className="text-gray-500">No recent activities to display.</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Policy Completion</h2>
          <p className="text-gray-500">Chart will be displayed here.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;