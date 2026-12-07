// @ts-nocheck
import { motion } from 'framer-motion';
import { AlertTriangle, Shield, Clock } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { mockVulnerabilities } from '@/services/mockData';
import { formatDate, getSeverityColor } from '@/utils/helpers';

export default function VulnerabilitiesPage() {
  const critical = mockVulnerabilities.filter((v) => v.severity === 'critical').length;
  const unpatched = mockVulnerabilities.filter((v) => v.patchStatus === 'unpatched').length;

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Vulnerabilities</h1>
          <p className="text-sm text-slate-400 mt-1">Track and remediate security vulnerabilities</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Critical', value: critical, icon: AlertTriangle, color: 'text-danger' },
            { label: 'Unpatched', value: unpatched, icon: Shield, color: 'text-warning' },
            { label: 'Total CVEs', value: mockVulnerabilities.length, icon: Clock, color: 'text-primary' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/5"><Icon className={`w-6 h-6 ${stat.color}`} /></div>
                    <div>
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockVulnerabilities.map((vuln, i) => (
            <motion.div key={vuln.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card hover className="h-full">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs font-mono text-primary">{vuln.cveId}</p>
                    <h3 className="text-base font-semibold text-white mt-1">{vuln.title}</h3>
                  </div>
                  <Badge status={vuln.severity} />
                </div>

                <p className="text-sm text-slate-400 mb-4 line-clamp-2">{vuln.description}</p>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">CVSS Score</span>
                      <span className="font-bold" style={{ color: getSeverityColor(vuln.cvssScore) }}>{vuln.cvssScore}</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${vuln.cvssScore * 10}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: getSeverityColor(vuln.cvssScore) }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>{vuln.affectedAssets} assets</span>
                      <span>Due {formatDate(vuln.dueDate)}</span>
                    </div>
                    <Badge status={vuln.patchStatus} />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
