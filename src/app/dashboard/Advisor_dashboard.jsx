"use client";
import React, { useState, useEffect } from "react";

export default function Advisor_dashboard() {
  const [user, setUser] = useState(null);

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

  // Load user + profile
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser")) || null;
    setUser(loggedUser);

    if (loggedUser?.category === "Advisor") {
      const savedProfile =
        JSON.parse(localStorage.getItem(`advisor_profile_${loggedUser.email}`)) ||
        null;

      if (savedProfile) {
        setProfile(savedProfile);
      }
    }
  }, []);

  // Save Profile
  const saveProfile = () => {
    localStorage.setItem(
      `advisor_profile_${user.email}`,
      JSON.stringify(profile)
    );
    alert("Profile Saved Successfully!");
  };

  // Delete profile
  const deleteProfile = () => {
    const confirmDelete = confirm("Are you sure you want to delete your profile?");
    if (!confirmDelete) return;

    localStorage.removeItem(`advisor_profile_${user.email}`);

    // Reset form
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

    alert("Profile Deleted Successfully!");
  };

  // Convert uploaded image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile({ ...profile, profilePic: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    window.location.href = "/";
  };

  if (!user || user.category !== "Advisor") {
    return (
      <p className="text-center text-gray-300 mt-20">
        Please login with an Advisor account.
      </p>
    );
  }

  return (
    <div className="min-h-screen text-white">

      {/* HEADER */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-violet-400">
            Welcome, {user.firstName} (Advisor)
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
      <div className=" rounded-xl max-w-2xl mx-auto mb-8 p-4 ">
        <h3 className="text-xl font-semibold text-violet-400 mb-4">
          Edit Profile
        </h3>

        {/* PROFILE IMAGE */}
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

        {/* INPUTS */}
        <input
          type="text"
          placeholder="Full Name"
          value={profile.fullName}
          onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <textarea
          placeholder="About / Bio"
          value={profile.bio}
          onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        ></textarea>

        <input
          type="text"
          placeholder="Experience"
          value={profile.experience}
          onChange={(e) =>
            setProfile({ ...profile, experience: e.target.value })
          }
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="text"
          placeholder="Skills"
          value={profile.skills}
          onChange={(e) =>
            setProfile({ ...profile, skills: e.target.value })
          }
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="email"
          placeholder="Contact Email"
          value={profile.contactEmail}
          onChange={(e) =>
            setProfile({ ...profile, contactEmail: e.target.value })
          }
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="text"
          placeholder="LinkedIn"
          value={profile.linkedin}
          onChange={(e) =>
            setProfile({ ...profile, linkedin: e.target.value })
          }
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        <input
          type="text"
          placeholder="Website"
          value={profile.website}
          onChange={(e) =>
            setProfile({ ...profile, website: e.target.value })
          }
          className="w-full p-3 mb-3 rounded bg-gray-700 outline-none"
        />

        {/* SAVE + DELETE BUTTONS */}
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

      {/* PROFILE PREVIEW */}
      {/* <h3 className="text-2xl font-semibold mb-4 text-violet-400">
        Your Profile (Preview)
      </h3> */}

      {/* <div className="wrap-break-word max-w-lg">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={profile.profilePic || "/img/user.png"}
            className="w-20 h-20 rounded-full object-cover border"
          />
          <div>
            <h2 className="text-xl font-bold">
              {profile.fullName || "Your Name"}
            </h2>
            <p className="text-gray-400">{profile.experience}</p>
          </div>
        </div>

        <p className="text-gray-300 mb-3">{profile.bio}</p>

        <p>
          <span className="font-semibold">Skills:</span> {profile.skills}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {profile.contactEmail}
        </p>

        {profile.linkedin && (
          <p>
            <span className="font-semibold">LinkedIn:</span> {profile.linkedin}
          </p>
        )}

        {profile.website && (
          <p>
            <span className="font-semibold">Website:</span> {profile.website}
          </p>
        )}
      </div> */}
    </div>
  );
}
