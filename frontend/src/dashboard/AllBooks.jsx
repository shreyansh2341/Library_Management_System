import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useBookAuth } from '../context/AuthProvider';
import Sidebar from './Sidebar';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const AllBooks = () => {
  const [books, setBooks] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { profile, fetchBorrowedBooks } = useBookAuth();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/books/all-books", {
          withCredentials: true,
        });
        setBooks(data.books);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    fetchBooks();
  }, []);

  const handleDelete = async (bookId) => {
    try {
      await axios.delete(`http://localhost:4000/api/books/delete/${bookId}`, {
        withCredentials: true,
      });
      setBooks((prev) => prev.filter((book) => book._id !== bookId));
      toast.success("Book deleted successfully.");
    } catch (error) {
      toast.error("Error deleting book.");
    }
  };

  const handleBorrow = async (bookId) => {
    try {
      const res = await axios.post(
        `http://localhost:4000/api/books/borrow/${bookId}`,
        {},
        { withCredentials: true }
      );
      toast.success(res.data.message || 'Book borrowed!');
      fetchBorrowedBooks();

      setBooks((prevBooks) =>
        prevBooks.map((book) =>
          book._id === bookId
            ? {
              ...book,
              stock: book.stock > 0 ? book.stock - 1 : 0,
            }
            : book
        )
      );
    } catch (err) {
      toast.error(err.response?.data?.message || 'Borrow failed');
    }
  };

  return (
    <div className="flex min-h-screen bg-white relative">

      <button
        onClick={() => setSidebarOpen(true)}
        className="absolute top-4 left-4 z-40 md:hidden text-2xl text-blue-700"
      >
        <FaBars />
      </button>

      <div className="hidden md:block">
        <Sidebar />
      </div>

      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40"
            onClick={() => setSidebarOpen(false)}
          ></div>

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

      <div className="flex-1 w-full md:ml-64 p-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-semibold mb-6 text-center text-blue-700">All Books</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.length > 0 ? (
            books.map((book) => {
              const available = book.stock || 0;
              const total = book.totalCopies || book.stock || 0;
              const borrowed = Math.max(total - available, 0);

              return (
                <div
                  key={book._id}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transform hover:scale-105 transition duration-300 ease-in-out flex flex-col relative"
                >
                  
                  <div className="relative h-56 sm:h-64 overflow-hidden">
                    <img
                      src={book.bookImage?.url}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-75 group-hover:opacity-90 transition duration-300 pointer-events-none" />
                    <h1 className="absolute bottom-4 left-4 text-yellow-400 text-base sm:text-lg font-bold group-hover:text-white z-10">
                      {book.title}
                    </h1>
                  </div>

                  
                  <div className="px-4 pt-3 text-sm text-gray-700 space-y-1">
                    <p><strong>Available:</strong> <span className="text-green-700">{available}</span></p>
                    <p><strong>Borrowed:</strong> <span className="text-red-700">{borrowed}</span></p>
                    <p><strong>Price:</strong> ₹{book.baseCharge || 0}</p>
                    <p><strong>Late Fee/Day:</strong> ₹{book.chargePerDay || 0}</p>
                  </div>


                  <div className="px-4 pb-4 mt-auto">
                    {profile?.role === 'admin' ? (
                      <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-4">
                        <Link
                          to={`/update-book/${book._id}`}
                          className="text-green-600 font-semibold border border-green-600 px-3 py-1 rounded hover:text-white hover:bg-green-600 transition text-center"
                        >
                          Update
                        </Link>
                        <button
                          onClick={() => handleDelete(book._id)}
                          className="text-red-600 font-semibold border border-red-600 px-3 py-1 rounded hover:text-white hover:bg-red-600 transition text-center"
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleBorrow(book._id)}
                        className={`w-full font-semibold px-4 py-2 rounded transition text-white ${book.stock > 0
                            ? 'bg-blue-600 hover:bg-blue-700'
                            : 'bg-gray-400 cursor-not-allowed'
                          }`}
                        disabled={book.stock <= 0}
                      >
                        {book.stock > 0 ? 'Borrow' : 'Not Available'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center text-gray-500 text-xl font-semibold">
              No Books Available
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllBooks;
