import React from 'react'
import ClockImage from '../../assests/chooseImage/clock.png';
import DoctorImage from '../../assests/chooseImage/doctor-1-1.png';
import LifeImage from '../../assests/chooseImage/life-insurance_9879451.png';
import PriceImage from '../../assests/chooseImage/price-tag.png';
import Image from 'next/image';

const WhyChoose = () => {
    const demoChooseData = [
        { id: "1", image: ClockImage, title: "24/7 Service" },
        { id: "2", image: DoctorImage, title: "Experienced and Dedicated Health Professionals" },
        { id: "3", image: LifeImage, title: "Transparent Pricing" },
        { id: "4", image: PriceImage, title: "Personalized Care Plans" },
    ]

    return (
        <div>
            <h1 className='heading-title'>The Benefits of Choosing Us</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center">
                {
                    demoChooseData?.map((data) => (
                        <div
                            key={data?.id}
                            className=" w-92 sm:w-80 md:w-76 lg:w-72 text-center flex flex-col items-center border shadow-xl hover:shadow-2xl border-gray-300 rounded-xl py-2"
                        >
                            <div className="w-36 h-36">
                                <Image
                                    src={data?.image}
                                    className='w-full h-full rounded-full object-cover'
                                    alt={data?.title}
                                />
                            </div>
                            <h3 className='text-center mt-2'>{data?.title}</h3>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default WhyChoose