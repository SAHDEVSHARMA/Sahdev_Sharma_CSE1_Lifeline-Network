/**
 * Backend Database Configuration and Utilities
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// In a real application, you would use environment variables for database configuration
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'database.sqlite');

let db = null;

function initializeDatabase() {
  if (db) {
    return db;
  }

  db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
      console.error('Error opening database:', err.message);
      throw err;
    }
    console.log('Connected to SQLite database');
  });

  // Initialize tables
  createTables();
  
  return db;
}

function createTables() {
  const tables = [
    `CREATE TABLE IF NOT EXISTS emergency_requests (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      patient_name TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL,
      driver_id TEXT,
      hospital_id TEXT
    )`,
    
    `CREATE TABLE IF NOT EXISTS drivers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT,
      latitude REAL,
      longitude REAL,
      available INTEGER DEFAULT 1,
      last_location_update TEXT
    )`,
    
    `CREATE TABLE IF NOT EXISTS hospitals (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      services TEXT,
      available INTEGER DEFAULT 1
    )`,
    
    `CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      message TEXT NOT NULL,
      read INTEGER DEFAULT 0,
      created_at TEXT NOT NULL
    )`
  ];

  tables.forEach(tableSQL => {
    db.run(tableSQL, (err) => {
      if (err) {
        console.error('Error creating table:', err.message);
      }
    });
  });
}

function getDB() {
  if (!db) {
    return initializeDatabase();
  }
  return db;
}

function closeDB() {
  if (db) {
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err.message);
      } else {
        console.log('Database connection closed');
      }
    });
    db = null;
  }
}

module.exports = {
  getDB,
  closeDB,
  initializeDatabase
};
