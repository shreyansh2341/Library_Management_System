import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const UpdateBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    author: '',
    category: '',
    availability: 'Available',
    stock: '',
    baseCharge: '',
    chargePerDay: '',
  });

  const [bookImage, setBookImage] = useState(null);
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await axios.get(`http://localhost:4000/api/books/single-book/${id}`, {
          withCredentials: true,
        });

        const book = data.book;
        setForm({
          title: book.title || '',
          author: book.authors?.[0] || '',
          category: book.category || '',
          availability: book.status || 'Available',
          stock: book.stock || '',
          baseCharge: book.baseCharge || '',
          chargePerDay: book.chargePerDay || '',
        });
        setImageUrl(book.bookImage?.url);
      } catch (error) {
        toast.error('Failed to fetch book.');
      }
    };

    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('author', form.author);
    formData.append('category', form.category);
    formData.append('availability', form.availability);
    formData.append('stock', form.stock);
    formData.append('baseCharge', form.baseCharge);
    formData.append('chargePerDay', form.chargePerDay);

    if (bookImage) {
      formData.append('bookImage', bookImage);
    }

    try {
      await axios.put(
        `http://localhost:4000/api/books/update-book/${id}`,
        formData,
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      toast.success('Book updated successfully!');
      navigate('/all-books');
    } catch (error) {
      toast.error('Error updating book.');
      console.error(error);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Update Book</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Book Title"
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author"
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="w-full p-2 border rounded"
        />

        <select
          name="availability"
          value={form.availability}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="Available">Available</option>
          <option value="Borrowed">Borrowed</option>
        </select>

        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          placeholder="Number of Books Available"
          className="w-full p-2 border rounded"
        />

        <input
          type="number"
          name="baseCharge"
          value={form.baseCharge}
          onChange={handleChange}
          placeholder="Base Price (₹)"
          className="w-full p-2 border rounded"
        />

        <input
          type="number"
          name="chargePerDay"
          value={form.chargePerDay}
          onChange={handleChange}
          placeholder="Charge per Extra Day (₹)"
          className="w-full p-2 border rounded"
        />

        {imageUrl && (
          <div>
            <p className="font-semibold mb-1">Current Book Image:</p>
            <img
              src={imageUrl}
              alt="Current Book"
              className="w-full h-64 object-cover rounded border"
            />
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setBookImage(e.target.files[0])}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Update Book
        </button>
      </form>
    </div>
  );
};

export default UpdateBook;
