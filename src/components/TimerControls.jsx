import React from 'react';

function TimerControls({ isActive, onStartPause, onReset }) {
  return (
    <div className="flex space-x-4">
      <button
        onClick={onStartPause}
        className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg transition duration-200 ease-in-out transform hover:scale-105"
      >
        {isActive ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={onReset}
        className="px-8 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-full shadow-lg transition duration-200 ease-in-out transform hover:scale-105"
      >
        Reset
      </button>
    </div>
  );
}

export default TimerControls;
