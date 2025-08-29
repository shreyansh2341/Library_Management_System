const express = require('express');
const {
  register,
  login,
  logout,
  getMyProfile,
  getAdmins,
  getMyBorrowedBooks,
  getAllBorrowedBooks
} = require('../controller/user.controller');

const { authenticatedUser, isAdmin } = require('../middleware/authUser');

const userRouter = express.Router();


userRouter.post('/register', register);
userRouter.post('/login', login);

userRouter.get('/logout', authenticatedUser, logout);
userRouter.get('/my-profile', authenticatedUser, getMyProfile);
userRouter.get('/admins', authenticatedUser, isAdmin('admin'), getAdmins);
userRouter.get('/my-borrowed-books', authenticatedUser, getMyBorrowedBooks);
userRouter.get('/borrowed-records', authenticatedUser, isAdmin('admin'), getAllBorrowedBooks);



module.exports = userRouter;
