// @ts-nocheck
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {  } from '@/components/ui/Button';
import { mockIncidents } from '@/services/mockData';
import { formatDate } from '@/utils/helpers';
import type { IncidentPriority, IncidentStatus } from '@/types';

const PAGE_SIZE = 5;

export default function IncidentsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<'createdAt' | 'priority'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let data = [...mockIncidents];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (i) => i.title.toLowerCase().includes(q) || i.id.toLowerCase().includes(q) || i.assignee.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') data = data.filter((i) => i.status === statusFilter);
    if (priorityFilter !== 'all') data = data.filter((i) => i.priority === priorityFilter);

    const priorityOrder: Record<IncidentPriority, number> = { critical: 0, high: 1, medium: 2, low: 3 };
    data.sort((a, b) => {
      if (sortField === 'priority') {
        const diff = priorityOrder[a.priority] - priorityOrder[b.priority];
        return sortDir === 'asc' ? diff : -diff;
      }
      const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return sortDir === 'asc' ? diff : -diff;
    });
    return data;
  }, [search, statusFilter, priorityFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('desc'); }
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Incidents</h1>
            <p className="text-sm text-slate-400 mt-1">{filtered.length} incidents tracked</p>
          </div>
          <Button>Create Incident</Button>
        </div>

        <Card>
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search incidents..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-primary/50"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                className="rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Status</option>
                {(['open', 'investigating', 'contained', 'resolved', 'closed'] as IncidentStatus[]).map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
              <select
                value={priorityFilter}
                onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }}
                className="rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Priority</option>
                {(['critical', 'high', 'medium', 'low'] as IncidentPriority[]).map((p) => (
                  <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-500 border-b border-white/5">
                  <th className="text-left py-3 px-2 font-medium">ID</th>
                  <th className="text-left py-3 px-2 font-medium">Title</th>
                  <th className="text-left py-3 px-2 font-medium">Status</th>
                  <th className="text-left py-3 px-2 font-medium cursor-pointer hover:text-white" onClick={() => toggleSort('priority')}>
                    Priority {sortField === 'priority' && (sortDir === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="text-left py-3 px-2 font-medium">Assignee</th>
                  <th className="text-left py-3 px-2 font-medium cursor-pointer hover:text-white" onClick={() => toggleSort('createdAt')}>
                    Created {sortField === 'createdAt' && (sortDir === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="text-right py-3 px-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((inc, i) => (
                  <motion.tr
                    key={inc.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3 px-2 text-primary font-mono text-xs">{inc.id}</td>
                    <td className="py-3 px-2 text-white max-w-[220px]">
                      <p className="truncate font-medium">{inc.title}</p>
                      <p className="text-xs text-slate-500">{inc.category}</p>
                    </td>
                    <td className="py-3 px-2"><Badge status={inc.status} /></td>
                    <td className="py-3 px-2"><Badge status={inc.priority} /></td>
                    <td className="py-3 px-2 text-slate-300">{inc.assignee}</td>
                    <td className="py-3 px-2 text-slate-400">{formatDate(inc.createdAt)}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-white/5"><Eye className="w-4 h-4" /></button>
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-warning hover:bg-white/5"><Pencil className="w-4 h-4" /></button>
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-danger hover:bg-white/5"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
            <p className="text-sm text-slate-500">
              Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm text-slate-400 px-2">{page} / {totalPages}</span>
              <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
