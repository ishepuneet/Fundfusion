'use client'
import Link from 'next/link';
import React, { useEffect } from 'react'

export default function Joinnow() {


    useEffect(() => {
        const elements = document.querySelectorAll(".scroll-slide-up");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("slide-up-visible");
                    } else {
                        entry.target.classList.remove("slide-up-visible");
                    }
                });
            },
            { threshold: 0.3 }
        );

        elements.forEach((el) => observer.observe(el));
        return () => elements.forEach((el) => observer.unobserve(el));
    }, []);



    return (
        <div>
            <section
                className="py-16 text-center text-white scroll-slide-up transition-all duration-[1200ms] ease-out "
            >
                <h2 className="text-3xl font-semibold mb-4">
                    Start Building Your Network Today
                </h2>
                <p className="mb-6 text-lg">
                    Join FundFusion and connect with the right people to grow your business or investment.
                </p>
                <Link href={'./login'}><button className="bg-[#44a08d] px-8 py-3 cursor-pointer rounded-full font-medium hover:bg-[#2e7a68] transition">
                    Join Now
                </button></Link>
            </section>

        </div>
    )
}
