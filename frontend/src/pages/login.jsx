import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useBookAuth } from '../context/AuthProvider'; // ✅ Corrected import

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setAuthenticatedUser, setProfile } = useBookAuth(); // ✅ Corrected usage

  const handleLogin = async (e) => {
  e.preventDefault();

  if (!email || !password || !role) {
    toast.error('Please fill in all fields');
    return;
  }

  setLoading(true);
  try {
    const { data } = await axios.post(
      'http://localhost:4000/api/user/login',
      { email, password, role },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true,
      }
    );

    if (data.success) {
      setAuthenticatedUser(true);
      setProfile(data.user);
      toast.success('Login successful!');

      // Redirect based on role
      if (data.user.role === 'admin') {
        navigate('/dashboard');
      } else {
        navigate('/');
        window.location.reload(); // ✅ Force refresh after redirect to homepage
      }
    } else {
      toast.error(data.message || 'Login failed. Please try again.');
    }
  } catch (error) {
    console.error('Error during Login: ', error.message);
    toast.error('Login failed. Please check your credentials.');
  } finally {
    setLoading(false);
    setEmail('');
    setPassword('');
    setRole('');
  }
};


  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('/images/bg-gif.gif')`,
        backgroundColor: 'rgba(240,248,255, 0.9)',
        backgroundBlendMode: 'lighten',
      }}
    >
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-md rounded-lg mx-auto mt-16 p-8">
        <form onSubmit={handleLogin}>
          <div className="font-semibold text-xl items-center text-center">
            ACCU <span className="text-blue-500">Design</span>
          </div>
          <h1 className="text-xl font-semibold mb-6 text-center">Login</h1>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-2 mb-2 border rounded-md"
            required
          >
            <option value="">Select Role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <div className="mb-4">
            <input
              type="email"
              placeholder="Enter Your E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              placeholder="Enter Your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>

          <p className="text-center text-gray-500 mb-4">
            New User?{' '}
            <Link className="text-blue-500" to="/register">
              Register Now
            </Link>
          </p>

          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? 'bg-blue-300' : 'bg-blue-500'
            } text-white font-semibold hover:bg-blue-700 duration-300 px-4 py-2 rounded-md`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
