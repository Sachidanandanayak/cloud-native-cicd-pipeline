import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [accentColor, setAccentColor] = useState('#3B82F6'); // Default blue

  useEffect(() => {
    // Update CSS variables when accent color changes
    document.documentElement.style.setProperty('--accent-blue', accentColor);
    
    // Calculate a slightly transparent version for glows
    let rgb = '';
    if (accentColor === '#3B82F6') rgb = '59, 130, 246'; // Blue
    else if (accentColor === '#8B5CF6') rgb = '139, 92, 246'; // Purple
    else if (accentColor === '#06B6D4') rgb = '6, 182, 212'; // Cyan
    else if (accentColor === '#10B981') rgb = '16, 185, 129'; // Green

    if (rgb) {
      document.documentElement.style.setProperty('--shadow-glow-blue', `0 0 20px rgba(${rgb}, 0.3)`);
    }
  }, [accentColor]);

  return (
    <ThemeContext.Provider value={{ accentColor, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
