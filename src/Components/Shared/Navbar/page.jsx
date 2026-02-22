"use client"
import React from 'react'
import Image from 'next/image'
import profileImage from '../../../assests/book logo.webp'
import Container from '../Container/page'
import Link from 'next/link'
import NavLink from '../NavLink/page'


export default function Navbar() {

  const links = <>
    <NavLink href="/">Home</NavLink>
    <NavLink href="/service">Services</NavLink>
    <NavLink href="/login">Login</NavLink>
  </>
  return (
    <div className='bg-green-500'>
      <Container>
        <div className='flex justify-between items-center py-2'>
          <Image
            src={profileImage}
            alt=""
            className='w-15 h-15'
          />
          <div className='flex gap-5'>
            {links}
          </div>
          <Link href='/login'>
            <button className='px-3 py-2 bg-amber-400 text-white rounded-xl hover:scale-90'>Login</button>
          </Link>
        </div>
      </Container>
    </div>
  )
}
