'use client';
import { getDatabase, ref, onValue, remove } from "firebase/database";
import { app } from "../Firebase";
import { useEffect, useState } from "react";

export default function Home_dashboard() {
  const [counts, setCounts] = useState({});
  const [latestUsers, setLatestUsers] = useState([]);
  const db = getDatabase(app);

  // Fetch login counts
  useEffect(() => {
    const countRef = ref(db, "loginCounts/");
    onValue(countRef, (snapshot) => {
      if (snapshot.exists()) {
        setCounts(snapshot.val());
      }
    });
  }, [db]);

  // Fetch latest logged-in users from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("latestUsers")) || [];
    setLatestUsers(storedUsers);

    const loggedUser = JSON.parse(localStorage.getItem("loggedUser")) || null;
    if (loggedUser) {
      const updatedUsers = [loggedUser, ...storedUsers.filter(u => u.email !== loggedUser.email)];
      setLatestUsers(updatedUsers);
      localStorage.setItem("latestUsers", JSON.stringify(updatedUsers));
    }
  }, []);

  // Delete user handler
  const handleDelete = (email) => {
    const updatedUsers = latestUsers.filter(u => u.email !== email);
    setLatestUsers(updatedUsers);
    localStorage.setItem("latestUsers", JSON.stringify(updatedUsers));

    // Optional: delete from Firebase
    // remove(ref(db, `loggedUsers/${email.replace('.', ',')}`)); // replace dot if your keys use email
  };

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Object.entries(counts).map(([key, value]) => (
          <div
            key={key}
            className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-white/20 text-center hover:scale-105 transition-transform"
          >
            <h3 className="text-xl font-semibold mb-2 text-amber-400 capitalize">
              {key}
            </h3>
            <p className="text-4xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      {/* Latest Customer Card */}
      {latestUsers.length > 0 && (
        <div className="w-full max-w-sm p-6 bg-neutral-primary-soft rounded-base shadow-xs mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h5 className="text-xl font-semibold leading-none text-heading">Login Users</h5>
            <button
              className="text-sky-950 text-sm font-semibold hover:underline"
              onClick={() => alert('Redirect to full users list page')}
            >
              View More
            </button>
          </div>
          <div className="flow-root">
            <ul role="list" className="divide-y divide-default max-h-60 overflow-y-auto">
              {latestUsers.map((user, idx) => (
                <li key={idx}>
                  <div className="flex items-center gap-2 py-2 relative">
                    <div className="flex-1 min-w-0 text-sm p-3 bg-blue-950 rounded-2xl text-gray-400">
                      <p className="truncate">Name: {user.firstName} {user.lastName}</p>
                      <p className="truncate">Email: {user.email}</p>
                      <p className="truncate">Category: {user.category}</p>
                      {user.company && <p className="truncate">Company: {user.company}</p>}

                      {/* Delete button at bottom-right */}
                      <button
                        onClick={() => handleDelete(user.email)}
                        className="absolute bottom-2 right-2 bg-red-600 hover:bg-red-700 text-white text-xs px-2 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
