import React from 'react';

function ModeSelector({ currentMode, onModeChange }) {
  const modes = [
    { key: 'pomodoro', label: 'Pomodoro' },
    { key: 'shortBreak', label: 'Short Break' },
    { key: 'longBreak', label: 'Long Break' },
  ];

  return (
    <div className="flex bg-gray-700 rounded-full p-1 shadow-inner">
      {modes.map((mode) => (
        <button
          key={mode.key}
          onClick={() => onModeChange(mode.key)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition duration-200 ease-in-out ${
            currentMode === mode.key
              ? 'bg-red-500 text-white shadow-md'
              : 'text-gray-300 hover:bg-gray-600'
          }`}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}

export default ModeSelector;
