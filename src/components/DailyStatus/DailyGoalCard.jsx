import React from 'react';

const DailyGoalCard = ({ habit, isDone, onToggle, onDelete }) => {
  return (
    <div className={`group relative p-4 rounded-2xl mb-4 transition-all duration-300 ${
      isDone ? 'bg-[#fde2e9] border-transparent' : 'bg-white border border-gray-100 shadow-sm'
    }`}>
      {/* SUBTLE DELETE ICON: Only shows on hover */}
      <button 
        onClick={(e) => {
          e.stopPropagation(); // Prevents toggling the habit when deleting
          if(window.confirm("Delete this habit?")) onDelete();
        }}
        className="absolute -top-2 -right-2 bg-white text-gray-300 hover:text-red-400 border border-gray-100 rounded-full w-6 h-6 flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10"
      >
        <span className="text-[10px]">✕</span>
      </button>

      <div className="flex justify-between items-center">
        <div>
          <h4 className={`text-lg font-bold ${isDone ? 'text-gray-800' : 'text-gray-500'}`}>
            {habit.name}
          </h4>
          {isDone && (
            <span 
              onClick={onToggle}
              className="text-xs text-gray-400 underline cursor-pointer hover:text-[#f7a4b8]"
            >
              Undo
            </span>
          )}
        </div>

        <button
          onClick={onToggle}
          className={`px-4 py-1.5 rounded-full text-[10px] font-black transition-all ${
            isDone 
              ? 'bg-[#8cc63f] text-white shadow-md' 
              : 'text-[#f7a4b8] border border-[#fde2e9] hover:bg-pink-50'
          }`}
        >
          {isDone ? 'Completed' : 'Mark Complete'}
        </button>
      </div>
    </div>
  );
};

export default DailyGoalCard;