import React from 'react'

const loading = () => {
    return (
        <div className="min-h-screen p-6 animate-pulse">

            {/* Navbar Skeleton */}
            <div className="flex justify-between items-center mb-10">
                <div className="h-10 w-32 bg-gray-300 rounded"></div>
                <div className="flex gap-4">
                    <div className="h-8 w-20 bg-gray-300 rounded"></div>
                    <div className="h-8 w-20 bg-gray-300 rounded"></div>
                    <div className="h-8 w-20 bg-gray-300 rounded"></div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="space-y-4 mb-10">
                <div className="h-8 w-1/2 bg-gray-300 rounded"></div>
                <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
                <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
            </div>

            {/* Card Grid */}
            <div className="grid md:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="p-4 border rounded-xl space-y-4">
                        <div className="h-40 bg-gray-300 rounded"></div>
                        <div className="h-5 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default loading