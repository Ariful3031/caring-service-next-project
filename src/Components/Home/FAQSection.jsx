"use client"
import { useState } from "react";

const faqs = [
    {
        question: "How do I book a caregiver?",
        answer:
            "You can book a caregiver by visiting the booking page, selecting a service, choosing a caregiver, and completing the payment process.",
    },
    {
        question: "What safety measures do you have in place?",
        answer:
            "All caregivers are thoroughly vetted, background-checked, and trained to ensure high-quality and safe service.",
    },
    {
        question: "How are your caregivers vetted?",
        answer:
            "Caregivers go through background checks, skill assessments, and interview processes before being approved.",
    },
    {
        question: "What if I need to cancel a booking?",
        answer:
            "You can cancel up to 24 hours before the scheduled time without a penalty. After that, a small fee may apply.",
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="max-w-4xl mx-auto px-4 pb-10">
            <h2 className="heading-title mb-4 md:mb-6">
                Frequently Asked Questions
            </h2>

            <div className="border-t border-gray-200">
                {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200">
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full flex justify-between items-center py-4 text-left"
                        >
                            <span className="text-blue-600 font-medium">{faq.question}</span>
                            <span className="text-gray-500">
                                {openIndex === index ? "▴" : "▾"}
                            </span>
                        </button>

                        {openIndex === index && (
                            <div className="pb-4 text-gray-600 text-sm md:text-base">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}