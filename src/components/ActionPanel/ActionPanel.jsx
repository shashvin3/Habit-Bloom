import React from 'react';

const ActionPanel = ({ activeView, setActiveView, onAddClick }) => {
  const views = ['Week', 'Month', 'Notes'];

  return (
    <div className="flex items-center gap-6">
      <div className="flex gap-2 bg-[#fde2e9] p-1 rounded-full">
        {views.map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              activeView === view ? 'bg-[#f7a4b8] text-white' : 'text-[#f7a4b8]'
            }`}
          >
            {view}
          </button>
        ))}
      </div>

      <button 
        onClick={onAddClick} // Make sure this line exists!
        className="bg-[#8cc63f] text-white px-6 py-2 rounded-full font-black flex items-center gap-2"
      >
        <span>+</span> Add Habit
      </button>
    </div>
  );
};

export default ActionPanel;