import React from 'react'
import Image from "next/image";
import Link from 'next/link';

const ServiceCard = ({service}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
      <Image
        src={service?.image}
        alt={service?.title}
        width={400}
        height={250}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-bold ">
          {service?.title}
        </h3>

        <p className="text-gray-600 mt-2">
          {service?.shortDesc}
        </p>

        <Link
          href={`/services/${service?.slug}`}
          className="btn-gradient mt-3"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default ServiceCard