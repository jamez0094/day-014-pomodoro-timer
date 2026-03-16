import React, { useState, useEffect } from 'react';

function SettingsModal({ isOpen, onClose, settings, onSaveSettings }) {
  const [pomodoroDuration, setPomodoroDuration] = useState(settings.pomodoro);
  const [shortBreakDuration, setShortBreakDuration] = useState(settings.shortBreak);
  const [longBreakDuration, setLongBreakDuration] = useState(settings.longBreak);

  // Update internal state when settings prop changes (e.g., initial load or external update)
  useEffect(() => {
    setPomodoroDuration(settings.pomodoro);
    setShortBreakDuration(settings.shortBreak);
    setLongBreakDuration(settings.longBreak);
  }, [settings]);

  if (!isOpen) return null;

  const handleSave = () => {
    const newSettings = {
      pomodoro: Math.max(1, parseInt(pomodoroDuration, 10) || 25), // Ensure at least 1 minute
      shortBreak: Math.max(1, parseInt(shortBreakDuration, 10) || 5),
      longBreak: Math.max(1, parseInt(longBreakDuration, 10) || 15),
    };
    onSaveSettings(newSettings);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg p-8 shadow-2xl w-full max-w-md text-white">
        <h2 className="text-3xl font-bold mb-6 text-red-400 text-center">Settings</h2>

        <div className="space-y-4 mb-8">
          <div>
            <label htmlFor="pomodoro" className="block text-gray-300 text-sm font-medium mb-1">
              Pomodoro Duration (minutes)
            </label>
            <input
              type="number"
              id="pomodoro"
              value={pomodoroDuration}
              onChange={(e) => setPomodoroDuration(e.target.value)}
              min="1"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-red-500 focus:border-red-500 text-lg"
            />
          </div>
          <div>
            <label htmlFor="shortBreak" className="block text-gray-300 text-sm font-medium mb-1">
              Short Break Duration (minutes)
            </label>
            <input
              type="number"
              id="shortBreak"
              value={shortBreakDuration}
              onChange={(e) => setShortBreakDuration(e.target.value)}
              min="1"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-red-500 focus:border-red-500 text-lg"
            />
          </div>
          <div>
            <label htmlFor="longBreak" className="block text-gray-300 text-sm font-medium mb-1">
              Long Break Duration (minutes)
            </label>
            <input
              type="number"
              id="longBreak"
              value={longBreakDuration}
              onChange={(e) => setLongBreakDuration(e.target.value)}
              min="1"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-red-500 focus:border-red-500 text-lg"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-full transition duration-200 ease-in-out"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full transition duration-200 ease-in-out"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsModal;
