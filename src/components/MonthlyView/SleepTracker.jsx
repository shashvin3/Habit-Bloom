import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { doc, setDoc } from "firebase/firestore"; // Ensure this is imported!
import { db } from "../../firebase"; // Ensure path is correct

const SleepTracker = ({ sleepData = [], setSleepData, user }) => {
  // 1. Robust Initialization: Ensures we ALWAYS have an array
  
  const [dayInput, setDayInput] = useState('');
  const [hoursInput, setHoursInput] = useState('');


const handleUpdateSleep = async (e) => {
    e.preventDefault(); 
    const day = parseInt(dayInput);
    const hours = parseFloat(hoursInput);

    if (isNaN(day) || isNaN(hours) || day < 1 || day > 31) return;

    const updatedSleep = [...sleepData, { day, hours }];

    setSleepData(updatedSleep);

    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, { sleepData: updatedSleep }, { merge: true });
  }

    setDayInput('');
    setHoursInput('');
};


  // Safe calculation for the Stat Card
  const bestSleep = Array.isArray(sleepData) && sleepData.length > 0 
    ? [...sleepData].sort((a, b) => b.hours - a.hours)[0] 
    : null;

  return (
    <div className="bg-white/40 p-8 rounded-[40px] border border-white/60 shadow-sm flex flex-col gap-6">
      <form onSubmit={handleUpdateSleep} className="flex flex-wrap items-center gap-4 bg-white/50 p-4 rounded-2xl border border-pink-50">
        <span className="text-[#f7a4b8] font-bold text-sm ml-2">Log Sleep:</span>
        <input 
          type="number" 
          placeholder="Day" 
          value={dayInput}
          onChange={(e) => setDayInput(e.target.value)}
          className="w-20 px-3 py-2 rounded-xl border-none bg-white text-sm shadow-sm outline-none"
        />
        <input 
          type="number" 
          step="0.1"
          placeholder="Hrs" 
          value={hoursInput}
          onChange={(e) => setHoursInput(e.target.value)}
          className="w-20 px-3 py-2 rounded-xl border-none bg-white text-sm shadow-sm outline-none"
        />
        <button type="submit" className="bg-[#8cc63f] text-white px-6 py-2 rounded-xl font-bold text-sm hover:scale-105 transition-transform">
          Update
        </button>
      </form>

     <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* 2. TITLE & ICON */}
        <div className="flex flex-col items-center text-center w-32">
          <h2 className="text-[#8cc63f] font-black text-2xl leading-tight mb-2">SLEEP <br/> TRACKER</h2>
          <img src="/moon.png" alt="moon" className="w-20 h-20" />
        </div>


        <div className="flex-grow h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sleepData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
              <YAxis hide domain={[0, 12]} />
              <Tooltip contentStyle={{ borderRadius: '15px', border: 'none' }} />
              <Area type="monotone" dataKey="hours" stroke="#f7a4b8" strokeWidth={3} fill="#fde2e9" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* The Stat Card matching your screenshot */}
       <div className="bg-[#fde2e9] p-6 rounded-[30px] flex items-center gap-4 min-w-[240px] shadow-sm">
          <img src="/sleepingOtter.png" alt="otter" className="w-25 h-25 object-contain" />
          <div>
            <p className="text-[#f7a4b8] text-sm font-bold">Best Sleep :</p>
            <p className="text-gray-700 font-black text-lg">
              {bestSleep ? `${bestSleep.hours} Hrs (Day ${bestSleep.day})` : 'No data yet'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SleepTracker;