import React from "react";
import { Link } from "react-router-dom";
const Home = () => {
return ( <div>
{/* Hero Section */}
<section
className="relative h-[90vh] bg-cover bg-center"
style={{
backgroundImage:
"url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
}}
> <div className="absolute inset-0 bg-black/60"></div>

```
    <div className="relative z-10 flex h-full items-center justify-center text-center px-4">
      <div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Three Star Hostel
        </h1>

        <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Comfortable, Secure and Affordable Student Accommodation in
          Mianwali.
        </p>

        <Link
  to="/rooms"
  className="inline-block bg-purple-500 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition"
>
  Book Room
</Link>
      </div>
    </div>
  </section>

  {/* About Section */}
  <section className="py-20 px-6 max-w-7xl mx-auto">
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <img
        src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5"
        alt="Hostel"
        className="rounded-2xl shadow-lg"
      />

      <div>
        <h2 className="text-4xl font-bold mb-5">
          Welcome to Three Star Hostel
        </h2>

        <p className="text-gray-600 leading-8">
          Three Star Hostel provides students with a safe, clean and
          comfortable living environment. Our mission is to provide quality
          accommodation with modern facilities at affordable prices in
          Mianwali.
        </p>
      </div>
    </div>
  </section>

  {/* Facilities */}
  <section className="bg-gray-100 py-20">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Facilities
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-xl mb-3">WiFi</h3>
          <p>High-speed internet available 24/7.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-xl mb-3">Security</h3>
          <p>24/7 security monitoring and safe environment.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-xl mb-3">Mess Facility</h3>
          <p>Healthy and hygienic meals for students.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-xl mb-3">Study Area</h3>
          <p>Quiet study rooms for academic excellence.</p>
        </div>
      </div>
    </div>
  </section>

  {/* Rooms */}
  <section className="py-20 px-6 max-w-7xl mx-auto">
    <h2 className="text-4xl font-bold text-center mb-12">
      Our Rooms
    </h2>

    <div className="grid md:grid-cols-3 gap-8">
      <div className="bg-white rounded-xl overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
          alt=""
        />
        <div className="p-5">
          <h3 className="text-2xl font-bold">Single Room</h3>
          <p className="text-gray-600 mt-2">
            Comfortable room for one student.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
          alt=""
        />
        <div className="p-5">
          <h3 className="text-2xl font-bold">Double Sharing</h3>
          <p className="text-gray-600 mt-2">
            Affordable room with modern facilities.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
          alt=""
        />
        <div className="p-5">
          <h3 className="text-2xl font-bold">Family Room</h3>
          <p className="text-gray-600 mt-2">
            Spacious and comfortable accommodation.
          </p>
        </div>
      </div>
    </div>
  </section>

  {/* Stats */}
  <section className="bg-blue-600 text-white py-20">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">
      <div>
        <h3 className="text-5xl font-bold">200+</h3>
        <p>Students</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold">80+</h3>
        <p>Rooms</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold">24/7</h3>
        <p>Security</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold">100%</h3>
        <p>Satisfaction</p>
      </div>
    </div>
  </section>

  {/* Contact CTA */}
  <section className="py-20 text-center px-6">
    <h2 className="text-4xl font-bold mb-5">
      Looking For A Comfortable Hostel?
    </h2>

    <p className="text-gray-600 mb-8">
      Contact Three Star Hostel Mianwali today and reserve your room.
    </p>

    <Link
  to="/contact"
  className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg transition"
>
  Contact Us
</Link>
  </section>
</div>


);
};

export default Home;
