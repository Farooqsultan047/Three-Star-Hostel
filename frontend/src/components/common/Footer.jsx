import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-16">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h2 className="text-3xl font-bold text-emerald-400 mb-4">
              Three Star Hostel
            </h2>

            <p className="text-slate-300 leading-7">
              Three Star Hostel provides safe, comfortable and affordable
              accommodation for students in Mianwali. We focus on creating
              a secure and peaceful environment for learning and personal growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-400 mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-300">

              <li>
                <a
                  href="/home"
                  className="hover:text-emerald-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="hover:text-emerald-400 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="/rooms"
                  className="hover:text-emerald-400 transition"
                >
                  Rooms
                </a>
              </li>

              <li>
                <a
                  href="/facilities"
                  className="hover:text-emerald-400 transition"
                >
                  Facilities
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="hover:text-emerald-400 transition"
                >
                  Contact Us
                </a>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-400 mb-4">
              Contact Information
            </h3>

            <div className="space-y-4 text-slate-300">

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 text-emerald-400" size={18} />
                <span>Mianwali, Punjab, Pakistan</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-emerald-400" size={18} />
                <span>0312-1421989</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-emerald-400" size={18} />
                <span>farooqsultan047@gmail.com</span>
              </div>

            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-400 mb-4">
              Follow Us
            </h3>

            <p className="text-slate-300 mb-5">
              Stay connected with us on social media for updates and hostel news.
            </p>

            <div className="flex gap-4">

              <a
                href="#"
                className="bg-emerald-600 hover:bg-emerald-700 transition p-3 rounded-full"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="bg-emerald-600 hover:bg-emerald-700 transition p-3 rounded-full"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="bg-emerald-600 hover:bg-emerald-700 transition p-3 rounded-full"
              >
                <FaLinkedinIn size={18} />
              </a>

            </div>
          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">

          <p className="text-slate-400 text-sm text-center md:text-left">
            © 2026 Three Star Hostel. All Rights Reserved.
          </p>

          <p className="text-slate-400 text-sm text-center md:text-right">
            Developed by Farooq Sultan
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;