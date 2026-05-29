import { open } from '@op-engineering/op-sqlite';

const db = open({ name: 'notes.db' });

export const initDatabase = async () => {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    );
  `);
  await db.execute(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      content TEXT,
      created_at TEXT NOT NULL,
      latitude REAL,
      longitude REAL
    );
  `);
};


export const registerUser = async ({ username, email, password }) => {
  const existing = await db.execute(
    'SELECT * FROM users WHERE email = ?',
    [email],
  );
  if (existing.rows.length > 0) {
    throw new Error('Email already exists');
  }
  await db.execute(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, password],
  );
  const result = await db.execute(
    'SELECT * FROM users WHERE email = ?',
    [email],
  );
  return result.rows[0];
};

export const loginUser = async ({ email, password }) => {
  const result = await db.execute(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, password],
  );
  if (result.rows.length === 0) {
    throw new Error('Invalid email or password');
  }
  return result.rows[0];
};


const rowToNote = ({ user_id, created_at, ...rest }) => ({
  ...rest,
  userId: user_id,
  createdAt: created_at,
});

export const createNote = async ({ userId, title, content, latitude, longitude }) => {
  await db.execute(
    `INSERT INTO notes (user_id, title, content, created_at, latitude, longitude)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [userId, title, content, new Date().toISOString(), latitude, longitude],
  );
  const result = await db.execute(
    'SELECT * FROM notes WHERE user_id = ? ORDER BY id DESC LIMIT 1',
    [userId],
  );
  return rowToNote(result.rows[0]);
};

export const getNotesByUser = async userId => {
  const result = await db.execute(
    
    'SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
  );
  return result.rows.map(rowToNote);
};

export const deleteNote = async noteId => {
  await db.execute('DELETE FROM notes WHERE id = ?', [noteId]);
};
