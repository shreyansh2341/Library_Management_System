import React, { useEffect } from 'react';
import axios from 'axios';
import { useBookAuth } from '../context/AuthProvider';
import toast from 'react-hot-toast';

const MyBorrowedBooks = () => {
  const { borrowedBooks, fetchBorrowedBooks } = useBookAuth();

  useEffect(() => {
    fetchBorrowedBooks();
  }, []);

  const handleReturn = async (bookId) => {
    toast('Returning book...');
    try {
      const res = await axios.post(
        `http://localhost:4000/api/books/return/${bookId}`,
        {},
        { withCredentials: true }
      );

      toast.success(
        `Returned! Base: ₹${res.data.baseCharge}, Extra: ₹${res.data.extraCharge}, Total: ₹${res.data.totalCharge}`
      );

      fetchBorrowedBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error returning book');
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-6 text-blue-700 text-center">My Borrowed Books</h2>

      {borrowedBooks.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">You haven't borrowed any books yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {borrowedBooks.map((book) => (
            <div key={book._id} className="bg-white rounded-xl shadow p-4">
              <img
                src={book.bookImage?.url || '/book-placeholder.jpg'}
                alt={book.title}
                className="h-40 w-full object-cover rounded mb-3"
              />
              <h3 className="text-lg font-bold text-blue-800">{book.title}</h3>
              <p className="text-sm text-gray-600">
                by {book.authors?.join(', ') || 'Unknown'}
              </p>
              <button
                onClick={() => handleReturn(book._id)}
                className="mt-3 w-full bg-yellow-600 text-white py-1 rounded hover:bg-yellow-700 transition"
              >
                Return Book
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBorrowedBooks;
