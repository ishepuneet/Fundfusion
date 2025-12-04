"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Page() {
  // --------------------------
  // TYPEWRITER
  // --------------------------
  function Typewriter({ text, speed = 100 }) {
    const [displayed, setDisplayed] = useState("");

    useEffect(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i === text.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }, []);

    return <span className="text-lg md:text-xl">{displayed}</span>;
  }

  // --------------------------
  // LOAD ADVISOR PROFILES
  // --------------------------
  const [advisors, setAdvisors] = useState([]);

  useEffect(() => {
    const profiles = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (key.startsWith("advisor_profile_")) {
        const data = JSON.parse(localStorage.getItem(key));
        profiles.push(data);
      }
    }

    setAdvisors(profiles);
  }, []);

  // --------------------------
  // SECTION ANIMATIONS
  // --------------------------
  const [visibleSections, setVisibleSections] = useState({
    hero: false,
    features: false,
    network: false,
    testimonials: false,
    cta: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight;
      const ids = ["hero", "features", "network", "testimonials", "cta"];
      const updates = {};

      ids.forEach((id) => {
        const section = document.getElementById(id);
        updates[id] = section && scrollPos > section.offsetTop + 100;
      });

      setVisibleSections(updates);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const slideClass = (isVisible) =>
    `transition-all duration-700 ease-out transform ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    }`;

  // --------------------------
  // RENDER PAGE
  // --------------------------
  return (
    <div className="bg-[url(/img/money.jpg)] bg-cover bg-center bg-fixed pt-23 max-w-screen-2xl m-auto">

      {/* HERO */}
      <section id="hero" className={`text-center text-white py-32 ${slideClass(visibleSections.hero)}`}>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Guiding Entrepreneurs to Success
        </h1>
        <Typewriter text="Connect, Advise, and Inspire Growth in Startups." />
        <div className="mt-10">
          <Link href="#features">
            <button className="bg-white px-8 py-4 rounded-full text-black text-lg hover:scale-105 hover:shadow-xl transition">
              Become an Advisor
            </button>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className={`py-20 px-6 text-white text-center ${slideClass(visibleSections.features)}`}>
        <h2 className="text-4xl font-bold mb-12">Advisor Benefits</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4">Expand Your Network</h3>
            <p>Connect with ambitious startups globally.</p>
          </div>

          <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4">Influence Growth</h3>
            <p>Guide startups and watch them scale successfully.</p>
          </div>

          <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4">Earn Recognition</h3>
            <p>Build your professional credibility.</p>
          </div>
        </div>
      </section>

      {/* ADVISOR NETWORK */}
      <section id="network" className={`py-20 px-6 text-white text-center ${slideClass(visibleSections.network)}`}>
        <h2 className="text-4xl font-bold mb-12">Meet Our Advisors</h2>

        {advisors.length === 0 && (
          <p className="text-gray-300 text-lg">No advisors available.</p>
        )}

        <div className="grid md:grid-cols-4 gap-6 wrap-break-word mt-8">
          {advisors.map((advisor, index) => (
            <div key={index} className="p-6 bg-white/10 hover:border rounded-xl shadow-lg hover:scale-105 transition cursor-pointer">
              <img
                src={advisor.profilePic || "/img/user.png"}
                className="w-24 h-24 mx-auto rounded-full object-cover border mb-4"
              />

              <h3 className="font-semibold text-xl">{advisor.fullName}</h3>

              <p className="text-sm mt-2 text-gray-300">{advisor.bio}</p>

              <p className="text-sm mt-2 italic text-violet-300">
                {advisor.experience}
              </p>

              <p className="text-xs mt-2 text-gray-400">
                Skills: {advisor.skills}
              </p>

              <p className="text-xs mt-2 text-gray-400">
                Email: {advisor.contactEmail}
              </p>

              {advisor.linkedin && (
                <a
                  href={advisor.linkedin}
                  target="_blank"
                  className="text-blue-300 underline text-sm mt-2 block"
                >
                  LinkedIn
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className={`py-20 text-white px-6 ${slideClass(visibleSections.testimonials)}`}>
        <h2 className="text-4xl font-bold mb-12 text-center">
          What Startups Say
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {["Startup A", "Startup B", "Startup C"].map((startup, idx) => (
            <div key={idx} className="p-6 bg-white/10 rounded-xl shadow-lg hover:scale-105 transition">
              <p className="italic mb-2">
                "{startup} greatly benefited from our advisor guidance!"
              </p>
              <p className="font-semibold">- Founder</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className={`py-20 text-center ${slideClass(visibleSections.cta)}`}>
        <h2 className="text-4xl text-white font-bold mb-6">
          Ready to Guide the Future?
        </h2>
        <p className="text-lg text-white mb-8">
          Join our advisor network today.
        </p>

        <Link href="./login">
          <button className="bg-white px-8 py-4 rounded-full text-lg hover:scale-105 hover:shadow-xl transition">
            Join as Advisor
          </button>
        </Link>
      </section>
    </div>
  );
}
