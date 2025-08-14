import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('userdb.db');

// Create the users table if it doesn't exist
db.transaction(tx => {
  tx.executeSql(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT
    );`,
    [],
    () => console.log('Users table created successfully'),
    (_, error) => console.error('Error creating users table:', error)
  );
});

export default db;