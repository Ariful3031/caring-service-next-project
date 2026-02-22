import Container from '@/Components/Shared/Container/page'
import Footer from '@/Components/Shared/Footer/page'
import Navbar from '@/Components/Shared/Navbar/page'
import React from 'react'

export default function layout({ children }) {
    return (
        <div>
            <Navbar></Navbar>
            <Container>
                {children}
            </Container>
            <Footer></Footer>
        </div>
    )
}
