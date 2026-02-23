import React from 'react'

const loading = () => {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto px-6 py-10 animate-pulse">

                {/* Hero Section */}
                <div className="h-10 bg-gray-300 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2 mb-6"></div>

                <div className="h-56 bg-gray-300 rounded-xl"></div>

                {/* Cards Section */}
                <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {Array(6).fill(0).map((_, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md p-4 space-y-3"
                        >
                            <div className="h-40 bg-gray-300 rounded-xl"></div>
                            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default loading