import React from 'react'
import ClockImage from '../../assests/CareJourney/Choose-your-Personalized-Care-Packages.webp';
import DoctorImage from '../../assests/CareJourney/Get-Your-Free-Consultation.webp';
import LifeImage from '../../assests/CareJourney/Start-Your-Caregiving-Journey.webp';
import Image from 'next/image';


const CareJourney = () => {

  const demoCareData = [
    {
      id: "1",
      image: DoctorImage,
      title: "Get Your Free Consultation",
      description: "Consultation: Contact us at 01711-582402 or mail us at caregivershubbd@gmail.com",
    },
    {
      id: "2",
      image: ClockImage,
      title: "Choose Your Personalized Care Package",
      description: "Our trained care consultants will work with you to build a personalized care plan.",
    },
    {
      id: "3",
      image: LifeImage,
      title: "Start Your Care Journey",
      description: "After setting up your personal Caregiver Schedule and Care plan, your loved ones will receive optimal care and support",
    },
  ]
  return (
    <div>
      <h1 className="heading-title mb-4 md:mb-5">👉 আপনার কেয়ার যাত্রা শুরু করার ৩টি সহজ ধাপ 👍</h1>
      <h1 className="heading-subtitle mb-4 md:mb-5">আমাদের সহজ তিন ধাপের প্রক্রিয়ায় কেয়ার সেবা নিন। দ্রুত, নিরাপদ এবং বিশ্বাসযোগ্য সেবা এখন আপনার হাতের মুঠোয়।</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {demoCareData?.map((data) => (
          <div
            key={data?.id}
            className="text-center flex flex-col items-center border shadow-xl hover:shadow-2xl hover:scale-105 duration-300 border-gray-300 rounded-xl px-5 py-5"
          >
            <div className="w-40 h-40 sm:w-48 sm:h-48 lg:w-52 lg:h-52">
              <Image
                src={data?.image}
                className="w-full h-full rounded-full object-cover"
                alt={data?.title}
              />
            </div>
            <h2 className="text-center text-lg sm:text-xl">{data?.title}</h2>
            <h3 className="text-center text-sm sm:text-base">{data?.description}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CareJourney