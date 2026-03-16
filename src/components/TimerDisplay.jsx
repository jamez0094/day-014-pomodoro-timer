import React from 'react';

function TimerDisplay({ time }) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const formatTime = (value) => String(value).padStart(2, '0');

  return (
    <div className="text-8xl font-extrabold tracking-tight text-red-400">
      {formatTime(minutes)}:{formatTime(seconds)}
    </div>
  );
}

export default TimerDisplay;
