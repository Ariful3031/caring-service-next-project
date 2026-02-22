"use client";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const quickLinks = ["About Us", "Services", "Our Team", "Pricing", "Contact"];

const usefulLinks = [
  "Privacy Policy",
  "Terms and Conditions",
  "Disclaimer",
  "Support",
  "FAQ",
];

export default function Footer() {
  return (
    <footer className="bg-[#c6dde0] text-gray-700 transition duration-300">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

        {/* Logo Section */}
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-pink-500 text-white p-4 rounded-2xl text-2xl">
              👶
            </div>
            <div>
              <h2 className="text-2xl font-bold text-pink-500">
                Baby Care
              </h2>
              <p className="text-sm tracking-widest">
                Home Service
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="mt-4 space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <FaPhone className="text-pink-500" />
              +8801739-508350
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope className="text-pink-500" />
              shebahubbd@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-pink-500" />
              Baridhara, Dhaka 1229
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-purple-600 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link, i) => (
              <li
                key={i}
                className="hover:text-pink-500 cursor-pointer transition"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-bold text-purple-600 mb-4">
            Useful Links
          </h3>
          <ul className="space-y-2">
            {usefulLinks.map((link, i) => (
              <li
                key={i}
                className="hover:text-pink-500 cursor-pointer transition"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-bold text-purple-600 mb-4">
            Our Social Media
          </h3>
          <p className="text-sm mb-6">
            Follow us on social media for updates.
          </p>

          <div className="flex gap-4">
            {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="bg-pink-500 text-white p-3 rounded-full hover:scale-110 transition-transform duration-200 cursor-pointer"
                >
                  <Icon size={18} />
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="text-center py-4 border-t border-gray-300 text-sm">
        © {new Date().getFullYear()} Baby Care. All rights reserved.
      </div>
    </footer>
  );
}