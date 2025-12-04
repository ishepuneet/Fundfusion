'use client';
import React, { useState, useEffect } from "react";

export default function Banker_dashboard() {
  const [user, setUser] = useState(null);
  const [loans, setLoans] = useState([]);
  const [counterOffers, setCounterOffers] = useState({});

  const [bankName, setBankName] = useState("");
  const [bankerName, setBankerName] = useState("");
  const [loanDesc, setLoanDesc] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");

  // Profile state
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

  // Load data on mount
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser")) || null;
    setUser(loggedUser);

    if (loggedUser?.category === "Banker") {
      const storedLoans = JSON.parse(localStorage.getItem("loans_Banker")) || [];
      setLoans(storedLoans);

      const savedOffers = JSON.parse(localStorage.getItem("counterOffers_Banker")) || {};
      setCounterOffers(savedOffers);

      const savedProfile = JSON.parse(localStorage.getItem("profile_Banker"));
      if (savedProfile) setProfile(savedProfile);
    }
  }, []);

  // Save loans to localStorage
  useEffect(() => {
    if (user?.category === "Banker") {
      localStorage.setItem("loans_Banker", JSON.stringify(loans));
    }
  }, [loans, user]);

  useEffect(() => {
    localStorage.setItem("counterOffers_Banker", JSON.stringify(counterOffers));
  }, [counterOffers]);

  // Profile handlers
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProfile({ ...profile, profilePic: reader.result });
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    // Save profile
    localStorage.setItem("profile_Banker", JSON.stringify(profile));

    // Update bankers array for frontend
    const storedBankers = JSON.parse(localStorage.getItem("bankers")) || [];
    const existingIndex = storedBankers.findIndex(b => b.email === user.email);

    if (existingIndex >= 0) {
      storedBankers[existingIndex] = { ...profile, email: user.email };
    } else {
      storedBankers.push({ ...profile, email: user.email });
    }

    localStorage.setItem("bankers", JSON.stringify(storedBankers));
    alert("Profile saved successfully!");
  };

  const deleteProfile = () => {
    // Remove profile
    localStorage.removeItem("profile_Banker");

    // Remove from bankers array
    const storedBankers = JSON.parse(localStorage.getItem("bankers")) || [];
    const updatedBankers = storedBankers.filter(b => b.email !== user.email);
    localStorage.setItem("bankers", JSON.stringify(updatedBankers));

    // Reset form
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

    alert("Profile deleted successfully!");
  };

  // Loan handlers
  const handleAdd = () => {
    if (!bankName.trim() || !bankerName.trim() || !loanDesc.trim() || !loanAmount.trim() || !interestRate.trim() || !user)
      return alert("Please fill all fields!");

    const newLoan = {
      id: Date.now(),
      bankName: bankName.trim(),
      bankerName: bankerName.trim(),
      bankerEmail: user.email,
      desc: loanDesc.trim(),
      amount: loanAmount.trim(),
      interestRate: interestRate.trim(),
      userEmail: "",
      userName: "",
      companyName: "",
      status: "Pending",
    };

    setLoans([newLoan, ...loans]);

    setBankName("");
    setBankerName("");
    setLoanDesc("");
    setLoanAmount("");
    setInterestRate("");
  };

  const handleDelete = (id) => setLoans(loans.filter((loan) => loan.id !== id));

  const handleLogout = () => {
    // Only logout session; keep profile in localStorage
    localStorage.removeItem("loggedUser");
    setUser(null);
    window.location.href = "/";
  };

  const handleStatusChange = (id, status) => {
    setLoans((prevLoans) =>
      prevLoans.map((loan) =>
        loan.id === id
          ? {
              ...loan,
              status,
              invested: status === "Approved",
              interestRate: counterOffers[id] ? Number(counterOffers[id]) : loan.interestRate || 0,
            }
          : loan
      )
    );
  };

  const handleOfferChange = (loanId, value) => {
    setCounterOffers((prev) => ({
      ...prev,
      [loanId]: value,
    }));
  };

  if (!user || user.category !== "Banker") {
    return (
      <p className="text-center text-gray-300 mt-20">
        Please login with a Banker account.
      </p>
    );
  }

  const approvedCount = loans.filter((l) => l.status === "Approved").length;
  const rejectedCount = loans.filter((l) => l.status === "Rejected").length;
  const pendingCount = loans.filter((l) => l.status === "Pending").length;

  return (
    <div className="min-h-screen text-white p-4">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-semibold">
            Welcome, {user.firstName} (Banker)
          </h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
          <p className="text-gray-300 text-sm font-medium">
            🏦 Bank: <span className="text-yellow-400">{user.company}</span>
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-400 text-sm"
        >
          Logout
        </button>
      </header>

      {/* PROFILE FORM */}
      <div className="rounded-xl mb-8 max-w-2xl mx-auto">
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

      {/* Loan Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6 text-center">
        <div className="bg-gray-800 py-2 rounded-xl">
          <p className="text-gray-400 text-sm">Approved</p>
          <p className="text-2xl text-green-400 font-bold">{approvedCount}</p>
        </div>
        <div className="bg-gray-800 py-2 rounded-xl">
          <p className="text-gray-400 text-sm">Rejected</p>
          <p className="text-2xl text-red-400 font-bold">{rejectedCount}</p>
        </div>
        <div className="bg-gray-800 py-2 rounded-xl">
          <p className="text-gray-400 text-sm">Pending</p>
          <p className="text-2xl text-yellow-300 font-bold">{pendingCount}</p>
        </div>
      </div>

      {/* Loan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loans.length > 0 ? (
          loans.map((loan) => (
            <div
              key={loan.id}
              className="bg-gray-800 p-5 rounded-xl hover:bg-gray-700 transition relative"
            >
              <h3 className="text-lg font-semibold mb-1">
                Banker: {user.firstName} {user.lastName}
              </h3>
              <p className="text-sm text-gray-300">{user.company}</p>
              <p className="text-sm text-gray-400 mb-2">
                Banker Email: {user.email}
              </p>

              <p className="text-sm text-white mb-1">
                <strong>Requested By:</strong> {loan.userName || "N/A"}
              </p>
              <p className="text-sm text-gray-300 mb-1">
                <strong>User Email:</strong> {loan.userEmail || "-"}
              </p>
              <p className="text-sm text-gray-300 mb-2">
                <strong>Company:</strong> {loan.companyName || "-"}
              </p>

              <p className="mt-2 text-white">{loan.desc}</p>
              <p className="mt-1 text-white">Amount: ₹{loan.loanAmount}</p>

              <input
                type="text"
                placeholder="Interest Rate (%)"
                value={counterOffers[loan.id] || ""}
                onChange={(e) => handleOfferChange(loan.id, e.target.value)}
                className="p-2 rounded w-full mt-3 border"
              />

              {loan.interestRate && (
                <p className="text-green-300 mt-2 text-sm">
                  ✔ Saved Interest Rate: {loan.interestRate}%
                </p>
              )}

              <p className="mt-2 text-sm">
                Status:{" "}
                <span className={`font-semibold ${
                  loan.status === "Approved"
                    ? "text-green-400"
                    : loan.status === "Rejected"
                    ? "text-red-400"
                    : "text-yellow-300"
                }`}>
                  {loan.status}
                </span>
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => handleStatusChange(loan.id, "Approved")}
                  className="bg-green-500 px-3 py-1 rounded-lg text-sm hover:bg-green-400"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleStatusChange(loan.id, "Rejected")}
                  className="bg-red-600 px-3 py-1 rounded-lg text-sm hover:bg-red-500"
                >
                  Reject
                </button>

                <button
                  onClick={() => handleDelete(loan.id)}
                  className="ml-auto bg-gray-600 px-3 py-1 rounded-lg text-sm hover:bg-gray-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center mt-4">
            No loan requests yet!
          </p>
        )}
      </div>
    </div>
  );
}
