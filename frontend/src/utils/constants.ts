export const COLORS = {
  primary: '#06B6D4',
  secondary: '#3B82F6',
  accent: '#8B5CF6',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  dark: '#020617',
  card: '#0F172A',
  border: 'rgba(255,255,255,0.08)',
} as const;

export const CHART_COLORS = ['#06B6D4', '#3B82F6', '#8B5CF6', '#22C55E', '#F59E0B', '#EF4444'];

export const STATUS_COLORS: Record<string, string> = {
  open: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  investigating: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  contained: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
  closed: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  info: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  patched: 'bg-green-500/20 text-green-400 border-green-500/30',
  in_progress: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  unpatched: 'bg-red-500/20 text-red-400 border-red-500/30',
  not_applicable: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  inactive: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
};

export const FEATURES = [
  { icon: 'Shield', title: 'Incident Management', description: 'Track, triage, and resolve security incidents with real-time collaboration and automated workflows.' },
  { icon: 'Brain', title: 'Threat Intelligence', description: 'Leverage global threat feeds and AI-powered analysis to stay ahead of emerging cyber threats.' },
  { icon: 'Bug', title: 'Vulnerability Tracking', description: 'Monitor CVE databases, prioritize remediation, and track patch status across your infrastructure.' },
  { icon: 'CheckCircle', title: 'Compliance', description: 'Maintain SOC 2, ISO 27001, and GDPR compliance with automated audit trails and reporting.' },
  { icon: 'FileText', title: 'Audit Logs', description: 'Complete visibility into all security events with immutable, tamper-proof audit logging.' },
  { icon: 'TrendingUp', title: 'Risk Analysis', description: 'Quantify and visualize organizational risk with dynamic scoring and trend analysis.' },
  { icon: 'BarChart3', title: 'Reports', description: 'Generate executive-ready reports with customizable templates and scheduled delivery.' },
  { icon: 'Bell', title: 'Notifications', description: 'Real-time alerts via email, Slack, and SMS with intelligent escalation policies.' },
  { icon: 'Users', title: 'User Management', description: 'Role-based access control with SSO integration and granular permission management.' },
];

export const WORKFLOW_STEPS = [
  { title: 'Threat Detection', description: 'AI-powered anomaly detection identifies suspicious activity in real-time.', icon: 'Radar' },
  { title: 'Investigation', description: 'Automated evidence collection and forensic analysis tools accelerate triage.', icon: 'Search' },
  { title: 'Containment', description: 'Instant isolation of affected systems to prevent lateral movement.', icon: 'Lock' },
  { title: 'Remediation', description: 'Guided remediation workflows with automated patch deployment.', icon: 'Wrench' },
  { title: 'Recovery', description: 'System restoration with integrity verification and rollback capabilities.', icon: 'RefreshCw' },
  { title: 'Closed', description: 'Post-incident review with lessons learned and policy updates.', icon: 'CheckCircle2' },
];

export const STATS = [
  { value: 1500, suffix: '+', label: 'Incidents Resolved' },
  { value: 99.8, suffix: '%', label: 'Resolution Rate', decimals: 1 },
  { value: 350, suffix: '+', label: 'Enterprise Clients' },
  { value: 24, suffix: '/7', label: 'Threat Monitoring' },
];

export const TRUSTED_COMPANIES = [
  'Microsoft', 'CrowdStrike', 'Palo Alto', 'Cisco', 'Cloudflare', 'IBM Security',
  'Fortinet', 'SentinelOne', 'Splunk', 'Rapid7', 'Qualys', 'Tenable',
];

export const CAROUSEL_SLIDES = [
  { title: 'Incident Response', subtitle: 'Respond to threats in minutes, not hours', gradient: 'from-cyan-500 to-blue-600', icon: 'ShieldAlert' },
  { title: 'Threat Intelligence', subtitle: 'Global threat feeds at your fingertips', gradient: 'from-blue-500 to-purple-600', icon: 'Globe' },
  { title: 'Security Analytics', subtitle: 'Deep insights from your security data', gradient: 'from-purple-500 to-pink-600', icon: 'LineChart' },
  { title: 'Risk Dashboard', subtitle: 'Quantify and prioritize organizational risk', gradient: 'from-orange-500 to-red-600', icon: 'Gauge' },
  { title: 'Compliance', subtitle: 'Stay audit-ready with automated compliance', gradient: 'from-green-500 to-teal-600', icon: 'Award' },
];

export const FAQ_ITEMS = [
  { question: 'What is CyberShield?', answer: 'CyberShield is an enterprise-grade cybersecurity platform for incident response, vulnerability tracking, and security analytics. It helps security teams detect, investigate, and remediate threats faster.' },
  { question: 'How does incident response work?', answer: 'Our platform provides automated threat detection, guided investigation workflows, instant containment capabilities, and comprehensive post-incident reporting to minimize breach impact.' },
  { question: 'Can I integrate with existing tools?', answer: 'Yes. CyberShield integrates with SIEM, SOAR, EDR, and cloud security tools via REST API, webhooks, and pre-built connectors for Splunk, Sentinel, and CrowdStrike.' },
  { question: 'Is my data secure?', answer: 'Absolutely. We use AES-256 encryption at rest, TLS 1.3 in transit, SOC 2 Type II certification, and zero-trust architecture with role-based access controls.' },
  { question: 'What compliance frameworks are supported?', answer: 'CyberShield supports SOC 2, ISO 27001, NIST CSF, GDPR, HIPAA, and PCI DSS with automated compliance mapping and audit-ready reports.' },
  { question: 'How do I get started?', answer: 'Sign up for a free trial, connect your security tools via our integration hub, and our onboarding team will help you configure workflows within 24 hours.' },
];

export const SIDEBAR_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Incidents', path: '/dashboard/incidents', icon: 'ShieldAlert' },
  { label: 'Vulnerabilities', path: '/dashboard/vulnerabilities', icon: 'Bug' },
  { label: 'Reports', path: '/dashboard/reports', icon: 'FileBarChart' },
  { label: 'Analytics', path: '/dashboard/analytics', icon: 'TrendingUp' },
  { label: 'Users', path: '/dashboard/users', icon: 'Users' },
  { label: 'Roles', path: '/dashboard/roles', icon: 'KeyRound' },
  { label: 'Settings', path: '/dashboard/settings', icon: 'Settings' },
];

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
