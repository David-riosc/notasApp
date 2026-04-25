import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getNotes, addNote, deleteNote, toggleImportant, getPreferences } from '../db/database';
import { useTheme } from '../context/ThemeContext';
import NoteItem from '../components/NoteItem';

export default function HomeScreen() {
  const { theme } = useTheme();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [search, setSearch] = useState('');
  const [preferences, setPreferences] = useState({ showOnlyImportant: 0, sortBy: 'date' });

  const loadData = async () => {
    const prefs = await getPreferences();
    if (prefs) setPreferences(prefs);
    const allNotes = await getNotes();
    setNotes(allNotes);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleAdd = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'El título es obligatorio');
      return;
    }
    await addNote(title, content);
    setTitle('');
    setContent('');
    loadData();
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    loadData();
  };

  const handleToggleImportant = async (id, value) => {
    await toggleImportant(id, value);
    loadData();
  };

  const getFilteredNotes = () => {
    let filtered = [...notes];
    if (preferences.showOnlyImportant) {
      filtered = filtered.filter((n) => n.isImportant === 1);
    }
    if (search.trim()) {
      filtered = filtered.filter(
        (n) =>
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.content.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (preferences.sortBy === 'alpha') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      filtered.sort((a, b) => b.id - a.id);
    }
    return filtered;
  };

  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mis Notas</Text>
      <TextInput
        style={styles.input}
        placeholder="Buscar..."
        placeholderTextColor={theme === 'dark' ? '#888' : '#aaa'}
        value={search}
        onChangeText={setSearch}
      />
      <View style={styles.separator} />
      <TextInput
        style={styles.input}
        placeholder="Título"
        placeholderTextColor={theme === 'dark' ? '#888' : '#aaa'}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Contenido"
        placeholderTextColor={theme === 'dark' ? '#888' : '#aaa'}
        value={content}
        onChangeText={setContent}
      />
      <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
        <Text style={styles.addBtnText}>Agregar Nota</Text>
      </TouchableOpacity>
      <FlatList
        data={getFilteredNotes()}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onDelete={handleDelete}
            onToggleImportant={handleToggleImportant}
          />
        )}
        style={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No hay notas</Text>}
      />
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
      marginBottom: 16,
    },
    input: {
      backgroundColor: theme === 'dark' ? '#333' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000',
      padding: 12,
      borderRadius: 8,
      marginBottom: 8,
      fontSize: 16,
    },
    separator: {
      height: 16,
    },
    addBtn: {
      backgroundColor: '#4a90d9',
      padding: 14,
      borderRadius: 8,
      alignItems: 'center',
      marginBottom: 16,
    },
    addBtnText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    list: {
      flex: 1,
    },
    empty: {
      textAlign: 'center',
      color: '#888',
      marginTop: 20,
      fontSize: 16,
    },
  });
