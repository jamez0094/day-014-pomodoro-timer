import React, { useState, useEffect, useRef, useCallback } from 'react';
import TimerDisplay from './components/TimerDisplay';
import TimerControls from './components/TimerControls';
import ModeSelector from './components/ModeSelector';
import SettingsModal from './components/SettingsModal';
import SettingsButton from './components/SettingsButton';

function App() {
  const defaultSettings = {
    pomodoro: 25, // minutes
    shortBreak: 5,  // minutes
    longBreak: 15,  // minutes
  };

  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem('pomodoroSettings');
    return savedSettings ? JSON.parse(savedSettings) : defaultSettings;
  });

  const [mode, setMode] = useState('pomodoro'); // 'pomodoro', 'shortBreak', 'longBreak'
  const [timeRemaining, setTimeRemaining] = useState(settings.pomodoro * 60);
  const [isActive, setIsActive] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const timerRef = useRef(null); // Ref to store interval ID

  // Function to get initial time for a mode
  const getInitialTime = useCallback((currentMode) => {
    switch (currentMode) {
      case 'pomodoro':
        return settings.pomodoro * 60;
      case 'shortBreak':
        return settings.shortBreak * 60;
      case 'longBreak':
        return settings.longBreak * 60;
      default:
        return settings.pomodoro * 60;
    }
  }, [settings]);

  // Effect to update timeRemaining when mode or settings change
  useEffect(() => {
    setTimeRemaining(getInitialTime(mode));
    setIsActive(false); // Pause timer when mode changes
  }, [mode, settings, getInitialTime]);

  // Timer logic
  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeRemaining === 0) {
      clearInterval(timerRef.current);
      setIsActive(false);
      // Optional: Play a sound or auto-switch mode (for simplicity, we stop the timer)
    }

    // Cleanup function
    return () => clearInterval(timerRef.current);
  }, [isActive, timeRemaining]);

  const handleStartPause = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setIsActive(false);
    setTimeRemaining(getInitialTime(mode));
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    // The useEffect above will handle resetting time and isActive
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('pomodoroSettings', JSON.stringify(newSettings));
    setIsSettingsModalOpen(false);
    // Recalculate time for current mode based on new settings
    setTimeRemaining(getInitialTime(mode));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <h1 className="text-5xl font-bold mb-12 tracking-wide text-red-500">Pomodoro Timer</h1>

      <div className="bg-gray-800 rounded-lg p-8 shadow-2xl flex flex-col items-center space-y-8">
        <ModeSelector currentMode={mode} onModeChange={handleModeChange} />
        <TimerDisplay time={timeRemaining} />
        <TimerControls
          isActive={isActive}
          onStartPause={handleStartPause}
          onReset={handleReset}
        />
        <SettingsButton onClick={() => setIsSettingsModalOpen(true)} />
      </div>

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onSaveSettings={handleSaveSettings}
      />
    </div>
  );
}

export default App;
