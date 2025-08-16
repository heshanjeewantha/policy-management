const User = require('../models/User');

const generateEmployeeId = async () => {
  // Get the latest employee with the highest ID
  const latestUser = await User.findOne().sort('-employeeId');
  
  let newId;
  
  if (!latestUser) {
    // If no users exist, start with EMP-0001
    newId = 'EMP-0001';
  } else {
    // Extract the numeric part of the ID
    const currentId = latestUser.employeeId;
    const idNumber = parseInt(currentId.split('-')[1]);
    
    // Increment and pad with leading zeros
    const nextNumber = idNumber + 1;
    newId = `EMP-${nextNumber.toString().padStart(4, '0')}`;
  }
  
  return newId;
};

module.exports = generateEmployeeId;