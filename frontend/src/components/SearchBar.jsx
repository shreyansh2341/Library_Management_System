import React, { useState, useEffect, useRef } from 'react';
import { useBookAuth } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { AiOutlineSearch } from 'react-icons/ai';

const SearchBar = () => {
  const { books } = useBookAuth();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      return;
    }

    const filteredBooks = books?.filter((book) => {
      const titleMatch = book.title.toLowerCase().includes(query.toLowerCase());
      const authorMatch = book.authorIds?.some(author =>
        author.name.toLowerCase().includes(query.toLowerCase())
      );
      const priceMatch = String(book.baseCharge || '').includes(query);

      return titleMatch || authorMatch || priceMatch;
    });

    const formatted = filteredBooks.map(book => ({
      id: book._id,
      name: book.title,
      img: book.bookImage?.url || '/book-placeholder.jpg',
    }));

    setSuggestions(formatted);
  }, [query, books]);

  const handleSelect = (bookId) => {
    setQuery('');
    setSuggestions([]);
    navigate(`/book/${bookId}`);
  };

  const handleOutsideClick = (e) => {
    if (containerRef.current && !containerRef.current.contains(e.target)) {
      setSuggestions([]);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div className="bg-white rounded-full flex items-center shadow px-4 py-2 w-64">
        <AiOutlineSearch className="text-gray-600 mr-2" />
        <input
          type="text"
          placeholder="Search by title or author"
          className="flex-grow outline-none bg-transparent text-sm"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {suggestions.length > 0 && (
        <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg z-50 max-h-72 overflow-auto">
          {suggestions.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
            >
              <img src={item.img} alt={item.name} className="w-10 h-10 rounded mr-2" />
              <span className="text-sm">{item.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
