import type { ActivityItem, Incident, Notification, Role, Testimonial, User, Vulnerability } from '@/types';

export const mockIncidents: Incident[] = [
  { id: 'INC-2024-0847', title: 'Ransomware Detection on Finance Server', description: 'Suspicious encryption activity detected on FIN-SRV-03', status: 'investigating', priority: 'critical', assignee: 'Sarah Chen', category: 'Malware', createdAt: '2024-03-15T08:23:00Z', updatedAt: '2024-03-15T14:45:00Z', affectedSystems: 3 },
  { id: 'INC-2024-0846', title: 'Unauthorized Access Attempt - Admin Portal', description: 'Multiple failed login attempts from foreign IP', status: 'open', priority: 'high', assignee: 'Marcus Johnson', category: 'Access Control', createdAt: '2024-03-15T06:12:00Z', updatedAt: '2024-03-15T06:12:00Z', affectedSystems: 1 },
  { id: 'INC-2024-0845', title: 'DDoS Attack on Production API', description: 'Traffic spike exceeding 50Gbps detected', status: 'contained', priority: 'critical', assignee: 'Alex Rivera', category: 'Network', createdAt: '2024-03-14T22:30:00Z', updatedAt: '2024-03-15T01:15:00Z', affectedSystems: 5 },
  { id: 'INC-2024-0844', title: 'Phishing Campaign Targeting Employees', description: 'Credential harvesting emails impersonating IT department', status: 'resolved', priority: 'medium', assignee: 'Emily Watson', category: 'Phishing', createdAt: '2024-03-14T10:00:00Z', updatedAt: '2024-03-14T18:30:00Z', affectedSystems: 0 },
  { id: 'INC-2024-0843', title: 'Data Exfiltration Alert - S3 Bucket', description: 'Unusual outbound data transfer from cloud storage', status: 'investigating', priority: 'high', assignee: 'Sarah Chen', category: 'Data Breach', createdAt: '2024-03-13T16:45:00Z', updatedAt: '2024-03-14T09:20:00Z', affectedSystems: 2 },
  { id: 'INC-2024-0842', title: 'Zero-Day Exploit in Web Application', description: 'CVE-2024-XXXX exploitation attempt blocked by WAF', status: 'closed', priority: 'critical', assignee: 'Alex Rivera', category: 'Vulnerability', createdAt: '2024-03-12T03:15:00Z', updatedAt: '2024-03-13T11:00:00Z', affectedSystems: 1 },
  { id: 'INC-2024-0841', title: 'Insider Threat - Privilege Escalation', description: 'Employee accessed restricted database without authorization', status: 'open', priority: 'high', assignee: 'Marcus Johnson', category: 'Insider Threat', createdAt: '2024-03-11T14:20:00Z', updatedAt: '2024-03-11T14:20:00Z', affectedSystems: 1 },
  { id: 'INC-2024-0840', title: 'Malware Found on Endpoint DEV-042', description: 'Trojan detected during scheduled scan', status: 'resolved', priority: 'medium', assignee: 'Emily Watson', category: 'Malware', createdAt: '2024-03-10T09:30:00Z', updatedAt: '2024-03-10T15:45:00Z', affectedSystems: 1 },
];

