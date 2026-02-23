import React from "react";


const Loading = () => {
    return (
        <section className="pb-16 bg-gray-100">
            <div className="mx-auto px-6">
                <h1 className="heading-title animate-pulse bg-gray-300 h-8 w-64 rounded"></h1>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {Array(6).fill(0).map((_, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-lg p-4 animate-pulse">
                            {/* Image Skeleton */}
                            <div className="w-full h-56 bg-gray-300 rounded-xl"></div>

                            <div className="p-4 space-y-3">
                                {/* Title Skeleton */}
                                <div className="h-6 bg-gray-300 rounded w-3/4"></div>

                                {/* Description Skeleton */}
                                <div className="h-4 bg-gray-300 rounded w-full"></div>
                                <div className="h-4 bg-gray-300 rounded w-5/6"></div>

                                {/* Button Skeleton */}
                                <div className="h-10 bg-gray-300 rounded w-32"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Loading;