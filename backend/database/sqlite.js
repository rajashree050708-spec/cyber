import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const dbFilePath = path.resolve(__dirname, '../cybershield.db');
const jsonDbPath = path.resolve(__dirname, '../database.json');

// Initialize SQLite database
export const db = new DatabaseSync(dbFilePath);

// Enable WAL mode for performance
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

// Create tables
export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      pin TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      department TEXT DEFAULT 'Security Operations',
      status TEXT DEFAULT 'active',
      phone TEXT DEFAULT '',
      mfa_enabled INTEGER DEFAULT 1,
      last_active TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      client TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'in_progress',
      lead_analyst TEXT DEFAULT '',
      budget REAL DEFAULT 0,
      threats_prevented INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS vulnerabilities (
      id TEXT PRIMARY KEY,
      cve_id TEXT NOT NULL,
      title TEXT NOT NULL,
      severity TEXT NOT NULL,
      cvss_score REAL NOT NULL,
      patch_status TEXT NOT NULL DEFAULT 'unpatched',
      affected_assets INTEGER DEFAULT 1,
      description TEXT DEFAULT '',
      discovered_at TEXT,
      due_date TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS incidents (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'open',
      priority TEXT NOT NULL DEFAULT 'medium',
      category TEXT DEFAULT 'General',
      assignee TEXT DEFAULT '',
      affected_systems INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS security_scans (
      id TEXT PRIMARY KEY,
      file_name TEXT NOT NULL,
      file_type TEXT DEFAULT 'application/octet-stream',
      file_size INTEGER DEFAULT 0,
      sha256_hash TEXT NOT NULL,
      scan_status TEXT NOT NULL,
      risk_level TEXT NOT NULL,
      virus_name TEXT,
      user_id TEXT DEFAULT 'guest',
      user_name TEXT DEFAULT 'Guest',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      file_name TEXT NOT NULL,
      user_name TEXT NOT NULL,
      malware_name TEXT NOT NULL,
      severity TEXT NOT NULL DEFAULT 'Critical',
      is_read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      company TEXT DEFAULT '',
      service TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      is_read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS activities (
      id TEXT PRIMARY KEY,
      action TEXT NOT NULL,
      target TEXT NOT NULL,
      user TEXT NOT NULL,
      type TEXT DEFAULT 'system',
      timestamp TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS system_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      description TEXT DEFAULT '',
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_severity ON vulnerabilities(severity);
    CREATE INDEX IF NOT EXISTS idx_incidents_status ON incidents(status);
    CREATE INDEX IF NOT EXISTS idx_scans_user ON security_scans(user_id);
    CREATE INDEX IF NOT EXISTS idx_messages_type ON messages(type);
  `);

  seedInitialData();
}

// Seed initial data if tables are empty
function seedInitialData() {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;

  // If already populated, return
  if (userCount > 0) return;

  console.log('[SQLite] Migrating existing database records into SQLite tables...');

  let sourceDb = { users: [], activities: [], incidents: [], vulnerabilities: [], notifications: [], inbox: [], scanHistory: [] };
  if (fs.existsSync(jsonDbPath)) {
    try {
      sourceDb = JSON.parse(fs.readFileSync(jsonDbPath, 'utf8'));
    } catch (_) {}
  }

  // Insert Users
  const insertUser = db.prepare(`
    INSERT OR REPLACE INTO users (id, name, email, password, pin, role, department, status, phone, mfa_enabled, last_active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const u of sourceDb.users || []) {
    insertUser.run(
      u.id || `USR-${Date.now()}`,
      u.name || 'User',
      u.email.toLowerCase(),
      u.password,
      u.pin || null,
      u.role || 'user',
      u.department || 'Security Operations',
      u.status || 'active',
      u.phone || '',
      u.mfaEnabled ? 1 : 0,
      u.lastActive || new Date().toISOString(),
      u.createdAt || new Date().toISOString(),
      new Date().toISOString()
    );
  }

  // Insert Projects (actual defense implementations)
  const insertProject = db.prepare(`
    INSERT OR REPLACE INTO projects (id, title, category, client, status, lead_analyst, budget, threats_prevented, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const initialProjects = [
    { id: 'PRJ-101', title: 'Global FinTech Zero-Trust Defense', category: 'FinTech Defense', client: 'Acme Financial Group', status: 'completed', lead_analyst: 'Sarah Chen', budget: 145000, threats_prevented: 420 },
    { id: 'PRJ-102', title: 'Healthcare Ransomware Remediation', category: 'Healthcare Remediation', client: 'Metro Health Systems', status: 'completed', lead_analyst: 'Marcus Johnson', budget: 98000, threats_prevented: 185 },
    { id: 'PRJ-103', title: 'E-commerce API Hardening & Red Teaming', category: 'Red Teaming', client: 'RetailDirect Corp', status: 'in_progress', lead_analyst: 'Alex Rivera', budget: 65000, threats_prevented: 95 },
    { id: 'PRJ-104', title: 'Cloud Infrastructure Threat Surface Analysis', category: 'Cloud Security', client: 'Skyline SaaS Platforms', status: 'in_progress', lead_analyst: 'Emily Watson', budget: 82000, threats_prevented: 130 },
    { id: 'PRJ-105', title: 'Automated SOC SIEM Incident Orchestration', category: 'SOC Operations', client: 'Global Enterprise Logistics', status: 'planning', lead_analyst: 'Sarah Chen', budget: 120000, threats_prevented: 0 }
  ];

  for (const p of initialProjects) {
    insertProject.run(p.id, p.title, p.category, p.client, p.status, p.lead_analyst, p.budget, p.threats_prevented, new Date().toISOString(), new Date().toISOString());
  }

  // Insert Vulnerabilities
  const insertVuln = db.prepare(`
    INSERT OR REPLACE INTO vulnerabilities (id, cve_id, title, severity, cvss_score, patch_status, affected_assets, description, discovered_at, due_date, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const v of sourceDb.vulnerabilities || []) {
    insertVuln.run(
      v.id || `VUL-${Date.now()}`,
      v.cveId || 'CVE-2024-XXXX',
      v.title || 'Security Vulnerability',
      v.severity || 'medium',
      Number(v.cvssScore) || 5.0,
      v.patchStatus || 'unpatched',
      Number(v.affectedAssets) || 1,
      v.description || '',
      v.discoveredAt || new Date().toISOString(),
      v.dueDate || new Date().toISOString(),
      new Date().toISOString(),
      new Date().toISOString()
    );
  }

  // Insert Incidents
  const insertIncident = db.prepare(`
    INSERT OR REPLACE INTO incidents (id, title, description, status, priority, category, assignee, affected_systems, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const inc of sourceDb.incidents || []) {
    insertIncident.run(
      inc.id || `INC-${Date.now()}`,
      inc.title || 'Incident',
      inc.description || '',
      inc.status || 'open',
      inc.priority || 'medium',
      inc.category || 'General',
      inc.assignee || 'Sarah Chen',
      Number(inc.affectedSystems) || 1,
      inc.createdAt || new Date().toISOString(),
      inc.updatedAt || new Date().toISOString()
    );
  }

  // Insert Notifications
  const insertNotif = db.prepare(`
    INSERT OR REPLACE INTO notifications (id, file_name, user_name, malware_name, severity, is_read, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const n of sourceDb.notifications || []) {
    insertNotif.run(
      n._id || n.id || `NOTIF-${Date.now()}`,
      n.fileName || 'unknown.bat',
      n.userName || 'System',
      n.malwareName || 'Threat',
      n.severity || 'Critical',
      n.isRead ? 1 : 0,
      n.createdAt || new Date().toISOString(),
      new Date().toISOString()
    );
  }

  // Insert Activities
  const insertActivity = db.prepare(`
    INSERT OR REPLACE INTO activities (id, action, target, user, type, timestamp)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const a of sourceDb.activities || []) {
    insertActivity.run(
      a.id || String(Date.now()),
      a.action || 'Activity',
      a.target || 'System',
      a.user || 'Admin',
      a.type || 'system',
      a.timestamp || new Date().toISOString()
    );
  }

  // Insert System Settings
  const insertSetting = db.prepare(`
    INSERT OR REPLACE INTO system_settings (key, value, description, updated_at)
    VALUES (?, ?, ?, datetime('now'))
  `);

  insertSetting.run('platform_name', 'CyberShield Enterprise', 'Display name of cybersecurity platform');
  insertSetting.run('threat_defense_level', 'High (Automated Containment)', 'Heuristic detection severity');
  insertSetting.run('mfa_policy', 'Enforced for Administrators', 'MFA security threshold');
  insertSetting.run('session_timeout', '60 minutes', 'Session expiration timeout');
  insertSetting.run('max_upload_size_mb', '25', 'Maximum malware scan upload size');

  console.log('[SQLite] Database schema initialized and seeded successfully.');
}

// Auto-run schema initialization
initSchema();

