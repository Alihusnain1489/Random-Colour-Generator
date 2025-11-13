'use client';

import { useState } from 'react';

export default function ColorWidget() {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    const newToggleState = !isToggled;
    setIsToggled(newToggleState);
    
    // Generate a new random color every time the toggle changes
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setBackgroundColor(randomColor);
  };

  return (
    <div 
      className="w-full flex items-center justify-center transition-colors duration-300"
      style={{ 
        height: '80vh',
        backgroundColor: backgroundColor 
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <span className="text-white text-lg font-semibold drop-shadow-lg">
            {isToggled ? 'ON' : 'OFF'}
          </span>
          <div className="relative">
            <input
              type="checkbox"
              checked={isToggled}
              onChange={handleToggle}
              className="sr-only"
            />
            <div
              className={`w-16 h-8 rounded-full transition-colors duration-300 ${
                isToggled ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  isToggled ? 'translate-x-8' : 'translate-x-0'
                }`}
              />
            </div>
          </div>
        </label>
        {isToggled && (
          <div className="text-white text-sm font-medium drop-shadow-lg mt-2">
            Color: {backgroundColor.toUpperCase()}
          </div>
        )}
      </div>
    </div>
  );
}

