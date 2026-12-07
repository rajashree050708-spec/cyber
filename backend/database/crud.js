import { db } from './sqlite.js';

// --- STATS ---
export function getDashboardStats() {
  const totalUsers = db.prepare('SELECT count(*) as count FROM users').get().count;
  const totalProjects = db.prepare('SELECT count(*) as count FROM projects').get().count;
  const totalVulnerabilities = db.prepare('SELECT count(*) as count FROM vulnerabilities').get().count;
  const criticalVulnerabilities = db.prepare("SELECT count(*) as count FROM vulnerabilities WHERE severity = 'critical'").get().count;
  const resolvedVulnerabilities = db.prepare("SELECT count(*) as count FROM vulnerabilities WHERE patch_status = 'patched'").get().count;
  const totalScans = db.prepare('SELECT count(*) as count FROM security_scans').get().count;
  const openIncidents = db.prepare("SELECT count(*) as count FROM incidents WHERE status NOT IN ('resolved', 'closed')").get().count;
  const unreadNotifications = db.prepare('SELECT count(*) as count FROM notifications WHERE is_read = 0').get().count;
  const unreadMessages = db.prepare('SELECT count(*) as count FROM messages WHERE is_read = 0').get().count;
  const recentActivities = db.prepare('SELECT * FROM activities ORDER BY timestamp DESC LIMIT 8').all();

  return {
    totalUsers,
    totalProjects,
    totalVulnerabilities,
    criticalVulnerabilities,
    resolvedVulnerabilities,
    totalScans,
    openIncidents,
    unreadNotifications,
    unreadMessages,
    recentActivities
  };
}

// --- USERS ---
export function listUsers({ search = '', role = '', status = '', page = 1, limit = 10 } = {}) {
  let query = 'SELECT id, name, email, role, department, status, phone, mfa_enabled, last_active, created_at, updated_at FROM users WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (name LIKE ? OR email LIKE ? OR department LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (role) {
    query += ' AND role = ?';
    params.push(role);
  }
  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }

  const countRow = db.prepare(`SELECT count(*) as total FROM (${query})`).get(...params);
  const total = countRow.total;

  const offset = (Math.max(1, page) - 1) * limit;
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const records = db.prepare(query).all(...params);
  return { records, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
}

export function findUserByEmail(email) {
  if (!email) return null;
  return db.prepare('SELECT * FROM users WHERE lower(email) = lower(?)').get(email.trim());
}

export function findUserById(id) {
  if (!id) return null;
  return db.prepare('SELECT id, name, email, role, department, status, phone, mfa_enabled, last_active, created_at, updated_at FROM users WHERE id = ?').get(id);
}

export function insertUser(userData) {
  const stmt = db.prepare(`
    INSERT INTO users (id, name, email, password, pin, role, department, status, phone, mfa_enabled, last_active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'), datetime('now'))
  `);
  stmt.run(
    userData.id,
    userData.name,
    userData.email.toLowerCase().trim(),
    userData.password,
    userData.pin || null,
    userData.role || 'user',
    userData.department || 'Security Operations',
    userData.status || 'active',
    userData.phone || '',
    userData.mfa_enabled ? 1 : 0
  );
  return findUserById(userData.id);
}

