import React from 'react';

const DateNavigator = ({ dateRange = "Mon, 2/4 - Sun, 2/10", progress = "27%" }) => {
  return (
    <div className="flex justify-between items-center mb-8">
      {/* Week Navigation */}
      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-gray-800 text-2xl font-light transition-colors">
          &lt;
        </button>
        <h2 className="text-2xl font-bold text-gray-800">
          {dateRange}
        </h2>
        <button className="text-gray-400 hover:text-gray-800 text-2xl font-light transition-colors">
          &gt;
        </button>
      </div>

      {/* Progress Summary */}
      <div className="text-gray-400 text-sm font-medium">
        <span className="text-gray-500 font-bold">{progress}</span> achieved
      </div>
    </div>
  );
};

export default DateNavigator;