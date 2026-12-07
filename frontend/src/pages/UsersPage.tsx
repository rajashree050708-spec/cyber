// @ts-nocheck
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Mail, MoreVertical } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {  } from '@/components/ui/Button';
import { mockUsers } from '@/services/mockData';
import { formatRelativeTime, getInitials } from '@/utils/helpers';
import { usersApi } from '@/services/api';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>(mockUsers);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    usersApi.getAll()
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.error('Failed to load users', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Users</h1>
            <p className="text-sm text-slate-400 mt-1">{users.length} team members</p>
          </div>
          <Button><Plus className="w-4 h-4" /> Add User</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {users.map((user, i) => (
            <motion.div key={user.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card hover>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-white">
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{user.name}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Mail className="w-3 h-3" /> {user.email}
                      </p>
                    </div>
                  </div>
                  <button className="p-1 text-slate-400 hover:text-white"><MoreVertical className="w-4 h-4" /></button>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
                  <Badge status={user.role} />
                  <Badge status={user.status} />
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                  <span>{user.department}</span>
                  <span>Active {formatRelativeTime(user.lastActive)}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
