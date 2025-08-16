import React from 'react';
import { Link } from 'react-router-dom';

const EmployeeDashboardCards = ({ stats }) => {
  const cards = [
    {
      title: 'Completed Activities',
      value: stats.completedActivities,
      total: stats.totalActivities,
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
        </svg>
      ),
      color: 'bg-green-100 text-green-800',
      iconColor: 'text-green-500',
      linkTo: '/employee/activities',
      linkText: 'View Activities'
    },
    {
      title: 'Pending Activities',
      value: stats.totalActivities - stats.completedActivities,
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd"></path>
        </svg>
      ),
      color: 'bg-yellow-100 text-yellow-800',
      iconColor: 'text-yellow-500',
      linkTo: '/employee/activities',
      linkText: 'Complete Now'
    },
    {
      title: 'Policies Reviewed',
      value: stats.reviewedPolicies,
      total: stats.totalPolicies,
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"></path>
        </svg>
      ),
      color: 'bg-blue-100 text-blue-800',
      iconColor: 'text-blue-500',
      linkTo: '/employee/policies',
      linkText: 'View Policies'
    },
    {
      title: 'Certificate Status',
      value: stats.certificateStatus,
      isSpecial: true,
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"></path>
        </svg>
      ),
      color: stats.certificateStatus === 'Available' ? 'bg-indigo-100 text-indigo-800' : 'bg-gray-100 text-gray-800',
      iconColor: stats.certificateStatus === 'Available' ? 'text-indigo-500' : 'text-gray-500',
      linkTo: '/employee/certificates',
      linkText: stats.certificateStatus === 'Available' ? 'View Certificate' : 'Requirements'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div key={index} className={`${card.color} p-5 rounded-lg shadow-sm`}>
          <div className="flex items-center">
            <div className={`${card.iconColor} mr-4`}>{card.icon}</div>
            <div>
              <p className="text-sm font-medium">{card.title}</p>
              {card.isSpecial ? (
                <p className={`text-xl font-bold ${card.value === 'Available' ? 'text-indigo-700' : 'text-gray-700'}`}>
                  {card.value}
                </p>
              ) : (
                <p className="text-xl font-bold">
                  {card.value}
                  {card.total && <span className="text-sm font-normal text-gray-600"> / {card.total}</span>}
                </p>
              )}
            </div>
          </div>
          <div className="mt-4">
            <Link
              to={card.linkTo}
              className={`text-sm font-medium ${card.iconColor} hover:underline inline-flex items-center`}
            >
              {card.linkText}
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmployeeDashboardCards;