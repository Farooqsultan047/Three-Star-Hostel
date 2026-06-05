import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

function ContactSection() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-blue-300 text-white py-20">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-lg">
            Get in touch with Three Star Hostel Mianwali
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">

            <h2 className="text-3xl font-bold mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Phone className="text-blue-300" size={28} />
                <div>
                  <h3 className="font-semibold">Phone / WhatsApp</h3>
                  <p className="text-gray-600">03121421989</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-blue-300" size={28} />
                <div>
                  <h3 className="font-semibold">Email Address</h3>
                  <p className="text-gray-600">
                    farooqsultan047@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-blue-300" size={28} />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-gray-600">
                    Three Star Hostel, Mianwali, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="text-blue-300" size={28} />
                <div>
                  <h3 className="font-semibold">Availability</h3>
                  <p className="text-gray-600">
                    24/7 Support Available
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">

            <h2 className="text-3xl font-bold mb-8">
              Send Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg p-3 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-3 outline-none focus:border-blue-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-3 outline-none focus:border-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border rounded-lg p-3 outline-none focus:border-blue-500"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-300 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <iframe
            title="Location Map"
            src="https://www.google.com/maps?q=Mianwali,Pakistan&output=embed"
            className="w-full h-[400px] rounded-xl"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </div>
  );
}

export default ContactSection;