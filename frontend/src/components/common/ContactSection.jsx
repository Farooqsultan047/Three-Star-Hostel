import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Message Sent Successfully ✅");

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Hero */}
      <section className="bg-emerald-600 text-white py-20">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold mb-4">
            Contact Us
          </h1>

          <p className="text-lg">
            Get in touch with Three Star Hostel Mianwali
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">

            <h2 className="text-3xl font-bold mb-8 text-emerald-600">
              Contact Information
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Phone className="text-emerald-600" size={28} />

                <div>
                  <h3 className="font-semibold">
                    Phone / WhatsApp
                  </h3>

                  <p className="text-gray-600">
                    03121421989
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-emerald-600" size={28} />

                <div>
                  <h3 className="font-semibold">
                    Email Address
                  </h3>

                  <p className="text-gray-600">
                    farooqsultan047@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-emerald-600" size={28} />

                <div>
                  <h3 className="font-semibold">
                    Location
                  </h3>

                  <p className="text-gray-600">
                    Three Star Hostel, Mianwali, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="text-emerald-600" size={28} />

                <div>
                  <h3 className="font-semibold">
                    Availability
                  </h3>

                  <p className="text-gray-600">
                    24/7 Support Available
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">

            <h2 className="text-3xl font-bold mb-8 text-emerald-600">
              Send Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 outline-none focus:border-emerald-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 outline-none focus:border-emerald-500"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 outline-none focus:border-emerald-500"
              />

              <textarea
                rows="5"
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 outline-none focus:border-emerald-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 text-white py-3 rounded-xl hover:bg-emerald-700 transition font-semibold"
              >
                {loading
                  ? "Sending..."
                  : "Send Message"}
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* Map */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-3xl shadow-lg p-4">
          <iframe
            title="Location Map"
            src="https://www.google.com/maps?q=Mianwali,Pakistan&output=embed"
            className="w-full h-[450px] rounded-2xl"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>

    </div>
  );
}

export default ContactSection;