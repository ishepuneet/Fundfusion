'use client'
import React, { useEffect } from 'react'

export default function Roles() {

    useEffect(() => {
        const elements = document.querySelectorAll(".scroll-slide-up");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add("slide-up-visible");
                        }, index * 150); // staggered animation delay
                    } else {
                        // remove animation when scrolled away (for re-trigger)
                        entry.target.classList.remove("slide-up-visible");
                    }
                });
            },
            { threshold: 0.2 }
        );

        elements.forEach((el) => observer.observe(el));

        return () => {
            elements.forEach((el) => observer.unobserve(el));
        };
    }, []);

    const roles = ["Business", "Investor", "Banker", "Advisor"];

    return (
        <div>

            {/* Roles Section */}
            <section className="py-16">
                <h2 className="text-4xl text-center text-white font-semibold mb-8">
                    Who Can Join?
                </h2>
                <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {roles.map((role) => (
                        <div
                            key={role}
                            className="scroll-slide-up p-6 bg-blue-400/20 backdrop-blur-md hover:bg-amber-300/20 
                       rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-700 ease-out"
                        >
                            <h3 className="text-xl font-bold mb-2">{role}</h3>
                            <p className="text-sm text-white">
                                Register and explore opportunities as a {role.toLowerCase()}.
                            </p>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    )
}
