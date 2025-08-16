import React, { useState, useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import RegisterForm from '../components/auth/RegisterForm';
import Alert from '../components/common/Alert';

const Register = () => {
  const { register, isAuthenticated, user } = useContext(AuthContext);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to={user.role === 'Admin' ? '/admin/dashboard' : '/employee/dashboard'} />;
  }

  const handleRegister = async (formData) => {
    const result = await register(formData);
    
    setAlert({
      show: true,
      type: result.success ? 'success' : 'error',
      message: result.message
    });
    
    if (result.success) {
      setRegistrationSuccess(true);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 border rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center mb-6">Register</h1>
      
      {alert.show && (
        <Alert type={alert.type} message={alert.message} />
      )}
      
      {registrationSuccess ? (
        <div className="text-center">
          <div className="mb-4 text-green-600">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
            </svg>
          </div>
          <p className="mb-4">
            Registration successful! Please check your email to verify your account.
          </p>
          <Link to="/login" className="text-blue-600 hover:underline">
            Go to Login
          </Link>
        </div>
      ) : (
        <>
          <RegisterForm onSubmit={handleRegister} />
          
          <div className="mt-4 text-center">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:underline">
                Login
              </Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Register;