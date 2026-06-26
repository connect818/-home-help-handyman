import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'app.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize schema
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, 
      business_name TEXT, 
      email TEXT UNIQUE, 
      password_hash TEXT, 
      phone TEXT,
      service_area TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY, 
      user_id TEXT,
      contact_name TEXT, 
      phone TEXT, 
      email TEXT, 
      address TEXT,
      issue TEXT,
      industry TEXT,
      source TEXT, 
      status TEXT, 
      notes TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS lead_pool (
      id TEXT PRIMARY KEY, 
      contact_name TEXT, 
      phone TEXT, 
      email TEXT, 
      industry TEXT, 
      source TEXT, 
      address TEXT,
      issue TEXT,
      created_at TEXT
    );
`);

export default db;
