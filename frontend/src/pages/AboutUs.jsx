import React from 'react';

const AboutUs = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="bg-blue-100 py-16 text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">About Library Hub</h1>
        <p className="max-w-2xl mx-auto text-lg text-blue-700">
          Empowering readers with seamless access to books and knowledge, anytime, anywhere.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto py-12 px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img
            src="/about-library.jpg"
            alt="Library Hub"
            className="rounded-lg shadow-lg w-full h-80 object-cover"
          />
          <div>
            <h2 className="text-2xl font-bold text-blue-800 mb-4">Who We Are</h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Library Hub is a modern digital platform designed to simplify library management and enhance the reading experience. Whether you're a student, teacher, or a passionate reader — we aim to give you a reliable and easy way to explore, borrow, and manage books.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We believe libraries are a gateway to knowledge. That’s why we’ve built a system that supports both readers and administrators, offering a user-friendly dashboard, book search, borrowing tracking, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-12">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-blue-800 mb-10">Our Vision & Mission</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Our Vision</h3>
              <p className="text-gray-700">
                To revolutionize the way libraries connect with readers — making book access fast, personalized, and inclusive for all.
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Our Mission</h3>
              <p className="text-gray-700">
                To provide a smart, digital-first library solution that makes discovering, borrowing, and managing books effortless for every user.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team (Optional) */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-10">Meet the Team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          {[
            { name: 'Shreyansh Rai', role: 'Developer', img: '/user-avatar.png' },
            { name: 'Shiv Nath Dwivedi', role: 'UI Designer', img: '/user-avatar.png' },
          ].map((member, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6">
              <img
                src={member.img}
                alt={member.name}
                className="w-24 h-24 mx-auto mb-4 rounded-full object-cover border-4 border-blue-200"
              />
              <h3 className="text-lg font-semibold text-blue-700">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
