import React, { useState } from 'react';
import HabitBloomLogo from './HabitBloomLogo';

const Header = ({ currentDate, setCurrentDate }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Formatting the dynamic date for the button
  const dateOptions = { weekday: 'short', month: 'short', day: 'numeric' };
  const formattedDate = selectedDate.toLocaleDateString('en-US', dateOptions);

  // Generate simple array for calendar days
  const daysInMonth = 31;
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <header className="w-full px-12 pt-6 relative">
      <div className="flex justify-between items-center mb-2">
        <HabitBloomLogo />

        <div className="flex items-center gap-2 relative">
          <img 
            src="/calender.png" 
            alt="calendar" 
            className="w-6 h-6 object-contain cursor-pointer hover:rotate-12 transition-transform" 
            onClick={() => setShowCalendar(!showCalendar)}
          />
          <button 
            onClick={() => setShowCalendar(!showCalendar)}
            className="bg-[#8cc63f] text-white font-bold px-4 py-1.5 rounded-lg text-sm hover:bg-[#7ab332] transition-colors"
          >
            {formattedDate}
          </button>

          {/* INTERACTIVE CALENDAR DROPDOWN */}
          {showCalendar && (
            <div className="absolute right-0 top-12 bg-white border-4 border-[#fde2e9] p-6 rounded-[30px] shadow-2xl z-50 w-72 animate-fade-in">
              <div className="flex justify-between items-center mb-4">
                <span className="font-black text-gray-800">January 2026</span>
                <button onClick={() => setShowCalendar(false)} className="text-[#f7a4b8] text-[10px] font-black uppercase">Close</button>
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-[10px] text-center font-bold text-gray-400 mb-2">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>

              <div className="grid grid-cols-7 gap-1">
                {daysArray.map((day) => (
                  <button
                    key={day}
                    onClick={() => {
                      const newDate = new Date();
                      newDate.setDate(day);
                      setCurrentDate(newDate);
                      setShowCalendar(false);
                    }}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                      day === selectedDate.getDate()
                        ? 'bg-[#8cc63f] text-white shadow-md'
                        : 'hover:bg-[#fdf2f8] text-gray-500'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <hr className="border-t border-gray-100 w-full" />
    </header>
  );
};

export default Header;