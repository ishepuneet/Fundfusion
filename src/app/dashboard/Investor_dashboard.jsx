'use client';
import React, { useState, useEffect } from "react";

export default function Investor_dashboard() {
  const [user, setUser] = useState(null);
  const [ideas, setIdeas] = useState([]);
  const [counterOffers, setCounterOffers] = useState({});

  // ---------- PROFILE STATE ----------
  const [profile, setProfile] = useState({
    fullName: "",
    bio: "",
    experience: "",
    skills: "",
    contactEmail: "",
    linkedin: "",
    website: "",
    profilePic: "",
  });

  // ---------- LOAD PROFILE ----------
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("investor_profile")) || {};
    setProfile({
      fullName: savedProfile.fullName || "",
      bio: savedProfile.bio || "",
      experience: savedProfile.experience || "",
      skills: savedProfile.skills || "",
      contactEmail: savedProfile.contactEmail || "",
      linkedin: savedProfile.linkedin || "",
      website: savedProfile.website || "",
      profilePic: savedProfile.profilePic || "",
    });
  }, []);

  // ---------- IMAGE UPLOAD ----------
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const updated = { ...profile, profilePic: reader.result };
      setProfile(updated);
    };
    reader.readAsDataURL(file);
  };

  // ---------- SAVE PROFILE ----------
  const saveProfile = () => {
    localStorage.setItem("investor_profile", JSON.stringify(profile));

    // Update investorProfiles array for frontend
    const investors = JSON.parse(localStorage.getItem("investorProfiles")) || [];
    const updatedList = investors.filter(a => a.contactEmail !== profile.contactEmail);
    updatedList.push(profile);
    localStorage.setItem("investorProfiles", JSON.stringify(updatedList));

    alert("Profile Saved Successfully!");
  };

  // ---------- DELETE PROFILE ----------
  const deleteProfile = () => {
    localStorage.removeItem("investor_profile");

    // Remove from investorProfiles array
    const investors = JSON.parse(localStorage.getItem("investorProfiles")) || [];
    const updatedList = investors.filter(a => a.contactEmail !== profile.contactEmail);
    localStorage.setItem("investorProfiles", JSON.stringify(updatedList));

    setProfile({
      fullName: "",
      bio: "",
      experience: "",
      skills: "",
      contactEmail: "",
      linkedin: "",
      website: "",
      profilePic: "",
    });

    alert("Profile Deleted!");
  };

  // ---------- LOAD USER + IDEAS ----------
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser")) || null;
    setUser(loggedUser);

    const storedIdeas = JSON.parse(localStorage.getItem("ideas_Business")) || [];
    setIdeas(storedIdeas);

    const storedOffers = JSON.parse(localStorage.getItem("investorOffers")) || {};
    setCounterOffers(storedOffers);
  }, []);

  const handleOfferChange = (id, value) => {
    const updatedOffers = { ...counterOffers, [id]: value };
    setCounterOffers(updatedOffers);
    localStorage.setItem("investorOffers", JSON.stringify(updatedOffers));
  };

  const handleInvest = (idea) => {
    if (!counterOffers[idea.id] || counterOffers[idea.id].trim() === "") {
      alert("Please enter your counter offer before investing!");
      return;
    }

    const updatedIdeas = ideas.map((i) =>
      i.id === idea.id
        ? {
            ...i,
            invested: true,
            investorName: user.firstName,
            investorEmail: user.email,
            counterOffer: counterOffers[idea.id],
          }
        : i
    );
    setIdeas(updatedIdeas);
    localStorage.setItem("ideas_Business", JSON.stringify(updatedIdeas));

    alert(`Investment successful! ${idea.userEmail} has been notified.`);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    window.location.href = "/";
  };

  if (!user || user.category !== "Investor") {
    return (
      <p className="text-center text-gray-300 mt-20">
        Please login with an Investor account to access this dashboard.
      </p>
    );
  }

  return (
    <div className="min-h-screen text-white ">

      {/* HEADER */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-teal-400">
            Welcome, {user.firstName} ({user.category})
          </h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-400 text-sm"
        >
          Logout
        </button>
      </header>

      {/* PROFILE FORM */}
      <div className="p-4 rounded-xl max-w-2xl mx-auto mb-8">
        <h3 className="text-xl font-semibold text-violet-400 mb-4">
          Edit Profile
        </h3>


        <div className="flex gap-6 items-start mb-6">
          <img
            src={profile.profilePic || "/img/user.png"}
            alt=""
            className="w-24 h-24 rounded-full object-cover border"
          />

          <div className="flex flex-col w-42">
            <label className="text-gray-300 mb-2">Upload Profile Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="p-2 bg-gray-700 rounded-lg"
            />
          </div>
        </div>

        <input
          type="text"
          placeholder="Full Name"
          value={profile.fullName || ""}
          onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <textarea
          placeholder="About / Bio"
          value={profile.bio || ""}
          onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        ></textarea>

        <input
          type="text"
          placeholder="Experience"
          value={profile.experience || ""}
          onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="text"
          placeholder="Skills"
          value={profile.skills || ""}
          onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="email"
          placeholder="Contact Email"
          value={profile.contactEmail || ""}
          onChange={(e) => setProfile({ ...profile, contactEmail: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="text"
          placeholder="LinkedIn"
          value={profile.linkedin || ""}
          onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="text"
          placeholder="Website"
          value={profile.website || ""}
          onChange={(e) => setProfile({ ...profile, website: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <div className="flex gap-4 mt-4">
          <button
            onClick={saveProfile}
            className="bg-violet-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-violet-300"
          >
            Save Profile
          </button>

          <button
            onClick={deleteProfile}
            className="bg-red-500 px-6 py-2 rounded-lg hover:bg-red-400 font-semibold"
          >
            Delete Profile
          </button>
        </div>



      </div>

      {/* IDEAS LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ideas.length > 0 ? (
          ideas.map((idea) => (
            <div
              key={idea.id}
              className="bg-gray-800 p-4 rounded-xl flex flex-col justify-between hover:bg-gray-700 transition"
            >
              <div>
                <h3 className="text-lg font-semibold">{idea.title}</h3>
                <p className="text-gray-300 mt-1">{idea.desc}</p>
                <p className="text-gray-400 text-sm mt-2">
                  Posted by: {idea.userEmail}
                </p>

                <div className="mt-4">
                  <label className="text-gray-300 text-sm block mb-1">
                    Your Counter Offer:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ₹5L for 10% equity"
                    value={counterOffers[idea.id] || ""}
                    onChange={(e) => handleOfferChange(idea.id, e.target.value)}
                    className="p-2 rounded w-full"
                  />
                </div>
              </div>

              <button
                onClick={() => handleInvest(idea)}
                className={`mt-4 px-3 py-1 rounded-lg text-sm font-semibold transition ${
                  idea.invested
                    ? "bg-green-500 hover:bg-green-400"
                    : "bg-teal-400 hover:bg-teal-300"
                }`}
              >
                {idea.invested ? "Counter Offer" : "Interested to Invest"}
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center col-span-full mt-4">
            No business ideas available for investment.
          </p>
        )}
      </div>
    </div>
  );
}
