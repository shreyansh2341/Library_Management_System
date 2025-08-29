const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    select: false, // so it doesn't return on fetch
  },
  phone: {
    type: String,
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user',
  },
  photo: {
    public_id: String,
    url: String,
  },

  // ✅ Borrowed Books array
  borrowedBooks: [
  {
    book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
    borrowedOn: { type: Date, default: Date.now },
  }
],
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
