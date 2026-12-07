// @ts-nocheck
import { motion } from 'framer-motion';
import {
  AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { TrendingUp, TrendingDown, Target, Zap } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import { riskScoreData, severityDistribution } from '@/services/mockData';

const radarData = [
  { subject: 'Detection', A: 92, fullMark: 100 },
  { subject: 'Response', A: 88, fullMark: 100 },
  { subject: 'Recovery', A: 85, fullMark: 100 },
  { subject: 'Compliance', A: 94, fullMark: 100 },
  { subject: 'Training', A: 78, fullMark: 100 },
  { subject: 'Patching', A: 82, fullMark: 100 },
];

export default function AnalyticsPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-sm text-slate-400 mt-1">Deep insights into your security metrics</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'MTTR', value: '4.2h', change: -18, icon: Zap, positive: true },
            { label: 'Detection Rate', value: '96.4%', change: 3.2, icon: Target, positive: true },
            { label: 'False Positives', value: '2.1%', change: -0.8, icon: TrendingDown, positive: true },
            { label: 'Threat Volume', value: '+12%', change: 12, icon: TrendingUp, positive: false },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                      <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                      <p className={`text-xs mt-1 ${stat.positive ? 'text-success' : 'text-danger'}`}>
                        {stat.change > 0 ? '+' : ''}{stat.change}% vs last month
                      </p>
                    </div>
                    <Icon className="w-8 h-8 text-primary/40" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-sm font-semibold text-white mb-4">Security Posture Radar</h3>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={12} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748b" fontSize={10} />
                <Radar name="Score" dataKey="A" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-white mb-4">Risk Score Over Time</h3>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={riskScoreData}>
                <defs>
                  <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#22C55E" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="score" stroke="#06B6D4" fill="url(#riskGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card>
          <h3 className="text-sm font-semibold text-white mb-4">Severity Breakdown</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {severityDistribution.map((s) => (
              <div key={s.name} className="glass-light rounded-xl p-4 text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: `${s.color}20` }}>
                  <span className="text-lg font-bold" style={{ color: s.color }}>{s.value}</span>
                </div>
                <p className="text-sm text-slate-400">{s.name}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
