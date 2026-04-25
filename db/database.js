import * as SQLite from 'expo-sqlite';

let db = null;

export const getDb = async () => {
  if (db) return db;
  db = await SQLite.openDatabaseAsync('notas.db');
  return db;
};

export const initDB = async () => {
  const database = await getDb();
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      content TEXT,
      isImportant INTEGER
    );
    CREATE TABLE IF NOT EXISTS preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      showOnlyImportant INTEGER,
      sortBy TEXT,
      theme TEXT DEFAULT 'light'
    );
  `);
  // Agregar columna theme si no existe (para migraciones de versiones anteriores)
  try {
    await database.runAsync('ALTER TABLE preferences ADD COLUMN theme TEXT DEFAULT \'light\'');
  } catch (e) {
    // La columna ya existe, ignorar el error
  }
  const row = await database.getFirstAsync('SELECT COUNT(*) as count FROM preferences');
  if (row.count === 0) {
    await database.runAsync('INSERT INTO preferences (showOnlyImportant, sortBy, theme) VALUES (?, ?, ?)', [0, 'date', 'light']);
  }
};

export const getNotes = async () => {
  const database = await getDb();
  return await database.getAllAsync('SELECT * FROM notes');
};

export const addNote = async (title, content) => {
  const database = await getDb();
  await database.runAsync('INSERT INTO notes (title, content, isImportant) VALUES (?, ?, ?)', [title, content, 0]);
};

export const deleteNote = async (id) => {
  const database = await getDb();
  await database.runAsync('DELETE FROM notes WHERE id = ?', [id]);
};

export const toggleImportant = async (id, value) => {
  const database = await getDb();
  await database.runAsync('UPDATE notes SET isImportant = ? WHERE id = ?', [value, id]);
};

export const getPreferences = async () => {
  const database = await getDb();
  return await database.getFirstAsync('SELECT * FROM preferences');
};

export const updatePreference = async (key, value) => {
  const database = await getDb();
  await database.runAsync(`UPDATE preferences SET ${key} = ? WHERE id = 1`, [value]);
};
