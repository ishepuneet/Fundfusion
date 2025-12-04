'use client';

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Business_dashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);

  // ------------------ PROFILE SECTION ------------------
  const [profile, setProfile] = useState({
    profilePic: "",
    fullName: "",
    bio: "",
    experience: "",
    skills: "",
    contactEmail: "",
    linkedin: "",
    website: "",
  });

  // Load profile from localStorage
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("businessProfile"));
    if (savedProfile) setProfile(savedProfile);
  }, []);

  // Save profile
  const saveProfile = () => {
    // Save single businessProfile for dashboard
    localStorage.setItem("businessProfile", JSON.stringify(profile));

    // ALSO update investor_profiles array for frontend
    const allProfiles = JSON.parse(localStorage.getItem("investor_profiles")) || [];

    // Check if this user already exists in the array (by email)
    const existingIndex = allProfiles.findIndex(p => p.contactEmail === profile.contactEmail);
    if (existingIndex !== -1) {
      allProfiles[existingIndex] = profile; // update
    } else {
      allProfiles.push(profile); // add new
    }

    localStorage.setItem("investor_profiles", JSON.stringify(allProfiles));

    // Trigger homepage refresh
    window.dispatchEvent(new Event('storage'));

    alert("Profile saved successfully!");
  };

  const deleteProfile = () => {
    localStorage.removeItem("businessProfile");

    // Remove from investor_profiles array
    const allProfiles = JSON.parse(localStorage.getItem("investor_profiles")) || [];
    const filtered = allProfiles.filter(p => p.contactEmail !== profile.contactEmail);
    localStorage.setItem("investor_profiles", JSON.stringify(filtered));

    window.dispatchEvent(new Event('storage'));

    setProfile({
      profilePic: "",
      fullName: "",
      bio: "",
      experience: "",
      skills: "",
      contactEmail: "",
      linkedin: "",
      website: "",
    });

    alert("Profile deleted!");
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setProfile({ ...profile, profilePic: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // ------------------ BUSINESS USER AUTH ------------------

  const [ideas, setIdeas] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    problem: "",
    solution: "",
    marketSize: "",
    businessModel: "",
    traction: "",
    askAmount: "",
    equity: "",
    futurePlan: "",
  });

  const [loanForm, setLoanForm] = useState({
    bankName: "",
    bankerName: "",
    bankerEmail: "",
    loanDesc: "",
    loanAmount: "",
  });

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser")) || null;
    setUser(loggedUser);

    // Load ideas
    let storedIdeas = JSON.parse(localStorage.getItem("ideas_Business")) || [];
    const now = Date.now();
    storedIdeas = storedIdeas.filter(idea => now - idea.createdAt <= 30 * 24 * 60 * 60 * 1000);
    setIdeas(storedIdeas);

    // Load notifications
    if (loggedUser?.category === "Business") {
      const allNotifications = JSON.parse(localStorage.getItem("businessNotifications")) || {};
      setNotifications(allNotifications[loggedUser.email] || []);
    }
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLoanChange = (e) =>
    setLoanForm({ ...loanForm, [e.target.name]: e.target.value });

  // ------------------ SUBMIT IDEA ------------------

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user || user.category !== "Business") {
      alert("Login with a Business account.");
      return;
    }

    const newIdea = {
      id: Date.now(),
      createdAt: Date.now(),
      userEmail: user.email,
      userName: user.firstName,
      company: user.company,
      ...formData,
      dealDone: false,
    };

    const updatedIdeas = [...ideas, newIdea];
    setIdeas(updatedIdeas);
    localStorage.setItem("ideas_Business", JSON.stringify(updatedIdeas));

    alert("Your Shark Tank-style idea is posted!");

    setFormData({
      title: "",
      problem: "",
      solution: "",
      marketSize: "",
      businessModel: "",
      traction: "",
      askAmount: "",
      equity: "",
      futurePlan: "",
    });
  };

  // ------------------ LOAN SUBMIT ------------------

  const handleLoanSubmit = (e) => {
    e.preventDefault();

    const newLoanRequest = {
      id: Date.now(),
      userEmail: user.email,
      userName: user.firstName,
      company: user.company,
      ...loanForm,
      status: "Pending",
    };

    const existingLoans = JSON.parse(localStorage.getItem("loans_Banker")) || [];
    localStorage.setItem("loans_Banker", JSON.stringify([newLoanRequest, ...existingLoans]));

    alert("Loan request submitted!");

    setLoanForm({
      bankName: "",
      bankerName: "",
      bankerEmail: "",
      loanDesc: "",
      loanAmount: "",
    });
  };

  const handleDeleteIdea = (id) => {
    const updatedIdeas = ideas.filter((i) => i.id !== id);
    setIdeas(updatedIdeas);
    localStorage.setItem("ideas_Business", JSON.stringify(updatedIdeas));
  };

  const handleDeleteNotification = (index) => {
    const updated = [...notifications];
    updated.splice(index, 1);
    setNotifications(updated);

    const all = JSON.parse(localStorage.getItem("businessNotifications")) || {};
    all[user.email] = updated;
    localStorage.setItem("businessNotifications", JSON.stringify(all));
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    router.push("/");
  };

  if (!user || user.category !== "Business") {
    return (
      <div className="text-graybg-gray-500 text-center p-10">
        <h2>Please login with a Business account.</h2>
      </div>
    );
  }

  return (
    <div className="text-graybg-gray-500">

      {/* HEADER */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">
            Welcome, {user.firstName} {user.lastName} ({user.category})
          </h2>
          <p className="text-gray-400">{user.email}</p>
          <p>
            🏢 Company: <span className="text-yellow-400">{user.company}</span>
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-400"
        >
          Logout
        </button>
      </header>

      {/* ------------------- PROFILE UI ------------------- */}
      <div className="rounded-xl max-w-2xl mx-auto mb-10">
        <h3 className="text-xl font-semibold mb-4">Edit Profile</h3>

        <div className="flex gap-6">
          <img
            src={profile.profilePic || "/img/user.png"}
            className="w-24 h-24 rounded-full object-cover border"
          />

          <div className="flex flex-col w-42">
            <label>Upload Profile Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="p-2 bg-gray-700 rounded-lg mt-2"
            />
          </div>
        </div>

        {/* TEXT FIELDS */}
        <div className="mt-5 space-y-3">
          <input
            type="text"
            placeholder="Full Name"
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            className="w-full p-3 bg-gray-700 rounded"
          />

          <textarea
            placeholder="Bio / About"
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="w-full p-3 bg-gray-700 rounded"
          />

          <input
            type="text"
            placeholder="Experience"
            value={profile.experience}
            onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
            className="w-full p-3 bg-gray-700 rounded"
          />

          <input
            type="text"
            placeholder="Skills"
            value={profile.skills}
            onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
            className="w-full p-3 bg-gray-700 rounded"
          />

          <input
            type="email"
            placeholder="Contact Email"
            value={profile.contactEmail}
            onChange={(e) =>
              setProfile({ ...profile, contactEmail: e.target.value })
            }
            className="w-full p-3 bg-gray-700 rounded"
          />

          <input
            type="text"
            placeholder="LinkedIn"
            value={profile.linkedin}
            onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
            className="w-full p-3 bg-gray-700 rounded"
          />

          <input
            type="text"
            placeholder="Website"
            value={profile.website}
            onChange={(e) => setProfile({ ...profile, website: e.target.value })}
            className="w-full p-3 bg-gray-700 rounded"
          />
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4 mt-4">
          <button
            onClick={saveProfile}
            className="bg-green-400 text-black px-6 py-2 rounded-lg font-semibold"
          >
            Save Profile
          </button>

          <button
            onClick={deleteProfile}
            className="bg-red-500 px-6 py-2 rounded-lg font-semibold"
          >
            Delete Profile
          </button>
        </div>
      </div>

      {/* ------------------- FOUNDER PITCH FORM ------------------- */}
      <h1 className="text-3xl font-bold mb-5 text-center">
        🦈 Founder Pitch Form
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-xl space-y-4"
      >
        <input
          type="text"
          name="title"
          placeholder="Business Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-500 text-black"
          required
        />
        {/* Other form fields same as before */}
        <textarea
          name="problem"
          placeholder="About your product"
          value={formData.problem}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-500 text-black"
          required
        />
        <textarea
          name="solution"
          placeholder="Solution"
          value={formData.solution}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-500 text-black"
        />
        <textarea
          name="marketSize"
          placeholder="Market size"
          value={formData.marketSize}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-500 text-black"
        />
        <textarea
          name="businessModel"
          placeholder="Business model"
          value={formData.businessModel}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-500 text-black"
        />
        <textarea
          name="traction"
          placeholder="Traction"
          value={formData.traction}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-500 text-black"
        />
        <button className="w-full bg-teal-500 text-black py-2 rounded-lg">
          Post Business Idea 🚀
        </button>
      </form>

      {/* ------------------- LOAN FORM ------------------- */}
      <h1 className="text-3xl font-bold mt-10 mb-6 text-center">
        💰 Loan Request Form
      </h1>
      <form
        onSubmit={handleLoanSubmit}
        className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-xl space-y-4"
      >
        {/* Loan form fields */}
        <input
          type="text"
          name="bankName"
          placeholder="Bank Name"
          value={user.company}
          onChange={handleLoanChange}
          className="w-full p-2 bg-gray-500 text-black rounded"
          required
        />
        <input
          type="text"
          name="bankerName"
          placeholder="Banker Name"
          value={user.firstName +" "+ user.lastName}
          onChange={handleLoanChange}
          className="w-full p-2 bg-gray-500 text-black rounded"
          required
        />
        <input
          type="email"
          name="bankerEmail"
          placeholder="Banker Email"
          value={user.email}
          readOnly
          className="w-full p-2 bg-gray-500 text-black rounded"
        />
        <textarea
          name="loanDesc"
          placeholder="Loan Description"
          value={loanForm.loanDesc}
          onChange={handleLoanChange}
          className="w-full p-2 bg-gray-500 text-black rounded"
        />
        <input
          type="number"
          name="loanAmount"
          placeholder="Loan Amount"
          value={loanForm.loanAmount}
          onChange={handleLoanChange}
          className="w-full p-2 bg-gray-500 text-black rounded"
        />
        <button className="w-full bg-green-500 py-2 text-black rounded-lg">
          Request Loan 💸
        </button>
      </form>

      {/* ------------------- POSTED IDEAS ------------------- */}
      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-4">Your Posted Ideas</h2>
        {ideas.filter(i => i.userEmail === user.email).length === 0 ? (
          <p>No ideas posted yet.</p>
        ) : (
          ideas
            .filter(i => i.userEmail === user.email)
            .map((idea) => (
              <div
                key={idea.id}
                className="bg-gray-700 p-4 rounded-xl relative mb-4"
              >
                <p className="font-semibold">{idea.title}</p>
                <p className="text-gray-300">{idea.problem}</p>

                <button
                  onClick={() => handleDeleteIdea(idea.id)}
                  className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded text-sm"
                >
                  Delete
                </button>
              </div>
            ))
        )}
      </div>

      {/* ------------------- NOTIFICATIONS ------------------- */}
      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-4">Investor Notifications</h2>
        {notifications.length === 0 ? (
          <p>No notifications yet.</p>
        ) : (
          notifications.map((note, index) => (
            <div
              key={index}
              className="bg-gray-700 p-4 rounded-xl relative mb-4"
            >
              <p>
                <strong>Investor:</strong> {note.investorName} ({note.investorEmail})
              </p>
              <p>
                <strong>Counter Offer:</strong> {note.counterOffer}
              </p>
              <p>
                <strong>Business Idea:</strong> {note.ideaTitle}
              </p>

              <button
                onClick={() => handleDeleteNotification(index)}
                className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded text-sm"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
