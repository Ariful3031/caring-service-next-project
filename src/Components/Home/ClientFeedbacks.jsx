import React from 'react'

const ClientFeedbacks = () => {

    const feedbacks = [
        {
            id: 1,
            rating: 5,
            message:
                "Our Caregiver was extremely supportive during our crisis time. The organization has been a great support and worked just like a family. I am grateful for their service, care and assistance.",
            name: "Sathi Eshaque",
            role: "Carer for Father",
            avatarColor: "bg-yellow-200",
        },
        {
            id: 2,
            rating: 4,
            message:
                "Amazing service and professional care. They really helped my family during tough times. Highly recommended.",
            name: "John Doe",
            role: "Carer",
            avatarColor: "bg-blue-200",
        },
        {
            id: 3,
            rating: 5,
            message:
                "Amazing service and professional care. They really helped my family during tough times. Highly recommended.",
            name: "Ariful Islam",
            role: "Carer",
            avatarColor: "bg-blue-200",
        },
    ];
    return (
        <div className="">
            <h1 className='heading-title mb-6'>What Our Clients’ Say About Us?</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {feedbacks?.map((feedback) => (
                    <div
                        key={feedback.id}
                        className="relative bg-white border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-lg transition"
                    >
                        {/* Stars */}
                        <div className="flex text-yellow-400 text-xl">
                            {"★".repeat(feedback.rating)}
                        </div>

                        {/* Message */}
                        <p className="text-gray-600 mt-2 text-sm sm:text-base">
                            {feedback.message}
                        </p>

                        {/* Bottom Section */}
                        <div className="flex items-center mt-5">
                            <div
                                className={`w-12 h-12 rounded-full ${feedback.avatarColor} flex items-center justify-center`}
                            >
                                <span className="text-gray-600 text-xl">👤</span>
                            </div>

                            <div className="ml-3">
                                <h3 className="font-semibold text-gray-800">{feedback.name}</h3>
                                <p className="text-gray-500 text-sm">{feedback.role}</p>
                            </div>
                        </div>

                        {/* Quote Icon (Right Bottom) */}
                        <p className="absolute -bottom-5 right-3 text-blue-200 text-7xl">
                            ”
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ClientFeedbacks