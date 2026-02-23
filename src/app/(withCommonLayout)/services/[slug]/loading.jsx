import React from "react";

const loading = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 animate-pulse">

                {/* Top Section */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Image Skeleton */}
                    <div className="w-full h-[300px] sm:h-[450px] bg-gray-300 rounded-2xl"></div>

                    {/* Details Skeleton */}
                    <div className="space-y-4">
                        <div className="h-8 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-300 rounded w-full"></div>
                        <div className="h-4 bg-gray-300 rounded w-5/6"></div>

                        {/* Info rows */}
                        <div className="space-y-2 mt-4">
                            <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                        </div>

                        {/* Button */}
                        <div className="h-10 bg-gray-300 rounded w-32"></div>
                    </div>
                </div>

                {/* Service Includes */}
                <div className="mt-16">
                    <div className="h-6 bg-gray-300 rounded w-48 mb-6"></div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {Array(3).fill(0).map((_, index) => (
                            <div
                                key={index}
                                className="h-24 bg-gray-300 rounded-xl"
                            ></div>
                        ))}
                    </div>
                </div>

                {/* Process */}
                <div className="mt-16">
                    <div className="h-6 bg-gray-300 rounded w-56 mb-6"></div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {Array(4).fill(0).map((_, index) => (
                            <div
                                key={index}
                                className="h-20 bg-gray-300 rounded-xl"
                            ></div>
                        ))}
                    </div>
                </div>

                {/* FAQ */}
                <div className="mt-16">
                    <div className="h-6 bg-gray-300 rounded w-64 mb-6"></div>

                    <div className="space-y-4">
                        {Array(3).fill(0).map((_, index) => (
                            <div
                                key={index}
                                className="h-16 bg-gray-300 rounded-xl"
                            ></div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default loading;