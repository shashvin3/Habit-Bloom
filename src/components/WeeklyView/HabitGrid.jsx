import React, { useState, useEffect } from "react";

// 1. Accept 'habits' as a prop from App.jsx
const HabitGrid = ({
  habits = [],
  habitStatus = {},
  toggleHabit,
  currentDate,
  onPrev,
  onNext,
}) => {
  const days = ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"];

  const getWeekDays = (viewDate) => {
    const startOfWeek = new Date(viewDate);
    // Adjust to Monday (0 is Sunday, 1 is Monday)
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);

    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      return d;
    });
  };

  const weekDays = getWeekDays(currentDate);
  const getDateKey = (date) => date.toISOString().split("T")[0];

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  const weekRange = `${formatDate(weekDays[0])} - ${formatDate(weekDays[6])}`;

  //habitGrid
 const calculateWeeklyProgress = () => {
    if (habits.length === 0) return 0;
    
    const totalPossible = habits.length * 7;
    let earned = 0;

    weekDays.forEach(date => {
      const dateKey = getDateKey(date); // Get "2026-01-28" etc.
      
      habits.forEach(habit => {
        if (habitStatus[`${habit.id}-${dateKey}`] === 1) {
          earned++;
        }
      });
    });

    return Math.round((earned / totalPossible) * 100);
  };
  
  if (!habits || habits.length === 0) {
    return (
      <div className="p-10 text-center text-gray-400">
        No habits added yet. Click + to start!
      </div>
    );
  }

  return (
    <div className="w-full bg-white/50 p-6 rounded-3xl shadow-sm border border-pink-50">
      {/* Date Navigation & Progress */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <button
            onClick={onPrev}
            className="text-gray-300 hover:text-[#8cc63f] font-black text-2xl transition-all hover:scale-125"
          >
            &lt;
          </button>
          <h2 className="text-xl font-bold text-gray-800">{weekRange}</h2>
          <button
            onClick={onNext}
            className="text-gray-300 hover:text-[#8cc63f] font-black text-xl transition-colors"
          >
            &gt;
          </button>
        </div>

        <div className="relative w-48 h-6 bg-[#fde2e9] rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[#8cc63f] transition-all duration-500 ease-out"
            style={{ width: `${calculateWeeklyProgress()}%` }}
          ></div>
          {/* Flower icon follows the progress */}
          <img
            src="/HeaderFlower.png"
            className="absolute top-1/2 -translate-y-1/2 w-8 h-8 transition-all duration-500"
            style={{ left: `calc(${calculateWeeklyProgress()}% - 15px)` }}
            alt="progress"
          />
        </div>
      </div>

      <div className="grid grid-cols-8 gap-y-8 items-center mt-6 px-2">
        {/* --- THIS IS THE PART YOU ASKED FOR --- */}
        <div className="col-span-1 text-gray-400 font-bold text-xs uppercase">
          Habits
        </div>
        {weekDays.map((date) => (
          <div key={date.toString()} className="text-center">
            <div className="text-[10px] text-gray-400 font-bold uppercase">
              {date.toLocaleDateString("en-US", { weekday: "short" })}
            </div>
            <div className="text-lg font-black text-gray-700">
              {date.getDate()}
            </div>
          </div>
        ))}

        {/* 3. Map through the DYNAMIC habits prop */}
        {habits.map((habit) => (
          <React.Fragment key={habit.id}>
            <div className="col-span-1 flex items-center text-gray-600 font-bold text-lg">
              {habit.name} {habit.icon}
            </div>

            {weekDays.map((date) => {
              const dateKey = getDateKey(date);
              const status = habitStatus[`${habit.id}-${dateKey}`] || 0;
              return (
                <div
                  key={dateKey}
                  className="flex justify-center items-center cursor-pointer"
                  onClick={() => toggleHabit(habit.id, dateKey)}
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-white/40">
                    {status === 0 && (
                      <div className="w-8 h-0.5 bg-gray-200 rounded-full"></div>
                    )}
                    {status === 1 && (
                      <img
                        src="/heart.png"
                        className="w-7 h-7 object-contain"
                      />
                    )}
                    {status === 2 && (
                      <img
                        src="/brokenHeart.png"
                        className="w-7 h-7 object-contain"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default HabitGrid;