export const mockVulnerabilities: Vulnerability[] = [
  { id: 'VUL-001', cveId: 'CVE-2024-21762', title: 'FortiOS SSL VPN Buffer Overflow', severity: 'critical', cvssScore: 9.8, patchStatus: 'unpatched', affectedAssets: 12, discoveredAt: '2024-03-10T00:00:00Z', dueDate: '2024-03-17T00:00:00Z', description: 'Remote code execution via crafted HTTP requests' },
  { id: 'VUL-002', cveId: 'CVE-2024-1086', title: 'Linux Kernel Use-After-Free', severity: 'high', cvssScore: 7.8, patchStatus: 'in_progress', affectedAssets: 45, discoveredAt: '2024-03-08T00:00:00Z', dueDate: '2024-03-22T00:00:00Z', description: 'Local privilege escalation in netfilter subsystem' },
  { id: 'VUL-003', cveId: 'CVE-2024-21412', title: 'Windows SmartScreen Bypass', severity: 'high', cvssScore: 8.1, patchStatus: 'patched', affectedAssets: 230, discoveredAt: '2024-03-05T00:00:00Z', dueDate: '2024-03-12T00:00:00Z', description: 'Security feature bypass via malicious file download' },
  { id: 'VUL-004', cveId: 'CVE-2024-0519', title: 'OpenSSL Denial of Service', severity: 'medium', cvssScore: 5.3, patchStatus: 'patched', affectedAssets: 18, discoveredAt: '2024-03-01T00:00:00Z', dueDate: '2024-03-15T00:00:00Z', description: 'NULL pointer dereference in PKCS12 parsing' },
  { id: 'VUL-005', cveId: 'CVE-2024-23897', title: 'Jenkins Arbitrary File Read', severity: 'critical', cvssScore: 9.1, patchStatus: 'unpatched', affectedAssets: 3, discoveredAt: '2024-02-28T00:00:00Z', dueDate: '2024-03-07T00:00:00Z', description: 'Arbitrary file read via CLI command parser' },
  { id: 'VUL-006', cveId: 'CVE-2024-0204', title: 'GoAnywhere MFT Authentication Bypass', severity: 'critical', cvssScore: 9.8, patchStatus: 'in_progress', affectedAssets: 2, discoveredAt: '2024-02-25T00:00:00Z', dueDate: '2024-03-04T00:00:00Z', description: 'Pre-auth RCE in admin portal' },
];

export const mockUsers: User[] = [
  { id: '1', name: 'Sarah Chen', email: 'sarah.chen@acmecorp.com', role: 'admin', department: 'Security Operations', lastActive: '2024-03-15T14:45:00Z', status: 'active' },
  { id: '2', name: 'Marcus Johnson', email: 'marcus.j@acmecorp.com', role: 'analyst', department: 'Incident Response', lastActive: '2024-03-15T12:30:00Z', status: 'active' },
  { id: '3', name: 'Emily Watson', email: 'emily.w@acmecorp.com', role: 'analyst', department: 'Threat Intelligence', lastActive: '2024-03-15T10:15:00Z', status: 'active' },
  { id: '4', name: 'Alex Rivera', email: 'alex.r@acmecorp.com', role: 'manager', department: 'Security Operations', lastActive: '2024-03-14T18:00:00Z', status: 'active' },
  { id: '5', name: 'James Park', email: 'james.p@acmecorp.com', role: 'viewer', department: 'Compliance', lastActive: '2024-03-13T09:00:00Z', status: 'inactive' },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Critical Incident Assigned', message: 'INC-2024-0847 has been assigned to you', type: 'danger', read: false, timestamp: '2024-03-15T14:45:00Z' },
  { id: '2', title: 'Patch Available', message: 'Critical patch for CVE-2024-21762 is ready', type: 'warning', read: false, timestamp: '2024-03-15T12:00:00Z' },
  { id: '3', title: 'Report Generated', message: 'Monthly security report is ready for download', type: 'info', read: false, timestamp: '2024-03-15T09:30:00Z' },
  { id: '4', title: 'Incident Resolved', message: 'INC-2024-0844 has been marked as resolved', type: 'success', read: true, timestamp: '2024-03-14T18:30:00Z' },
  { id: '5', title: 'New User Added', message: 'James Park has been added to the platform', type: 'info', read: true, timestamp: '2024-03-13T09:00:00Z' },
];

