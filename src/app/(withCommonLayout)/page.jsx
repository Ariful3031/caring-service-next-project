import Banner from '@/Components/Home/Banner'
import CareJourney from '@/Components/Home/CareJourney'
import ClientFeedbacks from '@/Components/Home/ClientFeedbacks'
import FAQSection from '@/Components/Home/FAQSection'
import WhyChoose from '@/Components/Home/WhyChoose'
import React from 'react'

export default function page() {
  return (
    <div className=''>
      <Banner></Banner>
      <WhyChoose></WhyChoose>
      <CareJourney></CareJourney>
      <ClientFeedbacks></ClientFeedbacks>
      <FAQSection></FAQSection>
    </div>
  )
}
