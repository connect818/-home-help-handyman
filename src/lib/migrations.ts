import db from './db';

export function runMigrations() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, 
      business_name TEXT, 
      email TEXT UNIQUE, 
      password_hash TEXT, 
      industry TEXT, 
      subscription_tier TEXT, 
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY, 
      user_id TEXT, 
      company TEXT, 
      contact_name TEXT, 
      phone TEXT, 
      email TEXT, 
      industry TEXT, 
      source TEXT, 
      status TEXT, 
      delivered_at TEXT, 
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS lead_pool (
      id TEXT PRIMARY KEY, 
      company TEXT, 
      contact_name TEXT, 
      phone TEXT, 
      email TEXT, 
      industry TEXT, 
      source TEXT, 
      created_at TEXT
    );
  `);
}
