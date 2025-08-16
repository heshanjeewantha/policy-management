import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import Loader from '../components/common/Loader';

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [verificationStatus, setVerificationStatus] = useState({
    isLoading: true,
    isSuccess: false,
    isError: false,
    message: ''
  });

  useEffect(() => {
    const verifyUserEmail = async () => {
      try {
        // Call the API to verify the email
        const response = await authService.verifyEmail(token);
        
        setVerificationStatus({
          isLoading: false,
          isSuccess: true,
          isError: false,
          message: response.message || 'Email verified successfully!'
        });
      } catch (error) {
        setVerificationStatus({
          isLoading: false,
          isSuccess: false,
          isError: true,
          message: error.response?.data?.message || 'Email verification failed. The token might be invalid or expired.'
        });
      }
    };

    if (token) {
      verifyUserEmail();
    } else {
      setVerificationStatus({
        isLoading: false,
        isSuccess: false,
        isError: true,
        message: 'Verification token is missing.'
      });
    }
  }, [token]);

  if (verificationStatus.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-5">
        <Loader />
        <p className="mt-4 text-gray-600">Verifying your email...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 border rounded-lg shadow-lg text-center">
      {verificationStatus.isSuccess ? (
        <>
          <div className="mb-6 text-green-600">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-4">Email Verified!</h1>
          <p className="mb-6 text-gray-600">{verificationStatus.message}</p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded"
            >
              Login Now
            </Link>
            <Link
              to="/"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded"
            >
              Back to Home
            </Link>
          </div>
        </>
      ) : (
        <>
          <div className="mb-6 text-red-600">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-4">Verification Failed</h1>
          <p className="mb-6 text-gray-600">{verificationStatus.message}</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <Link
              to="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded"
            >
              Register Again
            </Link>
            <Link
              to="/"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded"
            >
              Back to Home
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default VerifyEmail;