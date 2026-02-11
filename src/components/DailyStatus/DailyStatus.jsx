import React, { useState, useEffect, useMemo } from 'react';
import DailyGoalCard from './DailyGoalCard';

const DailyStatus = ({ habits = [], onDeleteHabit }) => {
  const today = new Date().getDate();
  
  const [habitStatus, setHabitStatus] = useState(() => {
    const saved = localStorage.getItem("habitbloom_month_status");
    return saved ? JSON.parse(saved) : {};
  });

  // 1. CALCUALTE STREAK
  const streak = useMemo(() => {
    let currentStreak = 0;
    let dayToCheck = today;

    while (dayToCheck > 0) {
      // Check if ALL habits were completed on this specific day
      const isDayComplete = habits.length > 0 && habits.every(h => 
        habitStatus[`${h.id}-${dayToCheck}`] === 1
      );

      if (isDayComplete) {
        currentStreak++;
        dayToCheck--;
      } else {
        // Stop counting if we hit a day that wasn't 100%
        break;
      }
    }
    return currentStreak;
  }, [habitStatus, habits, today]);

  // 2. PROGRESS CIRCLE MATH
  const totalHabits = habits.length;
  const completedCount = habits.filter(h => habitStatus[`${h.id}-${today}`] === 1).length;
  const percentage = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const toggleHabit = (habitId) => {
    const key = `${habitId}-${today}`;
    const newStatus = { ...habitStatus, [key]: habitStatus[key] === 1 ? 0 : 1 };
    setHabitStatus(newStatus);
    localStorage.setItem("habitbloom_month_status", JSON.stringify(newStatus));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* --- PROGRESS CIRCLE WITH STREAK HEART --- */}
      <div className="bg-white rounded-[35px] p-6 shadow-sm border border-gray-50 flex items-center gap-5">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="48" cy="48" r={radius} stroke="#fdf2f8" strokeWidth="8" fill="transparent" />
            <circle
              cx="48" cy="48" r={radius} stroke="#8cc63f" strokeWidth="8" fill="transparent"
              strokeDasharray={circumference}
              style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.8s ease', strokeLinecap: 'round' }}
            />
          </svg>
          
          {/* THE STREAK HEART */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {streak > 0 ? (
              <div className="flex flex-col items-center animate-bounce">
                <span className="text-xl"><img src="/Glowingheart.png" className="w-5 h-5 object-contain" alt="done" /></span>
                <span className="text-[10px] font-black text-[#f7a4b8] mt-[-4px]">{streak}d</span>
              </div>
            ) : (
              <span className="text-lg font-black text-[#8cc63f]">{percentage}%</span>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest">Daily Bloom</h4>
          <p className="text-[11px] font-bold text-gray-400">
            {percentage === 100 ?  (
    <span className="flex items-center gap-2">
      Full Bloom!
      <img
        src="/Bloomflower.png"
        className="w-5 h-5 object-contain"
        alt="done"
      />
    </span>
  )  : `${completedCount}/${totalHabits} completed`}
          </p>
        </div>
      </div>

      {/* --- HABIT LIST --- */}
      <div className="flex flex-col">
        {habits.map((habit) => (
          <DailyGoalCard 
            key={habit.id}
            habit={habit}
            isDone={habitStatus[`${habit.id}-${today}`] === 1}
            onToggle={() => toggleHabit(habit.id)}
            onDelete={() => onDeleteHabit(habit.id)} // Pass it here
          />
        ))}
      </div>
    </div>
  );
};

export default DailyStatus;