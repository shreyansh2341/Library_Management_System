import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';

// Pages
import BooksHome from './home/BooksHome.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/login.jsx';
import Register from './pages/register.jsx';
import AboutUs from './pages/AboutUs.jsx';

// Dashboard
import CreateBook from './dashboard/CreateBook.jsx';
import UpdateBook from './dashboard/UpdateBook.jsx';
import AllBooks from './dashboard/AllBooks.jsx';
import BorrowedBooks from './dashboard/BorrowedBooks.jsx';

function App() {
  const location = useLocation();

  const hideNavbarFooterRoutes = [
    '/dashboard',
    '/login',
    '/register',
    '/create-book',
    '/update-book',
    '/all-books',
    '/borrowed-books',
  ];

  const hideNavbarFooter = hideNavbarFooterRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <div>
      {!hideNavbarFooter && <Navbar />}

      <Routes>
        {/* Public Pages */}
        <Route exact path="/" element={<BooksHome />} />
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/register" element={<Register />} />

        {/* Dashboard Pages */}
        <Route exact path="/dashboard" element={<Dashboard />} />
        <Route exact path="/create-book" element={<CreateBook />} />
        <Route exact path="/update-book/:id" element={<UpdateBook />} />
        <Route exact path="/all-books" element={<AllBooks />} />
        <Route exact path="/borrowed-books" element={<BorrowedBooks />} />
        <Route path="/about-us" element={<AboutUs />} />

      </Routes>

      <Toaster />
      {!hideNavbarFooter && <Footer />}
    </div>
  );
}

export default App;
