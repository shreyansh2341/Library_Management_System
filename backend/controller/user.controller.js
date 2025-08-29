const User = require("../model/user.model");
const cloudinary = require('cloudinary').v2;
const bcrypt = require('bcryptjs');
const createAuthTokenAndSaveCookies = require('../jwt/authToken');


const register = async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;

    if (!name || !email || !password || !role || !phone) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    let uploadedPhoto = {
      public_id: '',
      url: '',
    };

    // Upload photo if provided
    if (req.files && req.files.photo) {
      const { photo } = req.files;
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];

      if (!allowedTypes.includes(photo.mimetype)) {
        return res.status(400).json({ message: 'Invalid file type. Only JPEG and PNG are allowed.' });
      }

      const cloudinaryResponse = await cloudinary.uploader.upload(photo.tempFilePath, {
        folder: 'user_photos',
        use_filename: true,
        unique_filename: false,
        overwrite: true,
      });

      if (cloudinaryResponse?.public_id && cloudinaryResponse?.secure_url) {
        uploadedPhoto = {
          public_id: cloudinaryResponse.public_id,
          url: cloudinaryResponse.secure_url,
        };
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      role,
      photo: uploadedPhoto,
    });

    await newUser.save();

    const token = await createAuthTokenAndSaveCookies(newUser._id, res);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        phone: newUser.phone,
        photo: newUser.photo,
      },
      token,
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password, role } = req.body;

  try {
    if (!email || !password || !role) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !user.password) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    if (user.role !== role) {
      return res.status(403).json({ message: 'Access denied. Invalid role.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = await createAuthTokenAndSaveCookies(user._id, res);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        photo: user.photo,
      },
      token,
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const logout = (req, res) => {
  try {
    res.clearCookie('jwt', { httpOnly: true });
    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    res.status(500).json({ message: 'Error logging out', error: error.message });
  }
};

const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User profile found successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving user profile', error: error.message });
  }
};

const getAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: 'admin' }).select('-password');
    if (!admins.length) {
      return res.status(404).json({ message: 'No admins found' });
    }
    res.status(200).json({ message: 'Admins found successfully', admins });
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const getMyBorrowedBooks = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'borrowedBooks.book',
        populate: { path: 'authorIds', select: 'name' },
      });

    if (!user || !user.borrowedBooks.length) {
      return res.status(200).json({ books: [] });
    }

    const books = user.borrowedBooks
      .filter(entry => entry.book)
      .map(entry => ({
        _id: entry.book._id,
        title: entry.book.title,
        bookImage: entry.book.bookImage,
        authors: (entry.book.authorIds || []).map(a => a.name),
        borrowedOn: entry.borrowedOn,
        baseCharge: entry.book.baseCharge,       // ✅ Include this
        chargePerDay: entry.book.chargePerDay,   // ✅ And this
      }));

    res.status(200).json({ books });
  } catch (error) {
    console.error('Borrowed books error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

const getAllBorrowedBooks = async (req, res) => {
  try {
    const users = await User.find({ 'borrowedBooks.0': { $exists: true } })
      .populate({
        path: 'borrowedBooks.book',
        populate: { path: 'authorIds', select: 'name' },
      });

    const borrowedRecords = [];

    users.forEach((user) => {
      user.borrowedBooks.forEach((entry) => {
        if (entry.book) {
          borrowedRecords.push({
            book: {
              _id: entry.book._id,
              title: entry.book.title,
              bookImage: entry.book.bookImage,
              authors: entry.book.authorIds.map((a) => a.name),
              baseCharge: entry.book.baseCharge,
              chargePerDay: entry.book.chargePerDay,
            },
            borrowedOn: entry.borrowedOn,
            user: {
              _id: user._id,
              name: user.name,
              email: user.email,
            },
          });
        }
      });
    });

    res.status(200).json({ borrowedRecords });
  } catch (error) {
    console.error('Admin borrow fetch error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


module.exports = { register, login, logout, getMyProfile, getAdmins, getMyBorrowedBooks, getAllBorrowedBooks };
