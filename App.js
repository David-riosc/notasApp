import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { initDB } from './db/database';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

function AppContent() {
  const { theme, themeLoaded } = useTheme();

  if (!themeLoaded) return null;

  return (
    <NavigationContainer>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme === 'dark' ? '#1a1a1a' : '#f5f5f5',
          },
          headerTintColor: theme === 'dark' ? '#fff' : '#000',
          tabBarStyle: {
            backgroundColor: theme === 'dark' ? '#1a1a1a' : '#f5f5f5',
            borderTopColor: theme === 'dark' ? '#333' : '#ddd',
          },
          tabBarActiveTintColor: '#4a90d9',
          tabBarInactiveTintColor: theme === 'dark' ? '#888' : '#aaa',
        }}
      >
        <Tab.Screen name="Inicio" options={{ tabBarLabel: 'Notas' }}>
          {() => <HomeScreen />}
        </Tab.Screen>
        <Tab.Screen name="Configuración">
          {() => <SettingsScreen />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    initDB().then(() => setDbReady(true));
  }, []);

  if (!dbReady) return null;

  return (
    <ThemeProvider dbReady={dbReady}>
      <AppContent />
    </ThemeProvider>
  );
}
