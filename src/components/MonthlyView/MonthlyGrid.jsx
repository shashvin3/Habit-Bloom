import React from "react";

const MonthlyGrid = ({
  habits = [],
  habitStatus = {},
  toggleHabit,
  currentDate,
}) => {
  // 1. Logic to get real dates for the current month
  const getMonthDays = (viewDate) => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return Array.from(
      { length: daysInMonth },
      (_, i) => new Date(year, month, i + 1)
    );
  };

  const monthDays = getMonthDays(currentDate);
  const getDateKey = (date) => date.toISOString().split("T")[0];

  // 2. Updated Progress Calculation using real dates
  const calculateProgress = () => {
    if (habits.length === 0) return 0;
    const totalPossible = habits.length * monthDays.length;
    let earned = 0;
    habits.forEach((habit) => {
      monthDays.forEach((date) => {
        if (habitStatus[`${habit.id}-${getDateKey(date)}`] === 1) earned++;
      });
    });
    return Math.round((earned / totalPossible) * 100);
  };

  const progress = calculateProgress();

  if (!habits.length)
    return (
      <div className="text-center p-10 text-gray-400">
        Add a habit to start blooming!
      </div>
    );

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* PROGRESS CARD */}
      <div className="bg-white/70 backdrop-blur-md p-8 rounded-[40px] border border-white shadow-sm flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-black text-gray-800">Monthly Bloom</h3>
          <p className="text-lg font-bold text-[#8cc63f]">
            {progress}% Completed
          </p>
        </div>
        <div className="relative w-72 h-9 bg-[#fde2e9] rounded-full border-4 border-white overflow-hidden shadow-inner">
          <div
            className="absolute top-0 left-0 h-full bg-[#8cc63f] transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />

          <img
            src="/HeaderFlower.png"
            className="absolute top-1/2 -translate-y-1/2 w-10 h-10 transition-all duration-1000"
            style={{ left: `calc(${progress}% - 20px)` }}
            alt="flower"
          />
        </div>
      </div>

      <div className="bg-white/40 p-8 rounded-[40px] border border-white/50 overflow-x-auto">
        {/* DAY NUMBERS HEADER ROW */}
        <div className="flex gap-1 mb-6 ml-[132px]">
          {" "}
          {/* Margin matches the habit label width */}
          {monthDays.map((date) => (
            <div
              key={date.toString()}
              className="w-8 text-center text-[10px] font-black text-gray-400 uppercase"
            >
              {date.getDate()}
            </div>
          ))}
        </div>

        {/* HABIT ROWS */}
        {habits.map((habit) => (
          <div key={habit.id} className="flex gap-1 mb-3 items-center">
            <div className="w-28 flex-shrink-0 bg-[#8cc63f] text-white text-[10px] font-black py-2 rounded-xl text-center truncate mr-4 shadow-sm">
              {habit.name.toUpperCase()}
            </div>

            <div className="flex gap-1">
              {monthDays.map((date) => {
                const dateKey = getDateKey(date);
                const status = habitStatus[`${habit.id}-${dateKey}`] || 0;
                return (
                  <div
                    key={dateKey}
                    onClick={() => toggleHabit(habit.id, dateKey)}
                    className="w-8 h-8 bg-white/90 rounded-lg border border-pink-50 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-sm"
                  >
                    {status === 1 && (
                      <img
                        src="/heart.png"
                        className="w-5 h-5 object-contain"
                        alt="done"
                      />
                    )}
                    {status === 2 && (
                      <img
                        src="/brokenHeart.png"
                        className="w-5 h-5 object-contain"
                        alt="fail"
                      />
                    )}
                    {status === 0 && (
                      <div className="w-4 h-0.5 bg-gray-100 rounded-full"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MonthlyGrid;
