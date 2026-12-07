// @ts-nocheck
import { motion } from 'framer-motion';
import { KeyRound, Users, Shield } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import {  } from '@/components/ui/Button';
import { mockRoles } from '@/services/mockData';

export default function RolesPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Roles & Permissions</h1>
            <p className="text-sm text-slate-400 mt-1">Manage access control for your organization</p>
          </div>
          <Button><KeyRound className="w-4 h-4" /> Create Role</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockRoles.map((role, i) => (
            <motion.div key={role.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card hover className="h-full">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">{role.name}</h3>
                    <p className="text-sm text-slate-400 mt-1">{role.description}</p>
                    <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
                      <Users className="w-3.5 h-3.5" />
                      {role.userCount} users
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <p className="text-xs text-slate-500 mb-2">Permissions</p>
                  <div className="flex flex-wrap gap-1.5">
                    {role.permissions.map((perm) => (
                      <span key={perm} className="px-2 py-0.5 rounded-md bg-white/5 text-xs text-slate-300 font-mono">
                        {perm}
                      </span>
                    ))}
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