export function updateUser(id, updates) {
  const allowed = ['name', 'department', 'status', 'role', 'phone', 'mfa_enabled', 'password', 'pin'];
  const fields = [];
  const params = [];

  for (const key of allowed) {
    if (updates[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(updates[key]);
    }
  }

  if (fields.length === 0) return findUserById(id);

  fields.push("updated_at = datetime('now')");
  params.push(id);

  db.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`).run(...params);
  return findUserById(id);
}

export function deleteUser(id) {
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
  return true;
}

// --- PROJECTS ---
export function listProjects({ search = '', status = '', category = '', page = 1, limit = 10 } = {}) {
  let query = 'SELECT * FROM projects WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (title LIKE ? OR client LIKE ? OR lead_analyst LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  const total = db.prepare(`SELECT count(*) as total FROM (${query})`).get(...params).total;
  const offset = (Math.max(1, page) - 1) * limit;
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const records = db.prepare(query).all(...params);
  return { records, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
}

export function insertProject(data) {
  const id = data.id || `PRJ-${Date.now().toString().slice(-4)}`;
  db.prepare(`
    INSERT INTO projects (id, title, category, client, status, lead_analyst, budget, threats_prevented, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
  `).run(
    id,
    data.title,
    data.category || 'General Security',
    data.client || 'Enterprise Partner',
    data.status || 'in_progress',
    data.lead_analyst || 'Security Analyst',
    Number(data.budget) || 0,
    Number(data.threats_prevented) || 0
  );
  return db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
}

export function updateProject(id, data) {
  const fields = [];
  const params = [];
  for (const key of ['title', 'category', 'client', 'status', 'lead_analyst', 'budget', 'threats_prevented']) {
    if (data[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(data[key]);
    }
  }
  if (fields.length === 0) return db.prepare('SELECT * FROM projects WHERE id = ?').get(id);

  fields.push("updated_at = datetime('now')");
  params.push(id);
  db.prepare(`UPDATE projects SET ${fields.join(', ')} WHERE id = ?`).run(...params);
  return db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
}

export function deleteProject(id) {
  db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  return true;
}

// --- VULNERABILITIES ---
export function listVulnerabilities({ search = '', severity = '', patch_status = '', page = 1, limit = 10 } = {}) {
  let query = 'SELECT * FROM vulnerabilities WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (title LIKE ? OR cve_id LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (severity) {
    query += ' AND severity = ?';
    params.push(severity);
  }
  if (patch_status) {
    query += ' AND patch_status = ?';
    params.push(patch_status);
  }

  const total = db.prepare(`SELECT count(*) as total FROM (${query})`).get(...params).total;
  const offset = (Math.max(1, page) - 1) * limit;
  query += ' ORDER BY cvss_score DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const records = db.prepare(query).all(...params);
  return { records, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
}

export function insertVulnerability(data) {
  const id = data.id || `VUL-${Date.now().toString().slice(-4)}`;
  db.prepare(`
    INSERT INTO vulnerabilities (id, cve_id, title, severity, cvss_score, patch_status, affected_assets, description, discovered_at, due_date, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now', '+7 days'), datetime('now'), datetime('now'))
  `).run(
    id,
    data.cve_id || data.cveId || 'CVE-2026-XXXX',
    data.title,
    data.severity || 'high',
    Number(data.cvss_score || data.cvssScore) || 7.5,
    data.patch_status || data.patchStatus || 'unpatched',
    Number(data.affected_assets || data.affectedAssets) || 1,
    data.description || ''
  );
  return db.prepare('SELECT * FROM vulnerabilities WHERE id = ?').get(id);
}

export function updateVulnerability(id, data) {
  const fields = [];
  const params = [];
  for (const key of ['title', 'severity', 'cvss_score', 'patch_status', 'affected_assets', 'description']) {
    if (data[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(data[key]);
    }
  }
  if (fields.length === 0) return db.prepare('SELECT * FROM vulnerabilities WHERE id = ?').get(id);

  fields.push("updated_at = datetime('now')");
  params.push(id);
  db.prepare(`UPDATE vulnerabilities SET ${fields.join(', ')} WHERE id = ?`).run(...params);
  return db.prepare('SELECT * FROM vulnerabilities WHERE id = ?').get(id);
}

export function deleteVulnerability(id) {
  db.prepare('DELETE FROM vulnerabilities WHERE id = ?').run(id);
  return true;
}

// --- INCIDENTS ---
export function listIncidents({ search = '', status = '', priority = '', page = 1, limit = 10 } = {}) {
  let query = 'SELECT * FROM incidents WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (title LIKE ? OR description LIKE ? OR assignee LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (priority) {
    query += ' AND priority = ?';
    params.push(priority);
  }

  const total = db.prepare(`SELECT count(*) as total FROM (${query})`).get(...params).total;
  const offset = (Math.max(1, page) - 1) * limit;
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const records = db.prepare(query).all(...params);
  return { records, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
}

export function insertIncident(data) {
  const id = data.id || `INC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  db.prepare(`
    INSERT INTO incidents (id, title, description, status, priority, category, assignee, affected_systems, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
  `).run(
    id,
    data.title,
    data.description || '',
    data.status || 'open',
    data.priority || 'medium',
    data.category || 'General',
    data.assignee || 'Sarah Chen',
    Number(data.affected_systems || data.affectedSystems) || 1
  );
  return db.prepare('SELECT * FROM incidents WHERE id = ?').get(id);
}

export function updateIncident(id, data) {
  const fields = [];
  const params = [];
  for (const key of ['title', 'description', 'status', 'priority', 'category', 'assignee', 'affected_systems']) {
    if (data[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(data[key]);
    }
  }
  if (fields.length === 0) return db.prepare('SELECT * FROM incidents WHERE id = ?').get(id);

  fields.push("updated_at = datetime('now')");
  params.push(id);
  db.prepare(`UPDATE incidents SET ${fields.join(', ')} WHERE id = ?`).run(...params);
  return db.prepare('SELECT * FROM incidents WHERE id = ?').get(id);
}

export function deleteIncident(id) {
  db.prepare('DELETE FROM incidents WHERE id = ?').run(id);
  return true;
}

// --- SECURITY SCANS ---
export function listScans({ search = '', status = '', user_id = '', page = 1, limit = 10 } = {}) {
  let query = 'SELECT * FROM security_scans WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (file_name LIKE ? OR virus_name LIKE ? OR sha256_hash LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (status) {
    query += ' AND scan_status = ?';
    params.push(status);
  }
  if (user_id) {
    query += ' AND user_id = ?';
    params.push(user_id);
  }

  const total = db.prepare(`SELECT count(*) as total FROM (${query})`).get(...params).total;
  const offset = (Math.max(1, page) - 1) * limit;
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const records = db.prepare(query).all(...params);
  return { records, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
}

export function insertScan(data) {
  const id = data.id || `SCAN-${Date.now()}`;
  db.prepare(`
    INSERT INTO security_scans (id, file_name, file_type, file_size, sha256_hash, scan_status, risk_level, virus_name, user_id, user_name, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `).run(
    id,
    data.file_name || data.fileName,
    data.file_type || data.fileType || 'application/octet-stream',
    Number(data.file_size || data.fileSize) || 0,
    data.sha256_hash || data.sha256Hash,
    data.scan_status || data.scanStatus,
    data.risk_level || data.riskLevel,
    data.virus_name || data.virusName || null,
    data.user_id || data.userId || 'guest',
    data.user_name || data.userName || 'Guest User'
  );
  return db.prepare('SELECT * FROM security_scans WHERE id = ?').get(id);
}

// --- NOTIFICATIONS ---
export function listNotifications({ search = '', unreadOnly = false, page = 1, limit = 20 } = {}) {
  let query = 'SELECT * FROM notifications WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (file_name LIKE ? OR malware_name LIKE ? OR user_name LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (unreadOnly) {
    query += ' AND is_read = 0';
  }

  const total = db.prepare(`SELECT count(*) as total FROM (${query})`).get(...params).total;
  const offset = (Math.max(1, page) - 1) * limit;
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const records = db.prepare(query).all(...params);
  // Map fields for frontend compatibility (_id, isRead)
  const mapped = records.map(r => ({
    ...r,
    _id: r.id,
    fileName: r.file_name,
    userName: r.user_name,
    malwareName: r.malware_name,
    isRead: Boolean(r.is_read),
    createdAt: r.created_at
  }));
  return { records: mapped, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
}

export function insertNotification(data) {
  const id = data.id || `NOTIF-${Date.now()}`;
  db.prepare(`
    INSERT INTO notifications (id, file_name, user_name, malware_name, severity, is_read, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
  `).run(
    id,
    data.file_name || data.fileName,
    data.user_name || data.userName,
    data.malware_name || data.malwareName,
    data.severity || 'Critical',
    data.is_read || data.isRead ? 1 : 0
  );
  return db.prepare('SELECT * FROM notifications WHERE id = ?').get(id);
}

export function markNotificationAsRead(id) {
  db.prepare("UPDATE notifications SET is_read = 1, updated_at = datetime('now') WHERE id = ?").run(id);
  return true;
}

export function deleteNotification(id) {
  db.prepare('DELETE FROM notifications WHERE id = ?').run(id);
  return true;
}

// --- MESSAGES ---
export function listMessages({ search = '', type = '', page = 1, limit = 15 } = {}) {
  let query = 'SELECT * FROM messages WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (name LIKE ? OR email LIKE ? OR message LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }

  const total = db.prepare(`SELECT count(*) as total FROM (${query})`).get(...params).total;
  const offset = (Math.max(1, page) - 1) * limit;
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const records = db.prepare(query).all(...params);
  return { records, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
}

export function insertMessage(data) {
  const id = data.id || `MSG-${Date.now()}`;
  db.prepare(`
    INSERT INTO messages (id, type, name, email, phone, company, service, subject, message, is_read, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, datetime('now'), datetime('now'))
  `).run(
    id,
    data.type || 'consultation',
    data.name,
    data.email,
    data.phone || '',
    data.company || '',
    data.service || '',
    data.subject || '',
    data.message
  );
  return db.prepare('SELECT * FROM messages WHERE id = ?').get(id);
}

export function markMessageAsRead(id) {
  db.prepare("UPDATE messages SET is_read = 1, updated_at = datetime('now') WHERE id = ?").run(id);
  return true;
}

export function deleteMessage(id) {
  db.prepare('DELETE FROM messages WHERE id = ?').run(id);
  return true;
}

// --- ACTIVITIES ---
export function listActivities(limit = 20) {
  return db.prepare('SELECT * FROM activities ORDER BY timestamp DESC LIMIT ?').all(limit);
}

export function recordActivity({ action, target, user, type = 'system' }) {
  const id = String(Date.now());
  db.prepare(`
    INSERT INTO activities (id, action, target, user, type, timestamp)
    VALUES (?, ?, ?, ?, ?, datetime('now'))
  `).run(id, action, target, user, type);
  return { id, action, target, user, type, timestamp: new Date().toISOString() };
}

// --- SYSTEM SETTINGS ---
export function getSystemSettings() {
  return db.prepare('SELECT * FROM system_settings').all();
}

export function updateSystemSetting(key, value) {
  db.prepare("INSERT INTO system_settings (key, value, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')").run(key, value);
  return true;
}

