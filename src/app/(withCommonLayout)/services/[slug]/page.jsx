import Image from "next/image";
import { notFound } from "next/navigation";
import { servicesData } from "../page";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import BookNowButton from "@/Components/ServicesComponent/BookNowButton";

const ServiceDetails = async ({ params }) => {
    const { slug } = await params;
    const service = servicesData.find(
        (item) => item.slug === slug
    );


    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <FaStar key={`full-${i}`} className="text-yellow-400" />
            );
        }

        if (hasHalfStar) {
            stars.push(
                <FaStarHalfAlt key="half" className="text-yellow-400" />
            );
        }

        for (let i = 0; i < emptyStars; i++) {
            stars.push(
                <FaRegStar key={`empty-${i}`} className="text-yellow-400" />
            );
        }

        return stars;
    };



    if (!service) return notFound();

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top Section */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT IMAGE */}
                    <div>
                        <Image
                            src={service.image}
                            alt={service.title}
                            width={600}
                            height={500}
                            className="rounded-2xl shadow-xl w-full h-[300px] sm:h-[450px] object-cover"
                        />
                    </div>

                    {/* RIGHT DETAILS */}
                    <div>
                        <h1 className="text-4xl font-bold mb-4">
                            {service.title}
                        </h1>

                        <p className="text-gray-600 mb-6">
                            {service.longDescription}
                        </p>

                        <div className="space-y-3 mb-6">
                            <p><strong>Price:</strong> {service.price}</p>
                            <p><strong>Duration:</strong> {service.duration}</p>
                            <p><strong>Availability:</strong> {service.availability}</p>
                            <p><strong>Caregiver Type:</strong> {service.caregiverType}</p>
                            <p><strong>Experience:</strong> {service.experienceYears}</p>
                            <div className="flex items-center gap-3">
                                <div className="flex">
                                    {renderStars(service.rating)}
                                </div>
                                <span className="text-gray-600">
                                    {service.rating} ({service.totalReviews} Reviews)
                                </span>
                            </div>
                        </div>

                        <div className="">
                            <BookNowButton></BookNowButton>
                        </div>
                    </div>
                </div>

                {/* Service Includes */}
                <div className="mt-16">
                    <h2 className="text-3xl font-bold mb-6">Service Includes</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {service.serviceIncludes.map((item, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Process */}
                <div className="mt-16">
                    <h2 className="text-3xl font-bold mb-6">How It Works</h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {service.serviceProcess.map((step, index) => (
                            <div key={index} className="bg-teal-100 p-6 rounded-xl text-center">
                                <p className="font-semibold">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* FAQ */}
                <div className="mt-16">
                    <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {service.faq.map((item, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow">
                                <h4 className="font-semibold">{item.question}</h4>
                                <p className="text-gray-600 mt-2">{item.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ServiceDetails;