'use client'

import React, { useState } from 'react'
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import ContactForm from '../ContactComponent/ContactForm';

const BookNowButton = () => {
    const [openModal, setOpenModal] = useState(false);

    return (
        <div>
            <button
                onClick={() => setOpenModal(true)}
                className="btn-gradient"
            >
                Book Now
            </button>

            {openModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative">

                        {/* Close */}
                        <button
                            onClick={() => setOpenModal(false)}
                            className="absolute top-3 right-3 text-gray-600 hover:text-red-500"
                        >
                            <FaTimes size={20} />
                        </button>

                        {/* Contact Form */}
                        <ContactForm></ContactForm>
                    </div>
                </div>
            )}
        </div>
    )
}

export default BookNowButton