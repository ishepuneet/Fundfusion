"use client";
import React, { useEffect, useState } from "react";
import { getDatabase, ref, set, get, update } from "firebase/database";
import { app } from "../Firebase";
import { v4 as uuidv4 } from "uuid";

export default function Page() {
  const [isVisible, setIsVisible] = useState(false);
  const [category, setCategory] = useState("Investor");
  const database = getDatabase(app);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const UserData = async (e) => {
    e.preventDefault();

    const userObj = {
      email: e.target.uemail.value.trim(),
      firstName: e.target.ufirstname.value.trim(),
      lastName: e.target.ulastname.value.trim(),
      phone: e.target.uphone.value.trim(),
      company: e.target.ucompany.value.trim(),
      category,
      time: new Date().toLocaleString(),
    };

    const userId = uuidv4();
    await set(ref(database, "usersData/" + userId), userObj);

    // Store user locally (for dashboard)
    localStorage.setItem("loggedUser", JSON.stringify(userObj));

    // Optional: Increment login count
    const countRef = ref(database, `loginCounts/${category}`);
    const totalRef = ref(database, `loginCounts/Total`);

    try {
      const snapshot = await get(countRef);
      const totalSnap = await get(totalRef);

      const currentCount = snapshot.exists() ? snapshot.val() : 0;
      const totalCount = totalSnap.exists() ? totalSnap.val() : 0;

      await update(ref(database, "loginCounts/"), {
        [category]: currentCount + 1,
        Total: totalCount + 1,
      });
    } catch (error) {
      console.error("Error updating counts:", error);
    }

    // alert("Login successful!");
    e.target.reset();
    window.location.href = "./dashboard"; // Redirect after login
  };

  return (
    <div className="bg-[url(/img/money.jpg)] bg-cover bg-fixed bg-center min-h-screen flex items-center justify-center">
      <div
        className={`max-w-xl w-full p-6 rounded-3xl bg-white/20 backdrop-blur-md text-white shadow-2xl transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-center text-2xl font-bold mb-6">User Login Form</h2>
        <form onSubmit={UserData}>
          {/* Email */}
          <input
            type="email"
            name="uemail"
            placeholder="Email address"
            required
            className="w-full mb-4 p-2 bg-transparent border-b-2 border-gray-300 focus:border-blue-500 outline-none"
          />
          {/* First/Last Name */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="ufirstname"
              placeholder="First name"
              required
              className="p-2 bg-transparent border-b-2 border-gray-300 focus:border-blue-500 outline-none"
            />
            <input
              type="text"
              name="ulastname"
              placeholder="Last name"
              required
              className="p-2 bg-transparent border-b-2 border-gray-300 focus:border-blue-500 outline-none"
            />
          </div>
          {/* Phone/Company */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              type="tel"
              name="uphone"
              placeholder="Phone number"
              required
              className="p-2 bg-transparent border-b-2 border-gray-300 focus:border-blue-500 outline-none"
            />
            <input
              type="text"
              name="ucompany"
              placeholder="Company"
              required
              className="p-2 bg-transparent border-b-2 border-gray-300 focus:border-blue-500 outline-none"
            />
          </div>
          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full mb-6 p-2 bg-gray-600 rounded-lg text-white"
          >
            <option value="Investor">Investor</option>
            <option value="Advisor">Advisor</option>
            <option value="Banker">Banker</option>
            <option value="Business">Entrepreneur</option>
          </select>
          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-700 hover:bg-blue-800 rounded-lg font-semibold"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
