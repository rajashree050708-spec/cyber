import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { hashCredential } from '../utils/auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, '../database.json');

const email = (process.argv[2] || 'admin@cybershield.com').trim().toLowerCase();
const password = process.argv[3] || 'Admin@123';
const pin = String(process.argv[4] || '1234').trim();

if (!email || !password || !pin) {
  console.error('Usage: node scripts/reset-admin.js <email> <password> <4-digit-pin>');
  process.exit(1);
}

if (!fs.existsSync(dbPath)) {
  console.error(`Database not found at ${dbPath}`);
  process.exit(1);
}

const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
if (!Array.isArray(db.users)) {
  db.users = [];
}

const hashedPassword = hashCredential(password);
const hashedPin = hashCredential(pin);

let adminUser = db.users.find(u => u.email && u.email.toLowerCase() === email);

if (adminUser) {
  adminUser.role = 'admin';
  adminUser.password = hashedPassword;
  adminUser.pin = hashedPin;
  adminUser.lastActive = new Date().toISOString();
  adminUser.status = 'active';
  adminUser.mfaEnabled = true;
  console.log(`[OK] Successfully reset credentials for existing admin: ${email}`);
} else {
  adminUser = {
    id: `ADM-${Date.now().toString().slice(-4)}`,
    name: 'System Administrator',
    email: email,
    password: hashedPassword,
    pin: hashedPin,
    role: 'admin',
    department: 'Security Operations',
    status: 'active',
    lastActive: new Date().toISOString(),
    mfaEnabled: true
  };
  db.users.unshift(adminUser);
  console.log(`[OK] Created new admin user: ${email}`);
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
console.log('----------------------------------------');
console.log(`Admin Email:    ${email}`);
console.log(`Password:       ${password}`);
console.log(`Security PIN:   ${pin}`);
console.log(`Password Hash:  ${hashedPassword.slice(0, 25)}...`);
console.log(`PIN Hash:       ${hashedPin.slice(0, 25)}...`);
console.log('----------------------------------------');
console.log('Credentials successfully hashed and saved to database.');

