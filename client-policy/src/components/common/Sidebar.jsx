import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'bg-blue-700' : '';
  };

  // Admin links
  const adminLinks = [
    { path: '/admin/dashboard', name: 'Dashboard' },
    { path: '/admin/users', name: 'Manage Users' },
    { path: '/admin/policies', name: 'Manage Policies' },
    { path: '/admin/activities', name: 'Manage Activities' },
    { path: '/admin/reports', name: 'Reports' },
  ];

  // Employee/Manager links
  const employeeLinks = [
    { path: '/employee/dashboard', name: 'Dashboard' },
    { path: '/employee/policies', name: 'Policies' },
    { path: '/employee/activities', name: 'Activities' },
    { path: '/employee/certificates', name: 'Certificates' },
  ];

  const links = user.role === 'Admin' ? adminLinks : employeeLinks;

  return (
    <div className="bg-blue-800 text-white w-64 min-h-screen">
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-6">
          {user.role === 'Admin' ? 'Admin Panel' : 'User Panel'}
        </h2>
        <ul>
          {links.map((link) => (
            <li key={link.path} className="mb-2">
              <Link
                to={link.path}
                className={`block p-2 rounded hover:bg-blue-700 ${isActive(
                  link.path
                )}`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;