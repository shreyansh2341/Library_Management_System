import React from 'react';

const TrendingBookCard = ({ book }) => {
  const trimmedDescription = book.description
    ? book.description.split(' ').slice(0, 50).join(' ') + (book.description.split(' ').length > 50 ? '...' : '')
    : 'No description available.';

  return (
    <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300 ease-in-out p-5 flex flex-col items-start text-left w-[350px]">
      
      <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
        <img src={book.coverImage.url} alt={book.title} className="w-full h-full object-cover" />
      </div>

      
      <h2 className="text-lg font-bold text-blue-600 group-hover:text-yellow-600 transition mb-1 w-full text-center">
        {book.title}
      </h2>

      
      <p className="text-sm text-gray-600 italic text-center w-full mb-2">by {book.author}</p>

      
      <p className="text-sm text-gray-700 leading-relaxed">
        {trimmedDescription}
      </p>
    </div>
  );
};

export default TrendingBookCard;
