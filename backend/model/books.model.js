const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  authorIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true }],
  category: String,
  description: String,
  stock: { type: Number, required: true },
  totalCopies: Number,
  available: { type: Boolean, default: true },
  bookImage: {
    public_id: String,
    url: String,
  },
  baseCharge: { type: Number, required: true }, 
  chargePerDay: { type: Number, required: true },
   borrowedBooks: [
    {
      book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
      borrowedOn: { type: Date, default: Date.now },
    }]
});

module.exports = mongoose.model('Book', bookSchema);
