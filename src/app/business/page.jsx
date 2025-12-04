'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

export default function HomePage() {
  const [ideas, setIdeas] = useState([]);
  const [investors, setInvestors] = useState([]);
  const [openDetailId, setOpenDetailId] = useState(null);

  // Re-render trigger
  const [refresh, setRefresh] = useState(0);

  // Load profiles and ideas
  useEffect(() => {
    const storedInvestors = JSON.parse(localStorage.getItem("investor_profiles")) || [];
    const storedIdeas = JSON.parse(localStorage.getItem('ideas_Business')) || [];
    setInvestors(storedInvestors);
    setIdeas(storedIdeas);
  }, [refresh]); // refresh triggers reload

  // Listen for storage change in other tabs
  useEffect(() => {
    const handleStorageChange = () => setRefresh(prev => prev + 1);
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleDetails = (id) => {
    setOpenDetailId(openDetailId === id ? null : id);
  };

  return (
    <div className='bg-[url(/img/money.jpg)] bg-cover bg-center bg-fixed pt-23 max-w-screen-2xl m-auto'>

      {/* HERO SECTION */}
      <section className="text-center py-20 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Empowering Businesses to Grow & Connect
        </h1>
        <p className="max-w-2xl mx-auto text-lg mb-6">
          FundFusion helps entrepreneurs, investors, and advisors collaborate to turn innovative ideas into successful ventures.
        </p>
        <Link href={'./login'}>
          <button className="bg-white cursor-pointer text-[#093637] font-medium px-8 py-3 rounded-full hover:bg-gray-200 transition">
            Registor as Entrepreneur
          </button>
        </Link>
      </section>

      {/* ENTREPRENEUR PROFILES */}
      <section id="network" className="py-20 px-6 text-white text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">Entrepreneur Profiles</h2>

        {investors.length === 0 && (
          <p className="text-gray-300 text-lg">No entrepreneur profiles available.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 wrap-break-word lg:grid-cols-4 gap-6 mt-8">
          {investors.map((business, index) => (
            <div
              key={index}
              className="p-6 bg-white/20 hover:backdrop-blur-md rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <img
                src={business.profilePic || "/img/user.png"}
                alt={business.fullName}
                className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full object-cover border mb-4"
              />
              <h3 className="font-semibold text-lg sm:text-xl">{business.fullName}</h3>
              <p className="text-sm sm:text-base mt-2 text-gray-300">{business.bio}</p>
              <p className="text-sm sm:text-base mt-2 italic text-violet-300">{business.experience}</p>
              <p className="text-xs sm:text-sm mt-2 text-gray-400">Skills: {business.skills}</p>
              <p className="text-xs sm:text-sm mt-1 text-gray-400">Email: {business.contactEmail}</p>
              {business.linkedin && (
                <a
                  href={business.linkedin}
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

      {/* BUSINESS IDEAS */}
      <section id='business_ideas' className="py-16 px-6 text-white text-center">
        <h2 className="text-3xl font-semibold mb-6">Latest Business Ideas</h2>

        <div className="md:flex justify-around flex-wrap gap-8">
          {ideas.length > 0 ? (
            ideas.map((idea, index) => (
              <div
                key={idea.id}
                className="md:w-lg bg-cyan-700/40 rounded-2xl shadow-lg p-6 text-left transform opacity-0 translate-y-10 animate-fade-in relative"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{idea.title}</h3>
                  <button
                    onClick={() => toggleDetails(idea.id)}
                    className="text-white rounded-full w-6 h-6 items-center cursor-pointer justify-center transition"
                  >
                    {openDetailId === idea.id ? 'Less' : 'More'}
                  </button>
                </div>

                <p className="text-xs text-gray-300 mb-2">Posted by: {idea.userEmail}</p>
                <p className="text-sm text-gray-200 mb-2 break-words">{idea.desc ? idea.desc : idea.problem?.slice(0, 50) + '...'}</p>

                {openDetailId === idea.id && (
                  <div className="mt-3 text-gray-200 text-sm space-y-1 break-words">
                    <p><strong>Problem:</strong> {idea.problem}</p>
                    <p><strong>Solution:</strong> {idea.solution}</p>
                    <p><strong>Market Size:</strong> {idea.marketSize}</p>
                    <p><strong>Business Model:</strong> {idea.businessModel}</p>
                    <p><strong>Traction:</strong> {idea.traction}</p>
                    <p><strong>Ask Amount:</strong> ₹{idea.askAmount}</p>
                    <p><strong>Equity:</strong> {idea.equity}%</p>
                    <p><strong>Future Plan:</strong> {idea.futurePlan}</p>
                    {idea.invested && <p className="text-green-400">Counter Offer by {idea.investorEmail}</p>}
                  </div>
                )}

                {!idea.invested && <span className="absolute bottom-3 right-4 text-white font-semibold">Are you interested?</span>}
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-lg">No business ideas yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
