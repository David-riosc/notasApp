import React, { createContext, useContext, useState, useEffect } from 'react';
import { getPreferences, updatePreference } from '../db/database';

const ThemeContext = createContext();

export function ThemeProvider({ children, dbReady }) {
  const [theme, setTheme] = useState('light');
  const [themeLoaded, setThemeLoaded] = useState(false);

  // Al iniciar, recuperar el tema guardado en la base de datos
  useEffect(() => {
    if (!dbReady) return;

    const loadTheme = async () => {
      try {
        const prefs = await getPreferences();
        if (prefs && prefs.theme) {
          setTheme(prefs.theme);
        }
        // Si no hay tema guardado, se queda con 'light' (por defecto)
      } catch (error) {
        console.warn('Error al cargar el tema:', error);
      } finally {
        setThemeLoaded(true);
      }
    };

    loadTheme();
  }, [dbReady]);

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    try {
      await updatePreference('theme', newTheme);
    } catch (error) {
      console.warn('Error al guardar el tema:', error);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeLoaded }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider');
  }
  return context;
}
