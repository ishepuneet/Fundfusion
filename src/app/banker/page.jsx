'use client';
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function BankerPage() {
  const [visibleSections, setVisibleSections] = useState({
    hero: false,
    services: false,
    opportunities: false,
    cta: false,
  });

  const [bankLoans, setBankLoans] = useState([]);
  const [user, setUser] = useState(null);
  const [bankers, setBankers] = useState([]);

  // Get logged-in user
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    setUser(loggedUser);
  }, []);

  // Get bankers
  useEffect(() => {
    const storedBankers = JSON.parse(localStorage.getItem("bankers")) || [];
    setBankers(storedBankers);
  }, []);

  // Scroll animations
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight;

      const hero = document.getElementById("hero");
      const services = document.getElementById("services");
      const opportunities = document.getElementById("opportunities");
      const cta = document.getElementById("cta");

      setVisibleSections({
        hero: hero && scrollPos > hero.offsetTop + 100,
        services: services && scrollPos > services.offsetTop + 100,
        opportunities: opportunities && scrollPos > opportunities.offsetTop + 100,
        cta: cta && scrollPos > cta.offsetTop + 100,
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Get bank loans
  useEffect(() => {
    const fetchLoans = () => {
      const storedLoans = JSON.parse(localStorage.getItem("loans_Banker")) || [];
      setBankLoans(storedLoans);
    };

    fetchLoans();
    window.addEventListener("storage", fetchLoans);
    return () => window.removeEventListener("storage", fetchLoans);
  }, []);

  const animateClass = (isVisible) =>
    `transition-all duration-700 ease-out transform ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    }`;

  return (
    <div className="bg-[url(/img/money.jpg)] bg-cover bg-center bg-fixed text-white">

      {/* HERO SECTION */}
      <section id="hero" className={`${animateClass(visibleSections.hero)} text-center py-32`}>
        <h1 className="text-5xl md:text-7xl font-serif md:mt-20 mb-6 animate-bounce">
          Welcome to Bank
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 animate-pulse">
          Manage business funding requests and approve loans easily.
        </p>
        <Link href={"#services"}>
          <button className="bg-white px-8 py-2 rounded-full text-lg text-black hover:scale-105 hover:shadow-xl transition">
            Explore Features
          </button>
        </Link>
      </section>

      {/* Banker profile section */}
      <section id="network" className="py-20 px-6 text-white text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">Banker Profiles</h2>

        {bankers.length === 0 && (
          <p className="text-gray-300 text-lg">No bankers available.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 wrap-break-word lg:grid-cols-4 gap-6 mt-8">
          {bankers.map((banker, index) => (
            <div
              key={index}
              className="p-6 bg-white/20 hover:backdrop-blur-md rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <img
                src={banker.profilePic || "/img/user.png"}
                alt={banker.fullName}
                className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full object-cover border mb-4"
              />
              <h3 className="font-semibold text-lg sm:text-xl">{banker.fullName}</h3>
              <p className="text-sm sm:text-base mt-2 text-gray-300">{banker.bio}</p>
              <p className="text-sm sm:text-base mt-2 italic text-violet-300">{banker.experience}</p>
              <p className="text-xs sm:text-sm mt-2 text-gray-400">Skills: {banker.skills}</p>
              <p className="text-xs sm:text-sm mt-1 text-gray-400">Email: {banker.contactEmail}</p>

              {banker.linkedin && (
                <a
                  href={banker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-300 underline text-sm mt-2 block"
                >
                  LinkedIn
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className={`${animateClass(visibleSections.services)} py-20 px-6 text-center`}>
        <h2 className="text-4xl font-bold mb-12">Banker Tools & Insights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-gradient-to-br from-indigo-600/20 backdrop-blur-md to-purple-600/20 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition transform">
            <h3 className="font-bold text-2xl mb-4">Loan Application Review</h3>
            <p>View and assess startup funding requests, verify authenticity, and approve potential loan offers.</p>
          </div>
          <div className="p-8 bg-gradient-to-br from-pink-500/20 backdrop-blur-md to-red-500/20 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition transform">
            <h3 className="font-bold text-2xl mb-4">Investment Tracking</h3>
            <p>Monitor transactions between bankers and businesses to ensure transparency and smooth fund flow.</p>
          </div>
          <div className="p-8 bg-gradient-to-br from-green-400/20 backdrop-blur-md to-teal-500/20 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition transform">
            <h3 className="font-bold text-2xl mb-4">Financial Reports</h3>
            <p>Access real-time analytics and generate reports for business financial health and creditworthiness.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="cta" className={`${animateClass(visibleSections.cta)} text-center py-20`}>
        <h2 className="text-4xl font-bold mb-6 animate-pulse">Join the Banking Revolution</h2>
        <Link href={"./login"}>
          <button className="bg-white px-8 py-4 rounded-full text-lg text-black hover:scale-105 hover:shadow-xl transition">
            Register as Banker
          </button>
        </Link>
      </section>
    </div>
  );
}
