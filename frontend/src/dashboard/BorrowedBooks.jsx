import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useBookAuth } from '../context/AuthProvider';
import Sidebar from './Sidebar';
import toast from 'react-hot-toast';
import { FaBars, FaTimes } from 'react-icons/fa';

const BorrowedBooks = () => {
  const { profile, fetchBorrowedBooks, borrowedBooks } = useBookAuth();
  const [adminRecords, setAdminRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (profile?.role === 'admin') {
      axios
        .get('http://localhost:4000/api/user/borrowed-records', {
          withCredentials: true,
        })
        .then((res) => setAdminRecords(res.data.borrowedRecords))
        .catch((err) => console.error('Admin borrow fetch error:', err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [profile]);

  const handleReturn = async (bookId) => {
    try {
      const res = await axios.post(
        `http://localhost:4000/api/books/return/${bookId}`,
        {},
        { withCredentials: true }
      );

      toast.success(
        `Returned! Base: ₹${res.data.baseCharge}, Extra: ₹${res.data.extraCharge}, Total: ₹${res.data.totalCharge}`
      );

      await fetchBorrowedBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error returning book');
    }
  };

  if (loading || !profile) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="ml-64 w-full p-6 text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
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
        <h1 className="text-xl sm:text-2xl font-semibold mb-6 text-blue-700 text-center">
          Borrowed Books
        </h1>

        {profile.role === 'admin' ? (
          adminRecords.length === 0 ? (
            <p>No borrowed books found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {adminRecords.map((record, idx) => {
                const borrowedDate = new Date(record.borrowedOn);
                const dueDate = new Date(borrowedDate);
                dueDate.setDate(borrowedDate.getDate() + 7);

                const today = new Date();
                const overdueDays = Math.max(0, Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24)));
                const extraCharge = overdueDays * record.book.chargePerDay;
                const totalCharge = record.book.baseCharge + extraCharge;

                return (
                  <div key={idx} className="bg-white rounded-xl shadow p-4">
                    <img
                      src={record.book.bookImage?.url || '/book-placeholder.jpg'}
                      alt="book"
                      className="h-40 w-full object-cover rounded mb-2"
                    />
                    <h3 className="text-lg font-bold">{record.book.title}</h3>
                    <p className="text-sm text-gray-700">
                      By: {record.book.authors?.join(', ') || 'Unknown'}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Borrowed On: <span className="font-semibold">{borrowedDate.toDateString()}</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      Due Before Fine: <span className="font-semibold">{dueDate.toDateString()}</span>
                    </p>
                    <p className="text-sm text-gray-700 mt-1">
                      Base Charge: ₹{record.book.baseCharge} | Late Fee/day: ₹{record.book.chargePerDay}
                    </p>
                    {overdueDays > 0 && (
                      <p className="text-sm text-red-500 font-semibold">
                        Overdue: {overdueDays} days | Fine: ₹{extraCharge}
                      </p>
                    )}
                    <p className="text-sm font-bold text-blue-700 mt-1">
                      Total Due: ₹{totalCharge}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Borrowed By: <span className="font-semibold">{record.user.name}</span> ({record.user.email})
                    </p>
                  </div>
                );
              })}

            </div>
          )
        ) : (
          
          borrowedBooks.length === 0 ? (
            <p>You haven’t borrowed any books.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {borrowedBooks.map((entry) => {
                const borrowedDate = new Date(entry.borrowedOn);
                const dueDate = new Date(borrowedDate);
                dueDate.setDate(borrowedDate.getDate() + 7);

                const today = new Date();
                const overdueDays = Math.max(0, Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24)));
                const extraCharge = overdueDays * entry.chargePerDay;
                const totalCharge = entry.baseCharge + extraCharge;

                return (
                  <div key={entry._id} className="bg-white rounded-xl shadow p-4">
                    <img
                      src={entry.bookImage?.url || '/book-placeholder.jpg'}
                      alt={entry.title}
                      className="h-40 w-full object-cover rounded mb-2"
                    />
                    <h3 className="text-lg font-bold">{entry.title}</h3>
                    <p className="text-sm text-gray-700">
                      By: {entry.authors?.join(', ') || 'Unknown'}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Borrowed On: <span className="font-semibold">{borrowedDate.toDateString()}</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      Due Before Fine: <span className="font-semibold">{dueDate.toDateString()}</span>
                    </p>
                    <p className="text-sm text-gray-700 mt-1">
                      Base Charge: ₹{entry.baseCharge} | Late Fee/day: ₹{entry.chargePerDay}
                    </p>
                    {overdueDays > 0 && (
                      <p className="text-sm text-red-500 font-semibold">
                        Overdue: {overdueDays} days | Fine: ₹{extraCharge}
                      </p>
                    )}
                    <p className="text-sm font-bold text-blue-700 mt-1">
                      Total Due: ₹{totalCharge}
                    </p>
                    <button
                      onClick={() => handleReturn(entry._id)}
                      className="mt-3 w-full bg-yellow-600 text-white py-1 rounded hover:bg-yellow-700 transition"
                    >
                      Return Book
                    </button>
                  </div>
                );
              })}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default BorrowedBooks;
