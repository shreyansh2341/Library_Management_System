import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TrendingBookCard from './TrendingBookCard'; 
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const TrendingBooksSection = () => {
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const booksPerPage = 3;

  useEffect(() => {
    const fetchTrendingBooks = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/books/all-books", {
          withCredentials: true,
        });
       
        const trending = data.books.filter(book => book.isTrending); 
        setBooks(trending.length > 0 ? trending : data.books);
      } catch (error) {
        console.error('Error fetching trending books:', error);
      }
    };
    fetchTrendingBooks();
  }, []);

  const totalPages = Math.ceil(books.length / booksPerPage);

  const handlePrev = () => {
    setCurrentPage(prev => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentPage(prev => (prev < totalPages - 1 ? prev + 1 : prev));
  };

  const currentBooks = books.slice(
    currentPage * booksPerPage,
    (currentPage + 1) * booksPerPage
  );

  return (
    <div className="text-center mb-10 px-4">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">📚 Trending Books</h2>

      
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className="text-blue-600 hover:text-blue-800 disabled:opacity-50"
        >
          <FaChevronLeft size={30} />
        </button>

        <div className="flex flex-wrap justify-center gap-8">
          {currentBooks.map((book) => (
            <TrendingBookCard key={book._id} book={book} />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages - 1}
          className="text-blue-600 hover:text-blue-800 disabled:opacity-50"
        >
          <FaChevronRight size={30} />
        </button>
      </div>
    </div>
  );
};

export default TrendingBooksSection;
