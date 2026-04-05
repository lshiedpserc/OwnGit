import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbDir = path.join(process.cwd(), '.owngit');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(path.join(dbDir, 'owngit.db'));

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'developer'
  );

  CREATE TABLE IF NOT EXISTS repositories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    path TEXT NOT NULL,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS sync_status (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    repo_id INTEGER,
    last_sync_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT,
    FOREIGN KEY(repo_id) REFERENCES repositories(id)
  );
`);

// Insert default user and repo if empty
const userCount = db.prepare('SELECT count(*) as count FROM users').get() as { count: number };
if (userCount.count === 0) {
  db.prepare('INSERT INTO users (username, role) VALUES (?, ?)').run('architect_dev', 'admin');
}

const repoCount = db.prepare('SELECT count(*) as count FROM repositories').get() as { count: number };
if (repoCount.count === 0) {
  db.prepare('INSERT INTO repositories (name, path, description) VALUES (?, ?, ?)').run('Project-Phoenix', process.cwd(), 'Developer console code management platform.');
}

export default db;