import React from 'react';

const BookCard = ({ book }) => {
  const authorNames = book.authorIds?.map(author => author.name).join(', ') || 'Unknown Author';
  const isAvailable = book.stock > 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 max-w-sm mx-auto flex flex-col items-center text-center">
      
      {book.bookImage?.url ? (
        <img
          src={book.bookImage.url}
          alt={book.title}
          className="h-48 w-full object-cover rounded-lg mb-4"
        />
      ) : (
        <div className="h-48 w-full bg-gray-200 rounded-lg mb-4 flex items-center justify-center text-gray-500">
          No Image
        </div>
      )}

      
      <h3 className="text-lg font-bold text-gray-800 mb-1">{book.title}</h3>

      
      <p className="text-sm text-gray-600 mb-2">by {authorNames}</p>

      
      <span
        className={`text-xs px-3 py-1 rounded-full font-medium ${
          isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}
      >
        {isAvailable ? 'Available' : 'Borrowed'}
      </span>
    </div>
  );
};

export default BookCard;
