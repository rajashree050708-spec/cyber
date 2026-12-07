export type IncidentStatus = 'open' | 'investigating' | 'contained' | 'resolved' | 'closed';
export type IncidentPriority = 'critical' | 'high' | 'medium' | 'low';
export type VulnerabilitySeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type PatchStatus = 'patched' | 'in_progress' | 'unpatched' | 'not_applicable';
export type UserRole = 'admin' | 'analyst' | 'viewer' | 'manager';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department: string;
  lastActive: string;
  status: 'active' | 'inactive';
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  status: IncidentStatus;
  priority: IncidentPriority;
  assignee: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  affectedSystems: number;
}

export interface Vulnerability {
  id: string;
  cveId: string;
  title: string;
  severity: VulnerabilitySeverity;
  cvssScore: number;
  patchStatus: PatchStatus;
  affectedAssets: number;
  discoveredAt: string;
  dueDate: string;
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'danger' | 'success';
  read: boolean;
  timestamp: string;
}

export interface DashboardStat {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
}

export interface ActivityItem {
  id: string;
  action: string;
  target: string;
  user: string;
  timestamp: string;
  type: 'incident' | 'vulnerability' | 'user' | 'system';
}

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organization: string;
  industry: string;
  teamSize: string;
  password: string;
  confirmPassword: string;
  mfaEnabled: boolean;
  acceptTerms: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
