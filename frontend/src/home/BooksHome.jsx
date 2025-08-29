import React, { useState } from 'react';
import { useBookAuth } from '../context/AuthProvider.jsx';

const BooksHome = () => {
  const { books } = useBookAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 4;

  const trendingBooks = books?.slice(0, 3) || [];

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = books?.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil((books?.length || 0) / booksPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  return (
    <div className="px-4 md:px-10 py-8">
      <h1 className="text-3xl font-bold text-center text-[#2479C2] mb-6">Trending Books</h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {trendingBooks.map((book) => (
          <div
            key={book._id}
            className="bg-white rounded-xl shadow-md overflow-hidden border transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-in-out"
          >
            <img
              src={book.bookImage?.url || '/book-placeholder.jpg'}
              alt={book.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-blue-800">{book.title}</h2>
              <div className="p-4 text-sm text-gray-700 font-medium space-y-1">
                <p>
                  Authors: <span className="text-blue-700">{book.authors?.join(', ') || 'Unknown'}</span>
                </p>
                <p>
                  Price: <span className="text-green-700 font-semibold">₹{book.baseCharge || 0}</span>
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>


      <h1 className="text-3xl font-bold text-center text-[#2479C2] mb-8">All Books</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {currentBooks?.length > 0 ? (
          currentBooks.map((book) => (
            <div
              key={book._id}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transform hover:-translate-y-1 transition-all duration-300 ease-in-out flex flex-col relative border border-gray-200"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={book.bookImage?.url || '/book-placeholder.jpg'}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-90 transition duration-300 pointer-events-none" />
                <h1 className="absolute bottom-4 left-4 text-yellow-400 text-xl font-bold group-hover:text-white transition-colors duration-300 z-10">
                  {book.title}
                </h1>
              </div>

              <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${book.available ? 'bg-green-600 text-white' : 'bg-red-500 text-white'
                }`}>
                {book.available ? 'Available' : 'Issued'}
              </div>

              <div className="p-4 text-sm text-gray-700 font-medium space-y-1">
                <p>
                  Authors: <span className="text-blue-700">{book.authors?.join(', ') || 'Unknown'}</span>
                </p>
                <p>
                  Price: <span className="text-green-700 font-semibold">₹{book.baseCharge || 0}</span>
                </p>
              </div>

            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 text-2xl font-semibold">
            No Books Available
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-10 space-x-2 flex-wrap">
          <button
            onClick={handlePrevious}
            className={`px-3 py-1 text-sm rounded border ${currentPage === 1
              ? 'bg-gray-200 cursor-not-allowed'
              : 'bg-white text-gray-800 border-gray-300 hover:bg-blue-100'
              }`}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 text-sm rounded border transition-all duration-200 ${currentPage === i + 1
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-100'
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={handleNext}
            className={`px-3 py-1 text-sm rounded border ${currentPage === totalPages
              ? 'bg-gray-200 cursor-not-allowed'
              : 'bg-white text-gray-800 border-gray-300 hover:bg-blue-100'
              }`}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BooksHome;
