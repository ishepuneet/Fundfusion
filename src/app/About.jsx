'use client'
import React, { useEffect } from 'react';

export default function About() {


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

        return () => {
            elements.forEach((el) => observer.unobserve(el));
        };
    }, []);


    return (
        <div id='about'>
            {/* 1 Section */}
            <section className="text-center py-16 px-6 text-white scroll-slide-up transition-all duration-[1200ms] ease-out my-10 ">
                <h2 className="text-3xl font-semibold mb-4">About FundFusion</h2>
                <p className="max-w-3xl mx-auto text-lg leading-relaxed">
                    FundFusion is a platform designed to connect investors, entrepreneurs,
                    bankers, and business advisors. We simplify funding and collaboration
                    opportunities for innovative ideas and growing businesses.
                </p>
            </section>

            {/* 2️ Section */}
            <section className="text-center py-16 px-6 text-white scroll-slide-up transition-all duration-[1200ms] ease-out my-10 ">
                <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
                <p className="max-w-3xl mx-auto text-lg leading-relaxed">
                    To empower startups and investors with transparent communication and
                    collaboration tools that spark innovation.
                </p>
            </section>

            {/* 3️ Section */}
            <section className="text-center py-16 px-6 text-white scroll-slide-up transition-all duration-[1200ms] ease-out my-10 ">
                <h2 className="text-3xl font-semibold mb-4">Why Choose Us</h2>
                <p className="max-w-3xl mx-auto text-lg leading-relaxed">
                    We make it easier to find funding opportunities and strategic
                    partnerships that accelerate business growth.
                </p>
            </section>

        </div>
    )
}
