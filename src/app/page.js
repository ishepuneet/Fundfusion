'use client'
import Image from 'next/image'
import React, { useEffect } from 'react'
import Roles from './Roles';
import About from './About';
import Heading from './Heading';
import Joinnow from './Joinnow';

export default function page() {


  return (
    <div className='bg-[url(/img/money.jpg)] relative bg-cover bg-center bg-fixed pt-23'>
      <div className="w-42 h-42 bg-white/20 backdrop-blur-md p-5 clip-hexagon absolute top-0 right-0 z-30"></div>
      <div className="w-42 h-42 bg-white/20 backdrop-blur-md p-5 clip-hexagon absolute top-40 right-0 z-20 -ml-12"></div>
      <div className="w-42 h-42 bg-white/20 backdrop-blur-md p-5 clip-hexagon absolute top-80 right-0 z-10 -ml-20"></div>
      <div className="w-42 h-42 bg-white/20 backdrop-blur-md p-5 clip-hexagon absolute top-20 right-35 z-15 -ml-16"></div>
      <div className="w-42 h-42 bg-white/20 backdrop-blur-md p-5 clip-hexagon absolute top-60 right-35 z-25 -ml-8"></div>
      <div className="w-42 h-42 bg-white/20 backdrop-blur-md p-5 clip-hexagon absolute top-40 right-70 z-25 -ml-8"></div>

      <div className='max-w-screen-2xl m-auto '>

        <Heading />
        <About />
        <Roles />
        <Joinnow />
      </div>



    </div>
  )
}
