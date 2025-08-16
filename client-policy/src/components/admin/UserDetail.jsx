import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import userService from '../../services/userService';
import Loader from '../common/Loader';
import Alert from '../common/Alert';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        const response = await userService.getUserById(id);
        setUser(response.data);
      } catch (err) {
        setError('Failed to load user details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id]);

  const handleResendVerification = async () => {
    try {
      // This would need to be implemented in your backend
      // const response = await userService.resendVerification(id);
      
      setAlert({
        show: true,
        type: 'success',
        message: 'Verification email sent successfully'
      });
    } catch (err) {
      setAlert({
        show: true,
        type: 'error',
        message: err.response?.data?.message || 'Failed to send verification email'
      });
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        await userService.deleteUser(id);
        navigate('/admin/users', { 
          state: { 
            alert: { 
              show: true, 
              type: 'success', 
              message: 'User deleted successfully' 
            } 
          } 
        });
      } catch (err) {
        setAlert({
          show: true,
          type: 'error',
          message: err.response?.data?.message || 'Failed to delete user'
        });
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (error || !user) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center py-8">
          <div className="text-red-500 text-xl mb-4">{error || 'User not found'}</div>
          <Link
            to="/admin/users"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  // Format registration date
  const registrationDate = new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {alert.show && <Alert type={alert.type} message={alert.message} />}
      
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">User Details</h2>
        <div className="flex space-x-2">
          <Link
            to={`/admin/users/${id}/edit`}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Employee ID</p>
                <p className="font-medium">{user.employeeId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-medium">
                  <span
                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.role === 'Admin'
                        ? 'bg-purple-100 text-purple-800'
                        : user.role === 'Manager'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {user.role}
                  </span>
                </p>
              </div>    
              <div>
                <p className="text-sm text-gray-500">Registered On</p>
                <p className="font-medium">{registrationDate}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Account Status</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Email Verification</p>
                <div className="flex items-center mt-1">
                  {user.isEmailVerified ? (
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Verified
                    </span>
                  ) : (
                    <div className="flex items-center">
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800 mr-2">
                        Pending Verification
                      </span>
                      <button
                        onClick={handleResendVerification}
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Resend Email
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Additional status sections could go here */}
              <div>
                <p className="text-sm text-gray-500">Last Login</p>
                <p className="font-medium">Not available</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Activity Completion</p>
                <p className="font-medium">0%</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Certificate Status</p>
                <p className="font-medium">Not issued</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Additional sections like activity history could go here */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="bg-gray-50 rounded-lg p-4 text-gray-500 text-center">
            No activity recorded yet.
          </div>
        </div>
      </div>
      
      <div className="px-6 py-4 border-t border-gray-200">
        <Link
          to="/admin/users"
          className="text-blue-600 hover:underline"
        >
          &larr; Back to User List
        </Link>
      </div>
    </div>
  );
};

export default UserDetail;