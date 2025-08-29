import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const changePhotoHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setPhoto(null);
      setPhotoPreview('');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !role) {
      toast.error('Please fill all required fields');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('phone', phone);
    formData.append('role', role);
    if (photo) formData.append('photo', photo);

    setLoading(true);
    try {
      const { data } = await axios.post('http://localhost:4000/api/user/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      console.log('Registration response:', data);

      if (data.success) {
        toast.success('Registration successful! Redirecting...');
        setTimeout(() => {
          navigate('/login');
          window.location.reload(); // ✅ Ensures state resets
        }, 1000);
      } else {
        toast.error(data.message || 'Registration failed.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(error?.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
      setName('');
      setEmail('');
      setPassword('');
      setPhone('');
      setRole('');
      setPhoto(null);
      setPhotoPreview('');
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
        <form onSubmit={handleRegister}>
          <div className="font-semibold text-xl text-center mb-2">
            ACCU <span className="text-blue-500">Library</span>
          </div>
          <h1 className="text-xl font-semibold mb-6 text-center">Register</h1>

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

          <input
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded-md mb-3"
            required
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded-md mb-3"
            required
          />

          <input
            type="password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded-md mb-3"
            required
          />

          <input
            type="number"
            placeholder="Enter Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-2 border rounded-md mb-4"
          />

          <div className="flex items-center mb-4">
            <div className="photo w-20 h-20 rounded-md overflow-hidden mr-4 border">
              {photoPreview ? (
                <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">No Image</span>
                </div>
              )}
            </div>
            <input
              type="file"
              onChange={changePhotoHandler}
              className="w-full p-2 border rounded-md"
            />
          </div>

          <p className="text-center text-gray-500 mb-4">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-500 font-medium">Login Now</Link>
          </p>

          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? 'bg-blue-300' : 'bg-blue-500'
            } text-white font-semibold hover:bg-blue-700 duration-300 px-4 py-2 rounded-md`}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
