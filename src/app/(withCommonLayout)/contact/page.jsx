"use client";

import ContactForm from "@/Components/ContactComponent/ContactForm";
import { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {


  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

        {/* LEFT SIDE */}
        <div>
          <p className="text-teal-500 font-semibold">Contact Us</p>
          <h2 className="text-4xl font-bold mt-2 ">
            Get in Touch with Us!
          </h2>

          <p className="mt-4 text-gray-600 ">
            কোনো প্রশ্ন আছে বা সেবা বুক করতে চান? নিচের ফর্মটি পূরণ করুন অথবা সরাসরি আমাদের সাথে যোগাযোগ করুন।
          </p>

          <div className="mt-8 space-y-6">

            <div className="flex items-start gap-4">
              <FaWhatsapp className="text-teal-500 text-xl mt-1" />
              <div>
                <h4 className="font-semibold ">Whatsapp</h4>
                <p className="text-gray-600 ">
                  01709-605854
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-teal-500 text-xl mt-1" />
              <div>
                <h4 className="font-semibold ">Number</h4>
                <p className="text-gray-600 ">
                  01611-816694
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-teal-500 text-xl mt-1" />
              <div>
                <h4 className="font-semibold ">Location</h4>
                <p className="text-gray-600 ">
                  খ-৪৭, বনানী বাজার, হোসেন মার্কেট, উত্তর বাড্ডা, ঢাকা ১২১২
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-white  p-8 rounded-lg shadow-lg">
          <ContactForm></ContactForm>
        </div>
      </div>
    </section>
  );
}