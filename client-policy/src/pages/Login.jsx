import React, { useState, useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import Alert from '../components/common/Alert';

const Login = () => {
  const { login, isAuthenticated, user } = useContext(AuthContext);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to={user.role === 'Admin' ? '/admin/dashboard' : '/employee/dashboard'} />;
  }

  const handleLogin = async (formData) => {
    const result = await login(formData.email, formData.password);
    
    if (!result.success) {
      setAlert({
        show: true,
        type: 'error',
        message: result.message
      });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 border rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
      
      {alert.show && (
        <Alert type={alert.type} message={alert.message} />
      )}
      
      <LoginForm onSubmit={handleLogin} />
      
      <div className="mt-4 text-center">
        <p>
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;