import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';


const BookAuthContext = createContext();

const BookAuthProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [profile, setProfile] = useState(null);
  const [user, setUser] = useState(null);
  const [authenticatedUser, setAuthenticatedUser] = useState(false);
  const [loading, setLoading] = useState(true);
  const [borrowedBooks, setBorrowedBooks] = useState([]);

const fetchBorrowedBooks = async () => {
  try {
    const res = await axios.get('http://localhost:4000/api/user/my-borrowed-books', {
      withCredentials: true,
    });
    setBorrowedBooks(res.data.books || []); 
  } catch (err) {
    console.error('No borrowed books found.');
    setBorrowedBooks([]); 
  }
};

  useEffect(() => {
    const initialize = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/user/my-profile', {
          withCredentials: true,
        });
        setAuthenticatedUser(true);
        setProfile(res.data.user);
        setUser(res.data.user); 
      } catch (error) {
        setAuthenticatedUser(false);
        setProfile(null);
        setUser(null);
      }

      try {
        const res = await axios.get('http://localhost:4000/api/books/all-books', {
          withCredentials: true,
        });
        setBooks(res.data.books);
      } catch (error) {
        console.error('Error fetching books:', error);
      }

      setLoading(false);
    };

    initialize();
  }, []);

  useEffect(() => {
    if (user) {
      fetchBorrowedBooks();
    }
  }, [user]);

  return (
    <BookAuthContext.Provider
      value={{
        books,
        profile,
        setProfile,
        authenticatedUser,
        setAuthenticatedUser,
        loading,
        user,
        setUser,
        borrowedBooks,
        fetchBorrowedBooks,
      }}
    >
      {children}
    </BookAuthContext.Provider>
  );
};


const useBookAuth = () => useContext(BookAuthContext);

export { BookAuthProvider, useBookAuth };
