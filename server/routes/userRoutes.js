const express = require('express');
const router = express.Router();
const {
  register,
  login,
  verifyEmail,
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getMe
} = require('../controllers/userController');

const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Public routes
router.post('/register', register);
router.post('/login', login);
router.get('/verify-email/:token', verifyEmail);

// Protected routes
router.get('/me', protect, getMe);

// Admin only routes
router.route('/')
  .get(protect, authorize('Admin'), getUsers)
  .post(createUser); // TEMP: Allow open creation for Admin user setup

router.route('/:id')
  .get(protect, authorize('Admin'), getUser)
  .put(protect, authorize('Admin'), updateUser)
  .delete(protect, authorize('Admin'), deleteUser);

module.exports = router;