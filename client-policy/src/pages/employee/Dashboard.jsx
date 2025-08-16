import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import EmployeeDashboardCards from '../../components/dashboard/EmployeeDashboardCards';
import Loader from '../../components/common/Loader';

const EmployeeDashboard = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    completedActivities: 0,
    totalActivities: 0,
    reviewedPolicies: 0,
    totalPolicies: 0,
    certificateStatus: 'Pending'
  });
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    // Simulate API call to get user progress data
    const fetchUserProgress = async () => {
      try {
        // In a real app, fetch this from your API
        setTimeout(() => {
          const mockStats = {
            completedActivities: 7,
            totalActivities: 10,
            reviewedPolicies: 3,
            totalPolicies: 5,
            certificateStatus: 'Pending' // or 'Available'
          };
          
          setStats(mockStats);
          setProgress(Math.round((mockStats.completedActivities / mockStats.totalActivities) * 100));
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching user progress:', error);
        setLoading(false);
      }
    };

    fetchUserProgress();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600">Welcome, {user.name}!</p>
        <p className="text-gray-500">Employee ID: {user.employeeId}</p>
      </div>
      
      {/* Progress bar section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Your Progress</h2>
        <div className="mb-2 flex justify-between">
          <span>Overall Completion</span>
          <span className="font-medium">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className={`h-4 rounded-full ${
              progress < 30 ? 'bg-red-500' : progress < 70 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      {/* Stats cards */}
      <EmployeeDashboardCards stats={stats} />
      
      {/* Rest of your dashboard content */}
    </div>
  );
};

export default EmployeeDashboard;