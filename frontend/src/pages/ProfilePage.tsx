// @ts-nocheck
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Activity, Settings, Mail, Building2, Calendar } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {  } from '@/components/ui/Button';
import { mockActivities } from '@/services/mockData';
import { formatRelativeTime, getInitials } from '@/utils/helpers';
import { authApi, reportsApi } from '@/services/api';

export default function ProfilePage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activities, setActivities] = useState<any[]>(mockActivities);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([authApi.me(), reportsApi.getDashboard()])
      .then(([userRes, dashboardRes]) => {
        setCurrentUser(userRes.data);
        setActivities(dashboardRes.data.activities);
      })
      .catch((err) => {
        console.error('Failed to load profile details', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const name = currentUser?.name || 'Sarah Chen';
  const role = currentUser?.role || 'admin';
  const department = currentUser?.department || 'Security Operations';
  const email = currentUser?.email || 'sarah.chen@acmecorp.com';
  const mfaActive = currentUser?.mfaEnabled ? 'active' : 'inactive';

  const userActivities = activities.filter(act => act.user === name);
  const displayActivities = userActivities.length > 0 ? userActivities : activities;

  return (
    <PageTransition>
      <div className="space-y-6 max-w-4xl">
        <Card glow>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-white"
            >
              {getInitials(name)}
            </motion.div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold text-white">{name}</h1>
              <p className="text-slate-400 mt-1 capitalize">{role} - {department}</p>
              <div className="flex items-center gap-3 mt-3 justify-center sm:justify-start">
                <Badge status={role} />
                <Badge status="active" />
              </div>
            </div>
            <Button variant="outline"><Settings className="w-4 h-4" /> Edit Profile</Button>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-primary" /> Account Details
            </h3>
            <div className="space-y-3">
              {[
                { icon: Mail, label: 'Email', value: email },
                { icon: Building2, label: 'Department', value: department },
                { icon: Calendar, label: 'Member Since', value: 'January 2023' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl glass-light">
                    <Icon className="w-4 h-4 text-slate-500" />
                    <div>
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="text-sm text-white">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" /> Security
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl glass-light">
                <span className="text-sm text-slate-300">Multi-Factor Auth</span>
                <Badge status={mfaActive} />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl glass-light">
                <span className="text-sm text-slate-300">Last Password Change</span>
                <span className="text-sm text-slate-400">14 days ago</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl glass-light">
                <span className="text-sm text-slate-300">Active Sessions</span>
                <span className="text-sm text-primary">1 device</span>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-2">Change Password</Button>
            </div>
          </Card>
        </div>

        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Recent Activity
          </h3>
          <div className="space-y-3">
            {displayActivities.slice(0, 4).map((act) => (
              <div key={act.id} className="flex items-center gap-3 p-3 rounded-xl glass-light">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="text-sm text-white">{act.action} <span className="text-primary">{act.target}</span></p>
                  <p className="text-xs text-slate-500">{formatRelativeTime(act.timestamp)}</p>
                </div>
              </div>
            ))}
            {displayActivities.length === 0 && (
              <p className="text-sm text-slate-500 text-center py-4">No recent activity logs</p>
            )}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
