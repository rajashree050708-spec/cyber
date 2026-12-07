import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { Users, Server, FileText, LogOut, Activity, BarChart, ShieldAlert, Settings as SettingsIcon, List, UserPlus, FileBarChart2, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AdminNotifications from './AdminNotifications';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('Overview');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#080D18] flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#0B1220] border-r border-[#263449] hidden md:flex flex-col">
        <div className="p-6 border-b border-border-color">
          <h2 className="text-xl font-bold text-brand-cyan dark:text-brand-cyan">Admin Panel</h2>
        </div>
        <nav className="flex-grow p-4 space-y-1 overflow-y-auto">
          {[
            { id: 'Overview', icon: BarChart },
            { id: 'Threat Alerts', icon: Bell },
            { id: 'New Users', icon: UserPlus },
            { id: 'User Login History', icon: Activity },
            { id: 'Settings', icon: SettingsIcon },
            { id: 'Vulnerabilities', icon: ShieldAlert },
            { id: 'Login List', icon: List },
            { id: 'System Health', icon: Server },
            { id: 'Reports', icon: FileBarChart2 },
            { id: 'User Management', icon: Users },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-left ${
                activeView === item.id 
                  ? 'bg-brand-cyan/10 text-brand-cyan font-medium' 
                  : 'text-text-secondary hover:bg-gray-200 dark:hover:bg-slate-800'
              }`}
            >
              <item.icon className="w-5 h-5" /> {item.id}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-border-color">
          <Button variant="ghost" onClick={handleLogout} className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10">
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-bold dark:text-white"
          >
            {activeView}
          </motion.h1>
          <div className="md:hidden">
             <Button variant="outline" size="sm" onClick={handleLogout}>Logout</Button>
          </div>
        </div>

        {activeView === 'Overview' && (
          <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="flex items-center gap-4 border-l-4 border-l-brand-cyan">
            <div className="p-3 bg-brand-cyan/10 rounded-lg"><Users className="w-6 h-6 text-brand-cyan" /></div>
            <div>
              <p className="text-sm text-text-secondary">Total Users</p>
              <h3 className="text-2xl font-bold dark:text-white">1,248</h3>
            </div>
          </Card>
          <Card className="flex items-center gap-4 border-l-4 border-l-brand-purple">
            <div className="p-3 bg-brand-purple/10 rounded-lg"><FileText className="w-6 h-6 text-brand-purple" /></div>
            <div>
              <p className="text-sm text-text-secondary">Enquiries</p>
              <h3 className="text-2xl font-bold dark:text-white">342</h3>
            </div>
          </Card>
          <Card className="flex items-center gap-4 border-l-4 border-l-green-500">
            <div className="p-3 bg-green-500/10 rounded-lg"><Server className="w-6 h-6 text-green-500" /></div>
            <div>
              <p className="text-sm text-text-secondary">Active Services</p>
              <h3 className="text-2xl font-bold dark:text-white">56</h3>
            </div>
          </Card>
          <Card className="flex items-center gap-4 border-l-4 border-l-orange-500">
            <div className="p-3 bg-orange-500/10 rounded-lg"><ShieldAlert className="w-6 h-6 text-orange-500" /></div>
            <div>
              <p className="text-sm text-text-secondary">Alerts</p>
              <h3 className="text-2xl font-bold dark:text-white">3</h3>
            </div>
          </Card>
        </div>

        {/* Recent Logins Table */}
        <Card className="overflow-x-auto">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 dark:text-white">
            <Activity className="w-5 h-5 text-brand-cyan" /> Recent Logins
          </h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-color text-text-secondary text-sm">
                <th className="pb-3 px-4 font-medium">User</th>
                <th className="pb-3 px-4 font-medium">Role</th>
                <th className="pb-3 px-4 font-medium">IP Address</th>
                <th className="pb-3 px-4 font-medium">Timestamp</th>
                <th className="pb-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm dark:text-gray-300">
              <tr className="border-b border-border-color/50 hover:bg-gray-50 dark:hover:bg-slate-800/50">
                <td className="py-3 px-4">Admin</td>
                <td className="py-3 px-4"><span className="px-2 py-1 bg-red-500/10 text-red-500 rounded text-xs">Admin</span></td>
                <td className="py-3 px-4 font-mono text-xs">192.168.1.1</td>
                <td className="py-3 px-4">Just now</td>
                <td className="py-3 px-4"><span className="text-green-500">Success</span></td>
              </tr>
              <tr className="border-b border-border-color/50 hover:bg-gray-50 dark:hover:bg-slate-800/50">
                <td className="py-3 px-4">Jane Doe</td>
                <td className="py-3 px-4"><span className="px-2 py-1 bg-brand-cyan/10 text-brand-cyan rounded text-xs">User</span></td>
                <td className="py-3 px-4 font-mono text-xs">203.0.113.45</td>
                <td className="py-3 px-4">2 mins ago</td>
                <td className="py-3 px-4"><span className="text-green-500">Success</span></td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                <td className="py-3 px-4">Unknown</td>
                <td className="py-3 px-4"><span className="px-2 py-1 bg-gray-500/10 text-gray-500 rounded text-xs">None</span></td>
                <td className="py-3 px-4 font-mono text-xs">198.51.100.22</td>
                <td className="py-3 px-4">15 mins ago</td>
                <td className="py-3 px-4"><span className="text-red-500">Failed</span></td>
              </tr>
            </tbody>
          </table>
        </Card>
        </>
        )}
        
        {activeView === 'Threat Alerts' && (
          <div className="w-full">
            <AdminNotifications />
          </div>
        )}

        {activeView !== 'Overview' && activeView !== 'Threat Alerts' && (
          <Card className="p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
             <Activity className="w-16 h-16 text-brand-cyan/50 mb-4" />
             <h2 className="text-xl font-bold text-text-primary dark:text-white mb-2">{activeView} Module</h2>
             <p className="text-text-secondary dark:text-gray-400">This module is fully accessible to Administrators.</p>
          </Card>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
