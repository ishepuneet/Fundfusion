'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import logo from '../../../public/img/logo.png'
import Link from 'next/link'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem("loggedUser")
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  // Function to generate avatar using email
  const getAvatar = (email) => {
    return `https://avatar.iran.liara.run/public/api/dicebear/avataaars/svg?seed=${encodeURIComponent(email)}`
  }








  return (
    <header className="text-white backdrop-blur-md bg-emerald-600/20 fixed top-4 left-1/2 -translate-x-1/2 w-[95%] md:w-[90%] lg:w-[80%] rounded-full px-5 py-1 flex items-center justify-between z-50">
      
      {/* Logo */}
      <Link href="/" className="flex items-center justify-center">
        <Image
          src={logo}
          alt="FundFusion Logo"
          width={150}
          height={50}
          className="object-contain"
        />
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-6 text-lg font-light">
        <Link href="./business" className="hover:text-2xl transition">Business</Link>
        <Link href="./investor" className="hover:text-2xl transition">Investor</Link>
        <Link href="./banker" className="hover:text-2xl transition">Banker</Link>
        <Link href="./advisor" className="hover:text-2xl transition">Advisor</Link>
        {/* <Link href="./dashboard" className="hover:text-2xl transition">Dashboard</Link> */}
      </nav>

      {/* Profile Icon (Desktop) */}
      {user && (
        <Link href={'./login'}>
          <div className="hidden md:flex items-center gap-2 transition px-2 py-1">
            {/* <img
              src={getAvatar(user.email)}
              alt="Profile"
              className="w-6 h-6 rounded-full"
            /> */}
            <span className="text-lg font-extralight">{user.firstName}{user.lastName}</span>
          </div>
        </Link>
      )}

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full w-10 h-10 flex items-center justify-center transition"
        >
          <span className="text-xl">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`absolute top-[70px] left-0 w-48 bg-black/70 shadow-md shadow-white/50 flex flex-col gap-4 p-4 rounded-2xl overflow-hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5 pointer-events-none'
        } md:hidden`}
      >
        {user && (
          <Link href={'./login'}>
            <div className="flex items-center gap-3">
              {/* <img
                src={getAvatar(user.email)}
                alt="Profile"
                className="w-10 h-10 rounded-full"
              /> */}
              <span className="text-lg font-semibold">{user.firstName}{user.lastName}</span>
            </div>
          </Link>
        )}
        <Link href="./business" className="hover:text-gray-300 transition">Business</Link>
        <Link href="./investor" className="hover:text-gray-300 transition">Investor</Link>
        <Link href="./banker" className="hover:text-gray-300 transition">Banker</Link>
        <Link href="./advisor" className="hover:text-gray-300 transition">Advisor</Link>
        <Link href="./dashboard" className="hover:text-gray-300 transition">Dashboard</Link>
      </div>
    </header>
  )
}
