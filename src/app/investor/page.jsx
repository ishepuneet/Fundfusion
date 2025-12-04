'use client'
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

export default function page() {
  const [ideas, setIdeas] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [investors, setInvestors] = useState([]);

  // Fetch ideas, budgets and investor profiles from localStorage
  useEffect(() => {
    const storedIdeas = JSON.parse(localStorage.getItem('ideas_Business')) || [];
    setIdeas(storedIdeas);

    const storedBudgets = JSON.parse(localStorage.getItem('investorBudgets')) || {};
    setBudgets(storedBudgets);

    // Investor Profiles
    const storedInvestors = JSON.parse(localStorage.getItem('investorProfiles')) || [];
    setInvestors(storedInvestors);
  }, []);

  // Sync changes from other tabs
  useEffect(() => {
    const handleStorageChange = () => {
      setIdeas(JSON.parse(localStorage.getItem('ideas_Business')) || []);
      setBudgets(JSON.parse(localStorage.getItem('investorBudgets')) || []);
      setInvestors(JSON.parse(localStorage.getItem('investorProfiles')) || []);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="bg-[url(/img/money.jpg)] bg-cover bg-center bg-fixed text-white">

      <div className="max-w-screen-2x pt-23 m-auto">

        {/* Hero Section */}
        <section className="text-center py-24">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Invest in the Future</h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl mb-8">
            Discover high-potential startups and entrepreneurs ready to grow. FundFusion connects visionary investors with innovative business ideas.
          </p>
          {/* <Link href="#network">
            <button className="bg-white text-teal-900 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-200 transition">
              Go to Dashboard
            </button>
          </Link> */}
        </section>


        {/* Investor Profile Section */}
        <section id="network" className="py-20 px-6 text-white text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">Investor Profile</h2>

          {investors.length === 0 && (
            <p className="text-gray-300 text-lg">No investors available.</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 wrap-break-word md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
            {investors.map((investor, index) => (
              <div
                key={index}
                className="p-6 bg-white/20 hover:backdrop-blur-md rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <img
                  src={investor.profilePic || "/img/user.png"}
                  alt={investor.fullName}
                  className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full object-cover border mb-4"
                />

                <h3 className="font-semibold text-lg sm:text-xl">{investor.fullName}</h3>

                <p className="text-sm sm:text-base mt-2 text-gray-300">{investor.bio}</p>
                <p className="text-sm sm:text-base mt-2 italic text-violet-300">
                  {investor.experience}
                </p>
                <p className="text-xs sm:text-sm mt-2 text-gray-400">Skills: {investor.skills}</p>
                <p className="text-xs sm:text-sm mt-1 text-gray-400">Email: {investor.contactEmail}</p>

                {investor.linkedin && (
                  <a
                    href={investor.linkedin}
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


        {/* Latest Business Ideas */}
        <section className="py-16 px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Latest Business Ideas</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {ideas.length > 0 ? (
              ideas.map((idea) => (
                <div
                  key={idea.id}
                  className="rounded-2xl shadow-md shadow-white p-6 text-white bg-blue-800/20 hover:bg-green-600/20 relative hover:scale-105 transition-transform"
                >
                  <h3 className="text-xl font-bold mb-2">{idea.title}</h3>
                  <p className="text-sm text-gray-200 wrap-break-word mb-2">{idea.problem}</p>
                  <p className="text-xs text-gray-300 mb-2">Posted by: {idea.userName}</p>
                  <p className="text-sm text-gray-200 mb-4">
                    Ask: ₹{idea.askAmount} | Equity: {idea.equity}%
                  </p>

                  {budgets[idea.id] && (
                    <p className="text-green-200 text-sm mb-2">
                      Your Offer: ₹{budgets[idea.id].amount} for {budgets[idea.id].equity}%
                    </p>
                  )}

                  {idea.dealDone ? (
                    <span className="absolute bottom-3 right-3 text-green-400 font-semibold">
                      Deal Done
                    </span>
                  ) : (
                    <Link href={'#'}>
                      <span className="absolute cursor-pointer bottom-3 right-3 text-yellow-300 font-semibold">
                        Are you interested?
                      </span>
                    </Link>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-center col-span-full">No business ideas available.</p>
            )}
          </div>
        </section>


        {/* CTA Section */}
        <section className="py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Investor Network</h2>
          <p className="max-w-xl mx-auto mb-6">
            Support the next wave of innovation. Connect with entrepreneurs and grow your portfolio with verified business ideas.
          </p>
          <Link href="./login">
            <button className="bg-white text-teal-900 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-200 transition">
              Register as Investor
            </button>
          </Link>
        </section>

      </div>

    </div>
  );
}
