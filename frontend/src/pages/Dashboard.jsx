import React, { useState } from 'react';
import Sidebar from '../dashboard/Sidebar.jsx';
import { useBookAuth } from '../context/AuthProvider';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Dashboard = () => {
  const { books, profile, borrowedBooks, fetchBorrowedBooks } = useBookAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isBookBorrowedByUser = (bookId) =>
    borrowedBooks.some((b) => b._id === bookId);

  const handleBorrow = async (bookId) => {
    try {
      const res = await axios.post(`http://localhost:4000/api/books/borrow/${bookId}`, {}, {
        withCredentials: true,
      });
      toast.success(res.data.message);
      await fetchBorrowedBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error borrowing book');
    }
  };

  const handleReturn = async (bookId) => {
    try {
      const res = await axios.post(`http://localhost:4000/api/books/return/${bookId}`, {}, {
        withCredentials: true,
      });
      toast.success(res.data.message);
      await fetchBorrowedBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error returning book');
    }
  };

  const handleUpdate = (bookId) => {
    navigate(`/update-book/${bookId}`);
  };

  const handleDelete = async (bookId) => {
    try {
      await axios.delete(`http://localhost:4000/api/books/delete/${bookId}`, {
        withCredentials: true,
      });
      toast.success("Book deleted successfully");
    } catch (error) {
      toast.error("Error deleting book");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar: Hidden on mobile, toggled by burger */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-40 z-40" onClick={() => setSidebarOpen(false)}></div>
          <div className="fixed z-50 top-0 left-0 h-full w-64 bg-white shadow-lg">
            <div className="flex justify-between items-center px-4 py-3 border-b">
              <span className="font-bold text-blue-700">Menu</span>
              <button onClick={() => setSidebarOpen(false)}>
                <FaTimes size={20} className="text-red-600" />
              </button>
            </div>
            <Sidebar isMobile={true} onClose={() => setSidebarOpen(false)} />
          </div>
        </>
      )}


      {/* Main Content */}
      <div className="flex-1 w-full md:ml-64 p-4 sm:p-6">
        {/* Burger Button (Mobile Only) */}
        <button
          className="md:hidden mb-4 text-blue-600 flex items-center gap-2"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars size={20} />
          <span className="font-semibold">Menu</span>
        </button>

        <h1 className="text-xl sm:text-2xl font-semibold mb-6 text-blue-700">Dashboard</h1>

        {/* Profile Info */}
        <div className="bg-white p-4 rounded shadow mb-6 text-sm sm:text-base">
          <h2 className="text-lg font-semibold mb-1">Welcome, {profile?.name}</h2>
          <p><strong>Email:</strong> {profile?.email}</p>
          <p><strong>Role:</strong> {profile?.role}</p>
        </div>

        {/* Book Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {books.map((book) => (
            <div
              key={book._id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between"
            >
              <img
                src={book.bookImage?.url || '/book-placeholder.jpg'}
                alt={book.title}
                className="w-full h-40 sm:h-48 object-cover rounded mb-4"
              />

              <h3 className="text-md sm:text-lg font-bold text-blue-800">{book.title}</h3>
              <p className="text-sm text-gray-600 mb-1">By: {book.authors?.join(', ') || 'Unknown'}</p>
              <p className="text-sm"><strong>Available:</strong> {book.stock}</p>
              <p className="text-sm"><strong>Borrowed:</strong> {Math.max(0, book.totalCopies - book.stock)}</p>

              <div className="mt-4 space-y-2 text-sm">
                {profile?.role === 'admin' ? (
                  <>
                    <button
                      onClick={() => handleUpdate(book._id)}
                      className="w-full bg-green-600 text-white py-1 rounded hover:bg-green-700"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(book._id)}
                      className="w-full bg-red-600 text-white py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  <>
                    {isBookBorrowedByUser(book._id) ? (
                      <button
                        onClick={() => handleReturn(book._id)}
                        className="w-full bg-yellow-600 text-white py-1 rounded hover:bg-yellow-700"
                      >
                        Return Book
                      </button>
                    ) : (
                      book.stock > 0 && (
                        <button
                          onClick={() => handleBorrow(book._id)}
                          className="w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                        >
                          Borrow Book
                        </button>
                      )
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
