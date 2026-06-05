import React from "react";

import { Link } from "react-router-dom";
import { ShieldCheck, Wifi, BedDouble, Utensils } from "lucide-react";

const About = () => {
  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">About Three Star Hostel</h1>
          <p className="text-lg max-w-3xl mx-auto">
            Providing safe, comfortable, and affordable accommodation for
            students in Mianwali.
          </p>
        </div>
      </section>

      {/* About Hostel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200"
              alt="Hostel"
              className="rounded-2xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Welcome to Three Star Hostel
            </h2>

            <p className="text-gray-600 leading-8 mb-4">
              Three Star Hostel is dedicated to providing students with a
              comfortable and secure environment where they can focus on their
              education and personal growth.
            </p>

            <p className="text-gray-600 leading-8">
              Located in Mianwali, our hostel offers modern rooms, high-speed
              internet, hygienic food services, and a friendly atmosphere that
              feels like home.
            </p>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-7">
              To provide affordable, safe, and quality accommodation for
              students while creating a supportive environment that promotes
              academic success and personal development.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-7">
              To become the most trusted student accommodation provider in
              Mianwali by offering excellent facilities, security, and student
              satisfaction.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
              <Wifi className="mx-auto mb-4 text-blue-600" size={40} />
              <h3 className="font-bold text-xl mb-2">Free WiFi</h3>
              <p className="text-gray-600">
                High-speed internet available 24/7.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
              <ShieldCheck className="mx-auto mb-4 text-blue-600" size={40} />
              <h3 className="font-bold text-xl mb-2">24/7 Security</h3>
              <p className="text-gray-600">
                Secure and monitored hostel environment.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
              <BedDouble className="mx-auto mb-4 text-blue-600" size={40} />
              <h3 className="font-bold text-xl mb-2">Comfortable Rooms</h3>
              <p className="text-gray-600">
                Clean and fully furnished rooms.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
              <Utensils className="mx-auto mb-4 text-blue-600" size={40} />
              <h3 className="font-bold text-xl mb-2">Mess Facility</h3>
              <p className="text-gray-600">
                Fresh and hygienic meals every day.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-5xl font-bold">200+</h3>
            <p className="mt-2">Students</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">80+</h3>
            <p className="mt-2">Rooms</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">24/7</h3>
            <p className="mt-2">Security</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">100%</h3>
            <p className="mt-2">Satisfaction</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-4">
            Join Three Star Hostel Today
          </h2>

          <p className="text-gray-600 mb-8">
            Experience comfortable living, modern facilities, and a secure
            environment in Mianwali.
          </p>

                <Link
  to="/rooms"
  className="inline-block bg-purple-500 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition"
>
  Book Room
</Link>

        </div>
      </section>

    </div>
  );
};

export default About;