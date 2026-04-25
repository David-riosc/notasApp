import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function NoteItem({ note, onDelete, onToggleImportant }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.text}>{note.content}</Text>
      </View>
      <View style={styles.buttons}>
        <TouchableOpacity
          onPress={() => onToggleImportant(note.id, note.isImportant ? 0 : 1)}
          style={[styles.btn, note.isImportant ? styles.importantActive : styles.importantInactive]}
        >
          <Text style={styles.btnText}>{note.isImportant ? '★' : '☆'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(note.id)} style={[styles.btn, styles.deleteBtn]}>
          <Text style={styles.btnText}>✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: theme === 'dark' ? '#333' : '#fff',
      padding: 12,
      marginBottom: 8,
      borderRadius: 8,
      alignItems: 'center',
    },
    content: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme === 'dark' ? '#fff' : '#000',
    },
    text: {
      fontSize: 14,
      color: theme === 'dark' ? '#ccc' : '#666',
      marginTop: 4,
    },
    buttons: {
      flexDirection: 'row',
      gap: 8,
    },
    btn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
    },
    btnText: {
      fontSize: 18,
      color: '#fff',
    },
    importantActive: {
      backgroundColor: '#f5a623',
    },
    importantInactive: {
      backgroundColor: '#888',
    },
    deleteBtn: {
      backgroundColor: '#e74c3c',
    },
  });
