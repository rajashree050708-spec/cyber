// @ts-nocheck
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from 'recharts';
import {
  ShieldAlert, Bug, CheckCircle, TrendingDown, Activity,
} from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {
  mockIncidents, mockActivities, incidentTrendData,
  severityDistribution, weeklyActivityData,
} from '@/services/mockData';
import { formatRelativeTime } from '@/utils/helpers';
import { reportsApi } from '@/services/api';

export default function DashboardPage() {
  const [data, setData] = useState<any>({
    stats: { openIncidents: 12, criticalCves: 3, resolvedToday: 8, riskScore: 48 },
    incidents: mockIncidents,
    activities: mockActivities,
    incidentTrendData: incidentTrendData,
    severityDistribution: severityDistribution,
    weeklyActivityData: weeklyActivityData
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsApi.getDashboard()
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error('Failed to fetch dashboard data', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const statCards = [
    { label: 'Open Incidents', value: String(data.stats.openIncidents), change: -8, icon: ShieldAlert, color: 'text-danger' },
    { label: 'Critical CVEs', value: String(data.stats.criticalCves), change: -2, icon: Bug, color: 'text-warning' },
    { label: 'Resolved Today', value: String(data.stats.resolvedToday), change: 15, icon: CheckCircle, color: 'text-success' },
    { label: 'Risk Score', value: String(data.stats.riskScore), change: -12, icon: TrendingDown, color: 'text-primary' },
  ];
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Security Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Real-time overview of your security posture</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card hover>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                      <p className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                      <p className="text-xs text-success mt-1">{stat.change > 0 ? '+' : ''}{stat.change}% vs last week</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5">
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Incident Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={data.incidentTrendData}>
                <defs>
                  <linearGradient id="incidentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="incidents" stroke="#06B6D4" fill="url(#incidentGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="resolved" stroke="#22C55E" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-white mb-4">Severity Distribution</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={data.severityDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={4}>
                  {data.severityDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-2 justify-center">
              {data.severityDistribution.map((s) => (
                <div key={s.name} className="flex items-center gap-1.5 text-xs text-slate-400">
                  <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Recent Incidents</h3>
              <a href="/dashboard/incidents" className="text-xs text-primary hover:underline">View all</a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-slate-500 border-b border-white/5">
                    <th className="text-left py-3 font-medium">ID</th>
                    <th className="text-left py-3 font-medium">Title</th>
                    <th className="text-left py-3 font-medium">Status</th>
                    <th className="text-left py-3 font-medium">Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {data.incidents.slice(0, 5).map((inc) => (
                    <tr key={inc.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 text-primary font-mono text-xs">{inc.id}</td>
                      <td className="py-3 text-white max-w-[200px] truncate">{inc.title}</td>
                      <td className="py-3"><Badge status={inc.status} /></td>
                      <td className="py-3"><Badge status={inc.priority} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" /> Activity Feed
            </h3>
            <div className="space-y-4">
              {data.activities.map((act) => (
                <div key={act.id} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white">
                      <span className="text-slate-400">{act.user}</span> {act.action}
                    </p>
                    <p className="text-xs text-primary">{act.target}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{formatRelativeTime(act.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card>
          <h3 className="text-sm font-semibold text-white mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data.weeklyActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
              <Bar dataKey="alerts" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="resolved" fill="#06B6D4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </PageTransition>
  );
}
