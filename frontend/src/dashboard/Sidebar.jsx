import React from 'react';
import { Link } from 'react-router-dom';
import { useBookAuth } from '../context/AuthProvider';
import {
  FaBook,
  FaUser,
  FaHome,
  FaPlus,
  FaSignOutAlt,
  FaListAlt,
  FaClipboardList,   
} from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

/**
 * @param {boolean} isMobile 
 * @param {function} onClose 
 */
const Sidebar = ({ isMobile = false, onClose }) => {
  const { profile, setAuthenticatedUser, setProfile } = useBookAuth();

  const handleLogout = async () => {
    try {
      await axios.get('http://localhost:4000/api/user/logout', {
        withCredentials: true,
      });
      setAuthenticatedUser(false);
      setProfile(null);
      toast.success('Logout successful');
      window.location.href = '/';
    } catch {
      toast.error('Logout failed');
    }
  };

 
  const navClose = () => onClose && onClose();

  return (
    <div
      className={`h-full flex flex-col space-y-4 text-sm ${
        isMobile ? 'p-4' : 'w-64 bg-white p-6 shadow-lg fixed top-0 left-0 min-h-screen'
      }`}
    >
      <Link to="/" className="flex items-center gap-2 text-blue-700 font-semibold" onClick={navClose}>
        <FaHome /> Home
      </Link>

      <Link to="/dashboard" className="flex items-center gap-2 text-gray-700" onClick={navClose}>
        <FaUser /> Dashboard
      </Link>

      <Link to="/all-books" className="flex items-center gap-2 text-gray-700" onClick={navClose}>
        <FaBook /> All Books
      </Link>

      
      <Link to="/borrowed-books" className="flex items-center gap-2 text-gray-700" onClick={navClose}>
        <FaClipboardList /> Borrowed Books
      </Link>

      
      {profile?.role === 'admin' && (
        <Link to="/create-book" className="flex items-center gap-2 text-gray-700" onClick={navClose}>
          <FaPlus /> Create Book
        </Link>
      )}

      <button
        onClick={() => {
          handleLogout();
          navClose();
        }}
        className="flex items-center gap-2 text-red-600 mt-4"
      >
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
};

export default Sidebar;