export const mockRoles: Role[] = [
  { id: '1', name: 'Administrator', description: 'Full system access with user and role management', permissions: ['all'], userCount: 2 },
  { id: '2', name: 'Security Analyst', description: 'Manage incidents, vulnerabilities, and reports', permissions: ['incidents.read', 'incidents.write', 'vulnerabilities.read', 'reports.read'], userCount: 5 },
  { id: '3', name: 'Manager', description: 'View analytics, approve actions, manage team', permissions: ['incidents.read', 'analytics.read', 'reports.read', 'users.read'], userCount: 3 },
  { id: '4', name: 'Viewer', description: 'Read-only access to dashboards and reports', permissions: ['dashboard.read', 'reports.read'], userCount: 8 },
];

export const mockActivities: ActivityItem[] = [
  { id: '1', action: 'Updated status', target: 'INC-2024-0847', user: 'Sarah Chen', timestamp: '2024-03-15T14:45:00Z', type: 'incident' },
  { id: '2', action: 'Created incident', target: 'INC-2024-0846', user: 'System', timestamp: '2024-03-15T06:12:00Z', type: 'incident' },
  { id: '3', action: 'Patched vulnerability', target: 'CVE-2024-21412', user: 'Alex Rivera', timestamp: '2024-03-14T16:00:00Z', type: 'vulnerability' },
  { id: '4', action: 'Generated report', target: 'Monthly Security Report', user: 'Emily Watson', timestamp: '2024-03-14T10:00:00Z', type: 'system' },
  { id: '5', action: 'Added user', target: 'James Park', user: 'Sarah Chen', timestamp: '2024-03-13T09:00:00Z', type: 'user' },
];

export const mockTestimonials: Testimonial[] = [
  { id: '1', name: 'David Kim', role: 'CISO', company: 'TechVault Inc.', content: 'CyberShield reduced our mean time to respond by 73%. The incident workflow automation is a game-changer for our SOC team.', rating: 5 },
  { id: '2', name: 'Lisa Thompson', role: 'Security Director', company: 'GlobalFinance Corp', content: 'The vulnerability tracking and compliance reporting features alone justified the investment. Our audit prep time dropped from weeks to days.', rating: 5 },
  { id: '3', name: 'Robert Hayes', role: 'SOC Manager', company: 'CloudNet Systems', content: 'Best-in-class threat intelligence integration. We detected and contained a zero-day attack within 12 minutes of deployment.', rating: 5 },
];

export const incidentTrendData = [
  { name: 'Jan', incidents: 42, resolved: 38 },
  { name: 'Feb', incidents: 55, resolved: 51 },
  { name: 'Mar', incidents: 48, resolved: 45 },
  { name: 'Apr', incidents: 61, resolved: 58 },
  { name: 'May', incidents: 53, resolved: 50 },
  { name: 'Jun', incidents: 67, resolved: 64 },
];

export const severityDistribution = [
  { name: 'Critical', value: 12, color: '#EF4444' },
  { name: 'High', value: 28, color: '#F59E0B' },
  { name: 'Medium', value: 45, color: '#3B82F6' },
  { name: 'Low', value: 35, color: '#22C55E' },
];

export const threatCategoryData = [
  { name: 'Malware', value: 32 },
  { name: 'Phishing', value: 24 },
  { name: 'DDoS', value: 18 },
  { name: 'Insider', value: 12 },
  { name: 'Other', value: 14 },
];

export const weeklyActivityData = [
  { name: 'Mon', alerts: 45, resolved: 38 },
  { name: 'Tue', alerts: 52, resolved: 48 },
  { name: 'Wed', alerts: 38, resolved: 35 },
  { name: 'Thu', alerts: 65, resolved: 58 },
  { name: 'Fri', alerts: 48, resolved: 44 },
  { name: 'Sat', alerts: 22, resolved: 20 },
  { name: 'Sun', alerts: 18, resolved: 16 },
];

export const riskScoreData = [
  { name: 'Week 1', score: 72 },
  { name: 'Week 2', score: 68 },
  { name: 'Week 3', score: 65 },
  { name: 'Week 4', score: 58 },
  { name: 'Week 5', score: 52 },
  { name: 'Week 6', score: 48 },
];
