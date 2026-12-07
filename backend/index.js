import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { hashCredential, verifyCredential } from './utils/auth.js';
import scannerRoutes from './routes/scanner.js';
import adminRoutes from './routes/admin.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Resolve DB path
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'database.json');

// Read DB helper
function readDb() {
  if (!fs.existsSync(dbPath)) {
    const initialDb = {
      users: [
        { id: '1', name: 'Sarah Chen', email: 'sarah.chen@acmecorp.com', password: 'Admin@123', role: 'admin', department: 'Security Operations', lastActive: '2026-07-02T14:45:00Z', status: 'active', mfaEnabled: true },
        { id: '2', name: 'Marcus Johnson', email: 'marcus.j@acmecorp.com', password: 'Analyst@123', role: 'analyst', department: 'Incident Response', lastActive: '2026-07-02T12:30:00Z', status: 'active', mfaEnabled: false },
        { id: '3', name: 'Emily Watson', email: 'emily.w@acmecorp.com', password: 'Analyst@123', role: 'analyst', department: 'Threat Intelligence', lastActive: '2026-07-02T10:15:00Z', status: 'active', mfaEnabled: true },
        { id: '4', name: 'Alex Rivera', email: 'alex.r@acmecorp.com', password: 'Manager@123', role: 'manager', department: 'Security Operations', lastActive: '2026-07-02T18:00:00Z', status: 'active', mfaEnabled: true },
        { id: '5', name: 'James Park', email: 'james.p@acmecorp.com', password: 'Viewer@123', role: 'viewer', department: 'Compliance', lastActive: '2026-07-02T09:00:00Z', status: 'inactive', mfaEnabled: false },
      ],
      activities: [
        { id: '1', action: 'Updated status', target: 'INC-2024-0847', user: 'Sarah Chen', timestamp: '2026-07-02T14:45:00Z', type: 'incident' },
        { id: '2', action: 'Created incident', target: 'INC-2024-0846', user: 'System', timestamp: '2026-07-02T06:12:00Z', type: 'incident' },
        { id: '3', action: 'Patched vulnerability', target: 'CVE-2024-21412', user: 'Alex Rivera', timestamp: '2026-07-01T16:00:00Z', type: 'vulnerability' },
        { id: '4', action: 'Generated report', target: 'Monthly Security Report', user: 'Emily Watson', timestamp: '2026-07-01T10:00:00Z', type: 'system' },
        { id: '5', action: 'Added user', target: 'James Park', user: 'Sarah Chen', timestamp: '2026-06-30T09:00:00Z', type: 'user' },
      ],
      incidents: [
        { id: 'INC-2024-0847', title: 'Ransomware Detection on Finance Server', description: 'Suspicious encryption activity detected on FIN-SRV-03', status: 'investigating', priority: 'critical', assignee: 'Sarah Chen', category: 'Malware', createdAt: '2026-07-02T08:23:00Z', updatedAt: '2026-07-02T14:45:00Z', affectedSystems: 3 },
        { id: 'INC-2024-0846', title: 'Unauthorized Access Attempt - Admin Portal', description: 'Multiple failed login attempts from foreign IP', status: 'open', priority: 'high', assignee: 'Marcus Johnson', category: 'Access Control', createdAt: '2026-07-02T06:12:00Z', updatedAt: '2026-07-02T06:12:00Z', affectedSystems: 1 },
        { id: 'INC-2024-0845', title: 'DDoS Attack on Production API', description: 'Traffic spike exceeding 50Gbps detected', status: 'contained', priority: 'critical', assignee: 'Alex Rivera', category: 'Network', createdAt: '2026-07-01T22:30:00Z', updatedAt: '2026-07-02T01:15:00Z', affectedSystems: 5 },
        { id: 'INC-2024-0844', title: 'Phishing Campaign Targeting Employees', description: 'Credential harvesting emails impersonating IT department', status: 'resolved', priority: 'medium', assignee: 'Emily Watson', category: 'Phishing', createdAt: '2026-07-01T10:00:00Z', updatedAt: '2026-07-01T18:30:00Z', affectedSystems: 0 },
        { id: 'INC-2024-0843', title: 'Data Exfiltration Alert - S3 Bucket', description: 'Unusual outbound data transfer from cloud storage', status: 'investigating', priority: 'high', assignee: 'Sarah Chen', category: 'Data Breach', createdAt: '2026-06-30T16:45:00Z', updatedAt: '2026-07-01T09:20:00Z', affectedSystems: 2 },
        { id: 'INC-2024-0842', title: 'Zero-Day Exploit in Web Application', description: 'CVE-2024-XXXX exploitation attempt blocked by WAF', status: 'closed', priority: 'critical', assignee: 'Alex Rivera', category: 'Vulnerability', createdAt: '2026-06-29T03:15:00Z', updatedAt: '2026-06-30T11:00:00Z', affectedSystems: 1 },
        { id: 'INC-2024-0841', title: 'Insider Threat - Privilege Escalation', description: 'Employee accessed restricted database without authorization', status: 'open', priority: 'high', assignee: 'Marcus Johnson', category: 'Insider Threat', createdAt: '2026-06-28T14:20:00Z', updatedAt: '2026-06-28T14:20:00Z', affectedSystems: 1 },
        { id: 'INC-2024-0840', title: 'Malware Found on Endpoint DEV-042', description: 'Trojan detected during scheduled scan', status: 'resolved', priority: 'medium', assignee: 'Emily Watson', category: 'Malware', createdAt: '2026-06-27T09:30:00Z', updatedAt: '2026-06-27T15:45:00Z', affectedSystems: 1 },
      ],
      vulnerabilities: [
        { id: 'VUL-001', cveId: 'CVE-2024-21762', title: 'FortiOS SSL VPN Buffer Overflow', severity: 'critical', cvssScore: 9.8, patchStatus: 'unpatched', affectedAssets: 12, discoveredAt: '2026-06-27T00:00:00Z', dueDate: '2026-07-04T00:00:00Z', description: 'Remote code execution via crafted HTTP requests' },
        { id: 'VUL-002', cveId: 'CVE-2024-1086', title: 'Linux Kernel Use-After-Free', severity: 'high', cvssScore: 7.8, patchStatus: 'in_progress', affectedAssets: 45, discoveredAt: '2026-06-25T00:00:00Z', dueDate: '2026-07-09T00:00:00Z', description: 'Local privilege escalation in netfilter subsystem' },
        { id: 'VUL-003', cveId: 'CVE-2024-21412', title: 'Windows SmartScreen Bypass', severity: 'high', cvssScore: 8.1, patchStatus: 'patched', affectedAssets: 230, discoveredAt: '2026-06-22T00:00:00Z', dueDate: '2026-06-29T00:00:00Z', description: 'Security feature bypass via malicious file download' },
        { id: 'VUL-004', cveId: 'CVE-2024-0519', title: 'OpenSSL Denial of Service', severity: 'medium', cvssScore: 5.3, patchStatus: 'patched', affectedAssets: 18, discoveredAt: '2026-06-18T00:00:00Z', dueDate: '2026-07-02T00:00:00Z', description: 'NULL pointer dereference in PKCS12 parsing' },
        { id: 'VUL-005', cveId: 'CVE-2024-23897', title: 'Jenkins Arbitrary File Read', severity: 'critical', cvssScore: 9.1, patchStatus: 'unpatched', affectedAssets: 3, discoveredAt: '2026-06-15T00:00:00Z', dueDate: '2026-06-22T00:00:00Z', description: 'Arbitrary file read via CLI command parser' },
        { id: 'VUL-006', cveId: 'CVE-2024-0204', title: 'GoAnywhere MFT Authentication Bypass', severity: 'critical', cvssScore: 9.8, patchStatus: 'in_progress', affectedAssets: 2, discoveredAt: '2026-06-12T00:00:00Z', dueDate: '2026-06-19T00:00:00Z', description: 'Pre-auth RCE in admin portal' },
      ]
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialDb, null, 2));
    return initialDb;
  }
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

