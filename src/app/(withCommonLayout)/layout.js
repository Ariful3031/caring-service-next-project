import Container from '@/Components/Shared/Container/Container'
import Footer from '@/Components/Shared/Footer/Footer'
import Navbar from '@/Components/Shared/Navbar/Navbar'
import React from 'react'

export default function layout({ children }) {
    return (
        <div className='bg-[#ECF5F2] text-black'>
            <Navbar></Navbar>
            <Container>
                {children}
            </Container>
            <Footer></Footer>
        </div>
    )
}
