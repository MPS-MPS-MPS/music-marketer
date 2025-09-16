const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

const DB_FILE = process.env.DB_FILE || path.join(__dirname, '../../data/database.sqlite');

let dbPromise = null;

function getDb() {
  if (!dbPromise) {
    dbPromise = open({
      filename: DB_FILE,
      driver: sqlite3.Database
    });
  }
  return dbPromise;
}

module.exports = { getDb, DB_FILE };
