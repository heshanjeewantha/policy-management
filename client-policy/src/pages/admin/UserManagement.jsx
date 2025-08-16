import React, { useState, useEffect } from 'react';
import userService from '../../services/userService';
import UserList from '../../components/admin/UserList';
import UserForm from '../../components/admin/UserForm';
import Alert from '../../components/common/Alert';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getAllUsers();
      setUsers(response.data);
    } catch (error) {
      setAlert({
        show: true,
        type: 'error',
        message: 'Failed to load users',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = () => {
    setSelectedUser(null);
    setIsEditing(false);
    setIsFormOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsEditing(true);
    setIsFormOpen(true);
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.deleteUser(userId);
        setUsers(users.filter((user) => user._id !== userId));
        setAlert({
          show: true,
          type: 'success',
          message: 'User deleted successfully',
        });
      } catch (error) {
        setAlert({
          show: true,
          type: 'error',
          message: 'Failed to delete user',
        });
      }
    }
  };

  const handleSubmit = async (userData) => {
    try {
      if (isEditing) {
        await userService.updateUser(selectedUser._id, userData);
        setUsers(
          users.map((user) =>
            user._id === selectedUser._id ? { ...user, ...userData } : user
          )
        );
        setAlert({
          show: true,
          type: 'success',
          message: 'User updated successfully',
        });
      } else {
        const response = await userService.createUser(userData);
        setUsers([...users, response.data]);
        setAlert({
          show: true,
          type: 'success',
          message: 'User created successfully',
        });
      }
      setIsFormOpen(false);
    } catch (error) {
      setAlert({
        show: true,
        type: 'error',
        message: error.response?.data?.message || 'Operation failed',
      });
    }
  };

  const closeForm = () => {
    setIsFormOpen(false);
  };

  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">User Management</h1>
        <button
          onClick={handleCreateUser}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add New User
        </button>
      </div>

      {alert.show && (
        <Alert type={alert.type} message={alert.message} />
      )}

      {isFormOpen && (
        <UserForm
          user={selectedUser}
          isEditing={isEditing}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      )}

      <UserList
        users={users}
        loading={loading}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />
    </div>
  );
};

export default UserManagement;