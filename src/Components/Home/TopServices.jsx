import { servicesData } from '@/app/(withCommonLayout)/services/page'
import Link from 'next/link';
import React from 'react'
import ServiceCard from '../ServicesComponent/ServiceCard';


const TopServices = () => {
    const topServicesData = servicesData;
    return (
        <section className=" bg-gray-100">
            <div className="mx-auto px-6">
                <h1 className="heading-title mb-6 md:mb-10">আমাদের সেবা সমূহ:</h1>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {topServicesData.map((service) => (
                        <ServiceCard key={service?.id} service={service}></ServiceCard>
                    ))}
                </div>
                {/* <button>Show more</button> */}
                <div className="text-center mt-4">
                    <Link
                        href={`/services`}
                        className="btn-gradient"
                    >
                        Show more Services
                    </Link>
                </div>

            </div>
        </section>
    )
}

export default TopServices