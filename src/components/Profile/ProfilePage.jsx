import React, { useState, useEffect } from "react";
import { logOut } from "../../firebaseUtils";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

const ProfilePage = ({ user, habits, habitStatus, onLogout, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [userName, setUserName] = useState("Bloom Explorer");

  // Load Display Name from Firestore
 useEffect(() => {
    const loadProfile = async () => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const snap = await getDoc(docRef);
        if (snap.exists() && snap.data().displayName) {
          setUserName(snap.data().displayName);
        }
      }
    };
    loadProfile();
  }, [user]);

  // Save Name to Firestore
  const handleNameSave = async () => {
    setIsEditing(false);
    if (user) {
      const docRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, { displayName: userName }, { merge: true });
    }
  };

  // --- STATS CALCULATIONS ---
  const activeHabitsCount = habits.length;

  const heartsEarned = Object.values(habitStatus).filter(
    (status) => status === 1,
  ).length;
  const totalHearts = Object.values(habitStatus).filter((s) => s === 1).length;

  const calculateStreak = () => {
    const datesWithHearts = new Set();
    Object.keys(habitStatus).forEach(key => {
      if (habitStatus[key] === 1) {
        // key format is usually "habitID-YYYY-MM-DD"
        const datePart = key.split('-').slice(1).join('-'); 
        datesWithHearts.add(datePart);
      }
    });
    return datesWithHearts.size;
  };

  return (
    <div className="relative bg-white/40 p-12 rounded-[50px] border border-white/60 shadow-sm max-w-5xl mx-auto">
      {" "}
     <button onClick={onBack} className="absolute top-8 left-8 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform text-gray-400 border border-gray-100">
        <span className="text-xl">←</span>
      </button>
      <div className="flex flex-col items-center mb-12">
        <div className="relative group">
          <img
            src="/profile.png"
            alt="profile"
            className="w-32 h-32 rounded-full border-8 border-white shadow-md mb-4"
          />
          <button
            onClick={() => (isEditing ? handleNameSave() : setIsEditing(true))}
            className="absolute bottom-4 right-0 bg-[#8cc63f] w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-white text-xs hover:scale-110 transition-all shadow-md"
          >
            {isEditing ? "✓" : "✎"}
          </button>
        </div>

        {isEditing ? (
          <input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            onBlur={handleNameSave}
            autoFocus
            className="text-3xl font-black text-gray-800 text-center bg-white/50 border-b-2 border-[#8cc63f] outline-none rounded-t-lg px-2"
          />
        ) : (
          <h2 className="text-3xl font-black text-gray-800">{userName}</h2>
        )}
        <p className="text-gray-400 font-bold mt-1">
          {user?.email || "Guest User"}
        </p>
      </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[#f0f9ff] p-8 rounded-[35px] text-center border-b-4 border-[#bae6fd]">
          <p className="text-4xl font-black text-[#0ea5e9]">{activeHabitsCount}</p>
          <p className="text-[10px] font-black text-[#0ea5e9] uppercase tracking-widest">Active Habits</p>
        </div>
        <div className="bg-[#fdf2f8] p-8 rounded-[35px] text-center border-b-4 border-[#fce7f3]">
          <p className="text-4xl font-black text-[#f7a4b8]">{heartsEarned}</p>
          <p className="text-[10px] font-black text-[#f7a4b8] uppercase tracking-widest">Hearts Earned</p>
        </div>
        <div className="bg-[#fff9e6] p-8 rounded-[35px] text-center border-b-4 border-[#f9eec2]">
          <p className="text-4xl font-black text-[#fbc02d]">{calculateStreak()} Days</p>
          <p className="text-[10px] font-black text-[#fbc02d] uppercase tracking-widest">Total Days Bloomed</p>
        </div>
      </div>
     <div className="bg-white/80 p-10 rounded-[40px] shadow-inner">
        <h3 className="text-xl font-black text-[#1e293b] mb-6">Account Actions</h3>

        <button
          onClick={onLogout}
          className="w-full py-5 bg-red-50 text-red-400 rounded-[30px] font-black hover:bg-red-100 transition-colors border-2 border-dashed border-red-200"
        >
          Logout from Bloom
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
