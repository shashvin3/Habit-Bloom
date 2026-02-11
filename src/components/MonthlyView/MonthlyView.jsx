import React from "react";
import MonthlyGrid from "./MonthlyGrid";
import SleepTracker from "./SleepTracker";

const MonthlyView = ({
  habits,
  habitStatus,
  toggleHabit,
  currentDate,
  sleepData,
  setSleepData,
  user,
}) => {
  const monthName = currentDate.toLocaleDateString("default", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col gap-8">
      {/* 1. Month Navigation (Progress slider removed from here) */}
      {/* FIXED: Dynamic Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-800">{monthName}</h2>
        <p className="text-gray-500 font-bold">
          Your blooming progress this month
        </p>
      </div>

      {/* 2. Horizontal Habit Timeline Grid (This contains the dynamic bar) */}
      <MonthlyGrid
        habits={habits}
        habitStatus={habitStatus}
        toggleHabit={toggleHabit}
        currentDate={currentDate}
        e
      />

      {/* 3. Sleep Tracker Section */}
      <SleepTracker
        sleepData={sleepData}
        setSleepData={setSleepData}
        user={user}
      />
    </div>
  );
};

export default MonthlyView;
