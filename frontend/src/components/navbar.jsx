import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import {
  FaChevronDown,
  FaSignInAlt,
  FaSignOutAlt,
  FaTachometerAlt,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { useBookAuth } from '../context/AuthProvider.jsx';
import axios from 'axios';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { authenticatedUser, setAuthenticatedUser, setProfile } = useBookAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

const handleLogout = async () => {
  try {
    await axios.get('http://localhost:4000/api/user/logout', {
      withCredentials: true,
    });
    setAuthenticatedUser(false);
    toast.success('Logout successful');
    window.location.href = '/';
  } catch (error) {
    console.error('Logout error:', error);
    toast.error(error.response?.data?.message || 'Logout failed');
  }
};


  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-[#f0f8ff] shadow-lg px-4 py-2 sticky top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" onClick={closeMobileMenu}>
          <span className="text-xl font-bold text-blue-800">Library Hub</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <SearchBar />
          <Link to="/" className="text-black hover:text-blue-500">Home</Link>
          <Link to="/about-us" className="text-black hover:text-blue-500">About Us</Link>

          {authenticatedUser && (
            <Link to="/dashboard" className="text-black hover:text-blue-500 flex items-center">
              <FaTachometerAlt className="mr-1" /> Dashboard
            </Link>
          )}

          {authenticatedUser ? (
            <button onClick={handleLogout} className="text-black hover:text-red-500 flex items-center">
              <FaSignOutAlt className="mr-1" /> Logout
            </button>
          ) : (
            <Link to="/login" className="text-black hover:text-green-500 flex items-center">
              <FaSignInAlt className="mr-1" /> Login
            </Link>
          )}
        </div>

        <button
          onClick={toggleMobileMenu}
          className="md:hidden text-black hover:text-blue-500 focus:outline-none"
        >
          {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      
      {mobileMenuOpen && (
        <div className="md:hidden bg-white p-4 shadow-md">
          <ul className="space-y-4">
            <li><Link to="/" onClick={closeMobileMenu} className="block text-black">Home</Link></li>
            <li><Link to="/about-us" onClick={closeMobileMenu} className="block text-black">About Us</Link></li>

            {authenticatedUser && (
              <li><Link to="/dashboard" onClick={closeMobileMenu} className="block text-black">Dashboard</Link></li>
            )}

            {authenticatedUser ? (
              <li>
                <button onClick={() => { handleLogout(); closeMobileMenu(); }} className="block text-black">Logout</button>
              </li>
            ) : (
              <li><Link to="/login" onClick={closeMobileMenu} className="block text-black">Login</Link></li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
