'use client'
import Link from 'next/link'
import React from 'react'

export default function Heading() {



    return (
        <div>

            {/* HEADING PART */}
            <section className="relative slide-up-animation z-30 my-10 md:p-10 opacity-0">
                <h1 className="text-5xl md:text-8xl text-teal-600 font-bold drop-shadow-lg">
                    Bridging Investors and Entrepreneurs
                </h1>
                <p className="mt-4 text-lg text-white max-w-2xl">
                    Connect with potential investors, business owners, and advisors all in one platform.
                </p>
                <div className="mt-6 flex gap-4">
                    <Link href={'./login'}>
                        <button className="bg-[#44a08d] cursor-pointer hover:bg-[#2e7a68] px-6 py-3 rounded-full font-medium">
                            Get Started
                        </button>
                    </Link>
                    <Link href={'./dashboard'}>
                        <button className="border cursor-pointer border-white hover:bg-white text-white hover:text-black px-6 py-3 rounded-full font-medium">
                            Dashboard
                        </button>
                    </Link>
                </div>
            </section>

        </div>
    )
}
