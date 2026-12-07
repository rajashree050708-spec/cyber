import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const dbPath = path.resolve(__dirname, '../database.json');

export function readDb() {
  if (!fs.existsSync(dbPath)) {
    const initialDb = {
      users: [],
      activities: [],
      incidents: [],
      vulnerabilities: [],
      notifications: [],
      scanHistory: [],
      inbox: []
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialDb, null, 2), 'utf8');
    return initialDb;
  }
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database:', err);
    return { users: [], activities: [], incidents: [], vulnerabilities: [], notifications: [], scanHistory: [], inbox: [] };
  }
}

export function writeDb(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing database:', err);
  }
}

