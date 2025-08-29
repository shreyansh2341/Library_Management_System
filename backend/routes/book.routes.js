const express = require('express');
const {
  createBook,
  deleteBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  borrowBook,
  returnBook
} = require('../controller/books.controller');

const { authenticatedUser, isAdmin } = require('../middleware/authUser');

const bookRouter = express.Router();


bookRouter.post('/create', authenticatedUser, isAdmin("admin"), createBook);
bookRouter.put('/update-book/:id', authenticatedUser, isAdmin("admin"), updateBook);
bookRouter.delete('/delete/:id', authenticatedUser, isAdmin("admin"), deleteBook);


bookRouter.get('/all-books', authenticatedUser, getAllBooks);
bookRouter.get('/single-book/:id', authenticatedUser, getSingleBook);

bookRouter.post('/borrow/:id', authenticatedUser, borrowBook);
bookRouter.post('/return/:bookId', authenticatedUser, returnBook);


module.exports = bookRouter;
