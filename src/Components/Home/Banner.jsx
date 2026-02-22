import Image from 'next/image'
import React from 'react'
import BannerLogo from '../../assests/service banner.png'

const Banner = () => {
    return (
        <div className='mt-2'>
            <Image
                src={BannerLogo}
                alt='banner Image'
                className='w-full h-48 sm:h-64 md:h-96 lg:h-[500px] rounded-xl object-cover'
            />
        </div>
    )
}

export default Banner