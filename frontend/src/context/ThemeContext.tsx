import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark'; // only dark mode

interface ThemeContextType {
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme] = useState<Theme>('dark'); // default dark, never changes

  useEffect(() => {
    // Ensure the root has dark class for any existing dark: utilities (optional)
    document.documentElement.classList.add('dark');
    // Set CSS variables for dark palette (can also be in index.css)
    document.documentElement.style.setProperty('--bg-primary', '#080D18');
    document.documentElement.style.setProperty('--bg-secondary', '#101827');
    document.documentElement.style.setProperty('--text-primary', '#FFFFFF');
    document.documentElement.style.setProperty('--text-secondary', '#E2E8F0');
    document.documentElement.style.setProperty('--border-color', '#263449');
    document.documentElement.style.setProperty('--glow-color', 'rgba(0,200,232,0.15)'); // cyan glow
  }, []);

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
