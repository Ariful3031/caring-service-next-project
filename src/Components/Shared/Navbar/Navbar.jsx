"use client";
import React, { useState } from "react";
import Image from "next/image";
import profileImage from "../../../assests/book logo.webp";
import Container from "../Container/Container";
import Link from "next/link";
import NavLink from "../NavLink/NavLink";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = (
    <>
      <NavLink href="/">Home</NavLink>
      <NavLink href="/service">Services</NavLink>
      <NavLink href="/login">Login</NavLink>
    </>
  );

  return (
    <div className="bg-[#c6dde0]">
      <Container>
        <div className="flex md:flex-row justify-between items-center py-3 gap-3">

          {/* Logo */}
          <Image
            src={profileImage}
            alt="Profile"
            className="w-12 h-12 md:w-14 md:h-14"
          />



          {/* Links (Desktop) */}
          <div className="hidden md:flex flex-row gap-5 text-black text-center">
            {links}
          </div>



          <div className="flex gap-2">
            {/* Login Button */}
            <Link href="/login">
              <button className="px-3 py-2 bg-pink-500 text-white rounded-xl hover:scale-90 transition w-full md:w-auto">
                Login
              </button>
            </Link>
            {/* Mobile Menu Icon */}
            <button
              className="md:hidden text-black"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>

        </div>

      </Container>
      {/* Mobile Links */}
      {isOpen && (
        <div className="flex w-20 flex-col md:hidden gap-3 text-black text-center">
          {links}
        </div>
      )}
    </div>
  );
}