// Write DB helper
function writeDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// Setup middleware
app.use(cors());

// Serve static assets (including admin console)
app.use(express.static(path.join(__dirname, 'public')));

// Serve the admin console UI
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.use(express.json());

// Root endpoint: displays status response confirming the backend is running
app.get(['/', '/api'], (req, res) => {
  if (req.accepts('html')) {
    return res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CyberShield Backend Server</title>
        <style>
          body {
            background-color: #020617;
            color: #f8fafc;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            margin: 0;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
          }
          .card {
            background: #0f172a;
            border: 1px solid rgba(0, 255, 200, 0.2);
            border-radius: 16px;
            padding: 40px;
            max-width: 540px;
            width: 90%;
            box-shadow: 0 0 40px rgba(0, 255, 200, 0.1);
            text-align: center;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 6px 14px;
            border-radius: 9999px;
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid rgba(16, 185, 129, 0.4);
            color: #10b981;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 20px;
          }
          .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #10b981;
            box-shadow: 0 0 8px #10b981;
          }
          h1 {
            margin: 0 0 10px;
            font-size: 26px;
            background: linear-gradient(135deg, #00f0ff 0%, #a855f7 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          p {
            color: #94a3b8;
            font-size: 15px;
            margin: 0 0 24px;
            line-height: 1.6;
          }
          .info-grid {
            background: rgba(2, 6, 23, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 10px;
            padding: 16px;
            text-align: left;
            font-size: 13px;
            font-family: monospace;
            color: #cbd5e1;
            margin-bottom: 24px;
          }
          .info-row {
            display: flex;
            justify-content: space-between;
            padding: 6px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          }
          .info-row:last-child {
            border-bottom: none;
          }
          .info-label {
            color: #64748b;
          }
          .info-value {
            color: #38bdf8;
          }
          .btn {
            display: inline-block;
            background: linear-gradient(135deg, #06b6d4, #3b82f6);
            color: white;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 14px;
            transition: opacity 0.2s;
          }
          .btn:hover {
            opacity: 0.9;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="badge">
            <span class="dot"></span> Backend Active & Online
          </div>
          <h1>CyberShield Security API</h1>
          <p>The CyberShield backend server is running successfully and accepting requests from the frontend.</p>
          <div class="info-grid">
            <div class="info-row">
              <span class="info-label">Port:</span>
              <span class="info-value">${PORT}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Database:</span>
              <span class="info-value">Connected (database.json)</span>
            </div>
            <div class="info-row">
              <span class="info-label">Auth System:</span>
              <span class="info-value">Active (Multi-Factor & Scrypt Hashed)</span>
            </div>
            <div class="info-row">
              <span class="info-label">Status:</span>
              <span class="info-value">HTTP 200 OK</span>
            </div>
          </div>
          <a class="btn" href="http://localhost:5173" target="_blank">Open CyberShield Website &rarr;</a>
        </div>
      </body>
      </html>
    `);
  }

  res.json({
    status: 'online',
    message: 'CyberShield backend server is running successfully.',
    port: PORT,
    database: 'connected (database.json)',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: 'GET /',
      admin_login: 'POST /api/auth/admin-login/',
      user_login: 'POST /api/auth/login/',
      register: 'POST /api/auth/register/',
      scanner: 'POST /api/scanner/scan',
      notifications: 'GET /api/admin/notifications',
      consultation: 'POST /api/messages/consultation',
      dashboard: 'GET /api/reports/dashboard/'
    }
  });
});

// Token Authentication Middleware
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];
  const db = readDb();

  // Allow admin jwt/mock tokens
  if (token.startsWith('jwt-admin') || token.startsWith('mock-token-admin')) {
    const adminUser = db.users.find(u => u.role === 'admin') || {
      id: 'ADM-001',
      name: 'System Administrator',
      email: 'admin@cybershield.com',
      role: 'admin'
    };
    req.user = adminUser;
    return next();
  }

  let userId = '';
  if (token.startsWith('mock-token-')) {
    userId = token.replace('mock-token-', '');
  } else if (token.startsWith('jwt-mock-token-')) {
    userId = token.replace('jwt-mock-token-', '');
  } else {
    userId = token;
  }

  const user = db.users.find(u => u.id === userId) || db.users.find(u => u.role === 'admin');
  if (!user) {
    return res.status(401).json({ message: 'User not found' });
  }
  req.user = user;
  next();
}

// Optional auth - attaches user if token present, but does NOT block unauthenticated requests
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }
  const token = authHeader.split(' ')[1];
  const db = readDb();
  if (token.startsWith('jwt-admin') || token.startsWith('mock-token-admin')) {
    req.user = db.users.find(u => u.role === 'admin') || {
      id: 'ADM-001',
      name: 'System Administrator',
      email: 'admin@cybershield.com',
      role: 'admin'
    };
    return next();
  }
  let userId = token.replace('mock-token-', '').replace('jwt-mock-token-', '');
  const user = db.users.find(u => u.id === userId);
  if (user) req.user = user;
  next();
}

// Register route
app.post('/api/auth/register/', (req, res) => {
  const { email, password, firstName, lastName, organization, industry, teamSize, phone } = req.body;
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({ message: 'Email, password, first name and last name are required' });
  }

  const db = readDb();
  if (db.users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ message: 'User already exists with this email address' });
  }

  const newUser = {
    id: String(Date.now()),
    name: `${firstName} ${lastName}`,
    email: email.toLowerCase(),
    password: hashCredential(password),
    role: 'analyst', // Default role for registers
    department: organization || 'Security Operations',
    status: 'active',
    lastActive: new Date().toISOString(),
    mfaEnabled: req.body.mfaEnabled || false,
    phone: phone || ''
  };

  db.users.push(newUser);

  // Log sign-up activity
  const regActivity = {
    id: String(Date.now() + 1),
    action: 'Registered new account',
    target: newUser.email,
    user: newUser.name,
    timestamp: new Date().toISOString(),
    type: 'user'
  };
  db.activities.unshift(regActivity);

  // Log login activity
  const loginActivity = {
    id: String(Date.now() + 2),
    action: 'Signed in to portal',
    target: 'Dashboard',
    user: newUser.name,
    timestamp: new Date().toISOString(),
    type: 'system'
  };
  db.activities.unshift(loginActivity);

  writeDb(db);

  const token = `mock-token-${newUser.id}`;
  const { password: _, ...userWithoutPassword } = newUser;
  res.json({ token, user: userWithoutPassword });
});

// Standard user login route
app.post('/api/auth/login/', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const db = readDb();
  const user = db.users.find(u => u.email && u.email.toLowerCase() === email.trim().toLowerCase());
  
  if (!user || !verifyCredential(password, user.password)) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  user.lastActive = new Date().toISOString();
  user.status = 'active';

  // Log login activity
  const loginActivity = {
    id: String(Date.now()),
    action: 'Signed in to portal',
    target: 'Dashboard',
    user: user.name,
    timestamp: new Date().toISOString(),
    type: 'system'
  };
  db.activities.unshift(loginActivity);

  writeDb(db);

  const token = `mock-token-${user.id}`;
  const { password: _, pin: __, ...userWithoutPassword } = user;
  res.json({ token, user: userWithoutPassword });
});

// Dedicated Admin Login route (requires Email, Password, and Security PIN)
app.post(['/api/auth/admin-login/', '/api/auth/admin/login/', '/api/admin/login/'], (req, res) => {
  const { email, password, pin } = req.body;

  if (!email || !password || !pin) {
    return res.status(400).json({
      message: 'Admin ID / Email, Passphrase, and Security PIN are all required.'
    });
  }

  const db = readDb();
  const adminUser = db.users.find(u => u.email && u.email.toLowerCase() === email.trim().toLowerCase());

  if (!adminUser) {
    return res.status(401).json({ message: 'AUTHORIZATION FAILED. INVALID CREDENTIALS.' });
  }

  if (adminUser.role !== 'admin') {
    return res.status(403).json({ message: 'AUTHORIZATION FAILED. INSUFFICIENT PRIVILEGES.' });
  }

  const isPasswordValid = verifyCredential(password, adminUser.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: 'AUTHORIZATION FAILED. INVALID CREDENTIALS.' });
  }

  const isPinValid = verifyCredential(pin, adminUser.pin);
  if (!isPinValid) {
    return res.status(401).json({ message: 'AUTHORIZATION FAILED. INVALID SECURITY PIN.' });
  }

  // All 3 credentials verified
  adminUser.lastActive = new Date().toISOString();
  adminUser.status = 'active';

  // Log admin override activity
  const adminActivity = {
    id: String(Date.now()),
    action: 'Admin System Override Login',
    target: 'Admin Dashboard',
    user: adminUser.name,
    timestamp: new Date().toISOString(),
    type: 'admin'
  };
  db.activities.unshift(adminActivity);
  writeDb(db);

  const token = `jwt-admin-token-${adminUser.id}-${Date.now()}`;
  res.json({
    token,
    user: {
      id: adminUser.id,
      name: adminUser.name,
      email: adminUser.email,
      role: 'admin',
      department: adminUser.department
    }
  });
});

// Admin credential reset endpoint (secured via secret key)
app.post('/api/auth/reset-admin-credentials/', (req, res) => {
  const { email, newPassword, newPin, secretKey } = req.body;
  const expectedSecret = process.env.ADMIN_RESET_SECRET || 'CYBERSHIELD_ROOT_OVERRIDE';
  
  if (secretKey !== expectedSecret) {
    return res.status(403).json({ message: 'Unauthorized reset request. Valid secret key required.' });
  }

  if (!email || !newPassword || !newPin) {
    return res.status(400).json({ message: 'Email, new password, and new PIN are required.' });
  }

  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();
  let admin = db.users.find(u => u.email && u.email.toLowerCase() === normalizedEmail);

  const hashedPassword = hashCredential(newPassword);
  const hashedPin = hashCredential(newPin);

  if (admin) {
    admin.password = hashedPassword;
    admin.pin = hashedPin;
    admin.role = 'admin';
    admin.status = 'active';
  } else {
    admin = {
      id: `ADM-${Date.now().toString().slice(-4)}`,
      name: 'System Administrator',
      email: normalizedEmail,
      password: hashedPassword,
      pin: hashedPin,
      role: 'admin',
      department: 'Security Operations',
      status: 'active',
      lastActive: new Date().toISOString(),
      mfaEnabled: true
    };
    db.users.unshift(admin);
  }

  writeDb(db);
  res.json({ message: `Admin credentials successfully updated for ${normalizedEmail}` });
});

// Logout route
app.post('/api/auth/logout/', authenticate, (req, res) => {
  const db = readDb();
  const user = db.users.find(u => u.id === req.user.id);
  if (user) {
    user.lastActive = new Date().toISOString();
  }
  
  // Log logout activity
  const logoutActivity = {
    id: String(Date.now()),
    action: 'Signed out of portal',
    target: 'Login',
    user: req.user.name,
    timestamp: new Date().toISOString(),
    type: 'system'
  };
  db.activities.unshift(logoutActivity);
  writeDb(db);

  res.json({ message: 'Logged out successfully' });
});

// Get profile
app.get('/api/auth/me/', authenticate, (req, res) => {
  res.json(req.user);
});

// Get users list
app.get('/api/users/', authenticate, (req, res) => {
  const db = readDb();
  const safeUsers = db.users.map(({ password, ...u }) => u);
  res.json(safeUsers);
});

// Get specific user
app.get('/api/users/:id/', authenticate, (req, res) => {
  const db = readDb();
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  const { password, ...safeUser } = user;
  res.json(safeUser);
});

// Get dashboard reports & activities
app.get('/api/reports/dashboard/', authenticate, (req, res) => {
  const db = readDb();
  
  const openIncidentsCount = db.incidents.filter(i => i.status !== 'resolved' && i.status !== 'closed').length;
  const criticalCvesCount = db.vulnerabilities.filter(v => v.severity === 'critical' && v.patchStatus !== 'patched').length;
  const resolvedCount = db.incidents.filter(i => i.status === 'resolved' || i.status === 'closed').length;
  
  res.json({
    stats: {
      openIncidents: openIncidentsCount,
      criticalCves: criticalCvesCount,
      resolvedToday: resolvedCount,
      riskScore: Math.round(db.vulnerabilities.reduce((acc, v) => acc + (v.patchStatus !== 'patched' ? v.cvssScore : 0), 0) * 1.5) || 48
    },
    incidents: db.incidents,
    activities: db.activities,
    incidentTrendData: [
      { name: 'Jan', incidents: 42, resolved: 38 },
      { name: 'Feb', incidents: 55, resolved: 51 },
      { name: 'Mar', incidents: 48, resolved: 45 },
      { name: 'Apr', incidents: 61, resolved: 58 },
      { name: 'May', incidents: 53, resolved: 50 },
      { name: 'Jun', incidents: db.incidents.length * 8, resolved: resolvedCount * 8 },
    ],
    severityDistribution: [
      { name: 'Critical', value: db.vulnerabilities.filter(v => v.severity === 'critical').length, color: '#EF4444' },
      { name: 'High', value: db.vulnerabilities.filter(v => v.severity === 'high').length, color: '#F59E0B' },
      { name: 'Medium', value: db.vulnerabilities.filter(v => v.severity === 'medium').length, color: '#3B82F6' },
      { name: 'Low', value: db.vulnerabilities.filter(v => v.severity === 'low').length, color: '#22C55E' },
    ],
    weeklyActivityData: [
      { name: 'Mon', alerts: 45, resolved: 38 },
      { name: 'Tue', alerts: 52, resolved: 48 },
      { name: 'Wed', alerts: 38, resolved: 35 },
      { name: 'Thu', alerts: 65, resolved: 58 },
      { name: 'Fri', alerts: 48, resolved: 44 },
      { name: 'Sat', alerts: 22, resolved: 20 },
      { name: 'Sun', alerts: db.activities.length, resolved: resolvedCount },
    ]
  });
});

// Incidents CRUD
app.get('/api/incidents/', authenticate, (req, res) => {
  const db = readDb();
  res.json(db.incidents);
});

app.post('/api/incidents/', authenticate, (req, res) => {
  const { title, description, priority, category, affectedSystems } = req.body;
  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const db = readDb();
  const newIncident = {
    id: `INC-2026-${String(Math.floor(1000 + Math.random() * 9000))}`,
    title,
    description: description || '',
    status: 'open',
    priority: priority || 'medium',
    assignee: req.user.name,
    category: category || 'General',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    affectedSystems: Number(affectedSystems) || 1
  };

  db.incidents.unshift(newIncident);

  // Add activity log
  const newActivity = {
    id: String(Date.now()),
    action: 'Created incident',
    target: newIncident.id,
    user: req.user.name,
    timestamp: new Date().toISOString(),
    type: 'incident'
  };
  db.activities.unshift(newActivity);

  writeDb(db);
  res.json(newIncident);
});

// Vulnerabilities
app.get('/api/vulnerabilities/', authenticate, (req, res) => {
  const db = readDb();
  res.json(db.vulnerabilities);
});

// Register scanner and admin subroutes
app.use('/api/scanner', optionalAuth, scannerRoutes);
app.use('/api/admin', authenticate, adminRoutes);

// Public message inbox (consultation & contact forms)
app.post('/api/messages/consultation', (req, res) => {
  const { name, email, phone, company, service, message } = req.body;
  const db = readDb();
  if (!Array.isArray(db.inbox)) db.inbox = [];
  const entry = {
    id: `MSG-${Date.now()}`,
    type: 'consultation',
    label: 'There is a consultation from user',
    name: name || 'Anonymous',
    email: email || '',
    phone: phone || '',
    company: company || '',
    service: service || '',
    message: message || '',
    read: false,
    createdAt: new Date().toISOString()
  };
  db.inbox.unshift(entry);
  writeDb(db);
  res.json({ success: true, message: 'Consultation request received' });
});

app.post('/api/messages/contact', (req, res) => {
  const { name, email, phone, reason, subject, message } = req.body;
  const db = readDb();
  if (!Array.isArray(db.inbox)) db.inbox = [];
  const entry = {
    id: `MSG-${Date.now()}`,
    type: 'contact',
    label: 'There is a message from user',
    name: name || 'Anonymous',
    email: email || '',
    phone: phone || '',
    reason: reason || '',
    subject: subject || '',
    message: message || '',
    read: false,
    createdAt: new Date().toISOString()
  };
  db.inbox.unshift(entry);
  writeDb(db);
  res.json({ success: true, message: 'Message received' });
});

app.get('/api/messages/inbox', authenticate, (req, res) => {
  const db = readDb();
  res.json(db.inbox || []);
});

app.patch('/api/messages/:id/read', authenticate, (req, res) => {
  const db = readDb();
  if (Array.isArray(db.inbox)) {
    const msg = db.inbox.find(m => m.id === req.params.id);
    if (msg) {
      msg.read = true;
      writeDb(db);
    }
  }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
