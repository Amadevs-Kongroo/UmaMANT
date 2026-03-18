import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export async function openDb() {
  return open({
    filename: path.join(__dirname, '../../../database/races.db'),
    driver: sqlite3.Database
  })
}

export async function initializeDb() {
  const db = await openDb()
  
  await db.exec(`
    CREATE TABLE IF NOT EXISTS races (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      turn_number INTEGER NOT NULL,
      year INTEGER NOT NULL,
      month INTEGER NOT NULL,
      name TEXT NOT NULL,
      location TEXT,
      has_keyword BOOLEAN DEFAULT 0,
      keyword_text TEXT,
      is_rerun BOOLEAN DEFAULT 0,
      original_date TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bonuses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      requirement_type TEXT,
      requirement_value TEXT,
      bonus_amount INTEGER
    );

    CREATE TABLE IF NOT EXISTS race_bonuses (
      race_id INTEGER,
      bonus_id INTEGER,
      FOREIGN KEY(race_id) REFERENCES races(id),
      FOREIGN KEY(bonus_id) REFERENCES bonuses(id)
    );
  `)

  console.log('Database initialized')
  return db
}
