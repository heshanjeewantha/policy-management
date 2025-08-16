import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import Footer from '../components/common/Footer';

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Simple Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <span className="text-blue-600 text-xl font-bold">Policy Management</span>
              </Link>
            </div>
            <nav className="hidden md:flex space-x-10">
              <Link
                to="/"
                className="text-gray-500 hover:text-gray-900"
              >
                Home
              </Link>
              <Link
                to="/login"
                className="text-gray-500 hover:text-gray-900"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-gray-500 hover:text-gray-900"
              >
                Register
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AuthLayout;