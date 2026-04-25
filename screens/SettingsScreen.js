import React, { useState, useCallback } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getPreferences, updatePreference } from '../db/database';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { theme, toggleTheme } = useTheme();
  const [showOnlyImportant, setShowOnlyImportant] = useState(false);
  const [sortBy, setSortBy] = useState('date');

  const loadPreferences = async () => {
    const prefs = await getPreferences();
    if (prefs) {
      setShowOnlyImportant(prefs.showOnlyImportant === 1);
      setSortBy(prefs.sortBy);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPreferences();
    }, [])
  );

  const handleToggleImportant = async (value) => {
    setShowOnlyImportant(value);
    await updatePreference('showOnlyImportant', value ? 1 : 0);
  };

  const handleSortChange = async (value) => {
    setSortBy(value);
    await updatePreference('sortBy', value);
  };

  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Configuración</Text>

      <View style={styles.option}>
        <Text style={styles.label}>Solo notas importantes</Text>
        <Switch value={showOnlyImportant} onValueChange={handleToggleImportant} />
      </View>

      <View style={styles.option}>
        <Text style={styles.label}>Ordenar por</Text>
        <View style={styles.sortButtons}>
          <TouchableOpacity
            style={[styles.sortBtn, sortBy === 'date' && styles.sortActive]}
            onPress={() => handleSortChange('date')}
          >
            <Text style={[styles.sortText, sortBy === 'date' && styles.sortTextActive]}>Fecha</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sortBtn, sortBy === 'alpha' && styles.sortActive]}
            onPress={() => handleSortChange('alpha')}
          >
            <Text style={[styles.sortText, sortBy === 'alpha' && styles.sortTextActive]}>Alfabético</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.option}>
        <Text style={styles.label}>Tema oscuro</Text>
        <Switch value={theme === 'dark'} onValueChange={toggleTheme} />
      </View>
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === 'dark' ? '#1a1a1a' : '#f5f5f5',
      padding: 16,
    },
    heading: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme === 'dark' ? '#fff' : '#000',
      marginBottom: 24,
    },
    option: {
      backgroundColor: theme === 'dark' ? '#333' : '#fff',
      padding: 16,
      borderRadius: 8,
      marginBottom: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    label: {
      fontSize: 16,
      color: theme === 'dark' ? '#fff' : '#000',
    },
    sortButtons: {
      flexDirection: 'row',
      gap: 8,
    },
    sortBtn: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 6,
      backgroundColor: theme === 'dark' ? '#555' : '#ddd',
    },
    sortActive: {
      backgroundColor: '#4a90d9',
    },
    sortText: {
      color: theme === 'dark' ? '#ccc' : '#666',
    },
    sortTextActive: {
      color: '#fff',
    },
  });
