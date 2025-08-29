const mongoose = require("mongoose");
const Book = require("../model/books.model");
const Author = require("../model/author.model");
const User = require("../model/user.model");
const cloudinary = require('cloudinary').v2;


const createBook = async (req, res) => {
  try {
    const { title, authors, category, description, stock, baseCharge, chargePerDay } = req.body;

    if (!title || !authors || !baseCharge || !chargePerDay) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const parsedAuthors = typeof authors === "string" ? JSON.parse(authors) : authors;
    const authorIds = await Promise.all(parsedAuthors.map(async (name) => {
      let author = await Author.findOne({ name });
      if (!author) author = await Author.create({ name });
      return author._id;
    }));

    const bookData = {
      title,
      category,
      description,
      authorIds,
      stock,
      totalCopies: stock,
      available: stock > 0,
      baseCharge: parseFloat(baseCharge),
      chargePerDay: parseFloat(chargePerDay),
    };

    if (req.files?.bookImage) {
      const result = await cloudinary.uploader.upload(req.files.bookImage.tempFilePath, {
        folder: 'books',
      });
      bookData.bookImage = {
        public_id: result.public_id,
        url: result.secure_url,
      };
    }

    const book = await Book.create(bookData);
    res.status(201).json({ message: 'Book created successfully', book });
  } catch (error) {
    console.error('Create Book Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find()
      .populate('authorIds', 'name')
      .select('title stock totalCopies available bookImage authorIds baseCharge chargePerDay');


    if (!books.length) {
      return res.status(404).json({ message: 'No books found' });
    }

    const formattedBooks = books.map(book => ({
  ...book.toObject(),
  authors: book.authorIds.map(author => author.name),
  borrowedCount: Math.max(0, (book.totalCopies || 0) - (book.stock || 0)),
  availableCount: book.stock,
  status: book.stock > 0 ? 'Available' : 'Borrowed',
  baseCharge: book.baseCharge,
  chargePerDay: book.chargePerDay,
}));


    res.status(200).json({ message: 'Books retrieved successfully', books: formattedBooks });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};


const getSingleBook = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid book ID' });
    }

    const book = await Book.findById(id).populate('authorIds', 'name');
    if (!book) return res.status(404).json({ message: 'Book not found' });

    res.status(200).json({
      message: 'Book retrieved successfully',
      book: {
        ...book.toObject(),
        authors: book.authorIds.map(author => author.name),
        status: book.stock > 0 ? 'Available' : 'Borrowed',
        borrowedCount: Math.max(0, (book.totalCopies || 0) - (book.stock || 0)),
        availableCount: book.stock,
      }
    });
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, authorIds, stock, description, category } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid book ID' });
    }

    const updatedFields = {};
    if (title) updatedFields.title = title;
    if (description) updatedFields.description = description;
    if (category) updatedFields.category = category;
    if (authorIds) updatedFields.authorIds = authorIds;

    if (stock !== undefined) {
      const numStock = parseInt(stock);
      if (isNaN(numStock) || numStock < 0) {
        return res.status(400).json({ message: 'Stock must be a non-negative number' });
      }
      updatedFields.stock = numStock;
      updatedFields.available = numStock > 0;
    }

    const updatedBook = await Book.findByIdAndUpdate(id, updatedFields, { new: true });
    if (!updatedBook) return res.status(404).json({ message: 'Book not found' });

    res.status(200).json({ message: 'Book updated successfully', updatedBook });
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    // Remove references from all users
    await User.updateMany({}, { $pull: { borrowedBooks: { book: book._id } } });

    await Book.findByIdAndDelete(id);
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const borrowBook = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const book = await Book.findById(req.params.id);

    if (!user || !book) {
      return res.status(404).json({ message: 'User or book not found' });
    }

    // Clean up borrowedBooks array
    user.borrowedBooks = user.borrowedBooks.filter(b => b && b.book);

    const alreadyBorrowed = user.borrowedBooks.find(
      b => b.book.toString() === book._id.toString()
    );

    if (alreadyBorrowed) {
      return res.status(400).json({ message: 'Already borrowed this book' });
    }

    if (book.stock <= 0) {
      return res.status(400).json({ message: 'Book not available' });
    }

    user.borrowedBooks.push({ book: book._id, borrowedOn: new Date() });
    book.stock -= 1;
    book.available = book.stock > 0;

    await user.save();
    await book.save();

    res.status(200).json({ message: 'Book borrowed successfully' });
  } catch (error) {
    console.error('Borrow Error:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const returnBook = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const book = await Book.findById(req.params.bookId); // ✅ Fix here

    if (!user || !book) {
      return res.status(404).json({ message: 'User or book not found' });
    }

    const borrowedEntry = user.borrowedBooks.find(
      (entry) => entry.book.toString() === book._id.toString()
    );

    if (!borrowedEntry) {
      return res.status(400).json({ message: 'Book not currently borrowed by user' });
    }

    const borrowedDate = new Date(borrowedEntry.borrowedOn);
    const today = new Date();
    const diffInDays = Math.ceil((today - borrowedDate) / (1000 * 60 * 60 * 24));
    const extraDays = Math.max(diffInDays - 7, 0);

    const baseCharge = book.baseCharge || 0;
    const extraCharge = extraDays * (book.chargePerDay || 0);
    const totalCharge = baseCharge + extraCharge;

    user.borrowedBooks = user.borrowedBooks.filter(
      (entry) => entry.book.toString() !== book._id.toString()
    );

    book.stock += 1;
    book.available = true;

    await user.save();
    await book.save();

    res.status(200).json({
      message: 'Book returned successfully',
      daysBorrowed: diffInDays,
      baseCharge,
      extraCharge,
      totalCharge,
    });
  } catch (error) {
    console.error('Return book error:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};


module.exports = {
  createBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
};
