import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CreateBook = () => {
  const [title, setTitle] = useState('');
  const [baseCharge, setBaseCharge] = useState('');
  const [chargePerDay, setChargePerDay] = useState('');

  const [authors, setAuthors] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState('');
  const [bookImage, setBookImage] = useState(null);
  const [bookImagePreview, setBookImagePreview] = useState('');
  const navigate = useNavigate();

  const changePhotoHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBookImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setBookImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setBookImage(null);
      setBookImagePreview('');
    }
  };

  const handleCreateBook = async (e) => {
    e.preventDefault();
    if (!title || !authors.trim() || stock === '') {
      toast.error('Please enter all required fields');
      return;
    }

    const authorList = authors.split(',').map(name => name.trim()).filter(Boolean);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('authors', JSON.stringify(authorList));
    formData.append('category', category);
    formData.append('description', description);
    formData.append('stock', stock);
    formData.append('baseCharge', baseCharge);
    formData.append('chargePerDay', chargePerDay);

    if (bookImage) formData.append('bookImage', bookImage);

    try {
      const { data } = await axios.post('http://localhost:4000/api/books/create', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      });

      toast.success('Book created successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error during book creation:', error.response?.data || error.message);
      toast.error(error?.response?.data?.message || 'Failed to create book');
    }

    setTitle('');
    setAuthors('');
    setCategory('');
    setDescription('');
    setStock('');
    setBookImage(null);
    setBookImagePreview('');
  };

  return (
    <div className='bg-gray-100 min-h-screen flex items-center justify-center'>
      <div className='w-full max-w-md bg-white shadow-md rounded-lg mx-auto mt-16 p-8'>
        <form onSubmit={handleCreateBook}>
          <div className='font-semibold text-xl text-center mb-4'>
            Library <span className='text-blue-500'>Manager</span>
          </div>

          <input type='text' placeholder='Book Title' value={title} onChange={e => setTitle(e.target.value)} className='w-full p-2 border rounded-md mb-4' required />
          <input type='text' placeholder='Author(s), comma separated' value={authors} onChange={e => setAuthors(e.target.value)} className='w-full p-2 border rounded-md mb-4' required />
          <input type='text' placeholder='Category' value={category} onChange={e => setCategory(e.target.value)} className='w-full p-2 border rounded-md mb-4' />
          <input type='number' placeholder='Number of Books Available' value={stock} onChange={e => setStock(e.target.value)} className='w-full p-2 border rounded-md mb-4' required />
          <input
            type='number'
            placeholder='Base Borrowing Charge'
            value={baseCharge}
            onChange={e => setBaseCharge(e.target.value)}
            className='w-full p-2 border rounded-md mb-4'
            required
          />
          <input
            type='number'
            placeholder='Charge Per Extra Day'
            value={chargePerDay}
            onChange={e => setChargePerDay(e.target.value)}
            className='w-full p-2 border rounded-md mb-4'
            required
          />


          <div className='flex items-center mb-4'>
            <div className='photo w-20 h-20 rounded-md overflow-hidden mr-4'>
              {bookImagePreview ? (
                <img src={bookImagePreview} alt='Preview' className='w-full h-full object-cover' />
              ) : (
                <div className='w-full h-full bg-gray-200 flex items-center justify-center'>
                  <span className='text-gray-500'>No Image</span>
                </div>
              )}
            </div>
            <input type='file' onChange={changePhotoHandler} className='w-full p-2 border rounded-md' />
          </div>

          <textarea placeholder='Description' value={description} onChange={e => setDescription(e.target.value)} className='w-full h-[20vh] p-2 border rounded-md mb-4' />

          <button type='submit' className='w-full bg-blue-500 text-white font-semibold hover:bg-blue-700 duration-300 px-4 py-2 rounded-md'>
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBook;
