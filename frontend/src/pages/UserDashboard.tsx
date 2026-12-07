import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Bell, Activity, ShieldCheck, User as UserIcon, LogOut, LayoutDashboard, FileText, Server, Settings as SettingsIcon, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  // Assume a flag 'isFirstLogin' for the new user experience. We can mock it by checking localStorage or just default to true for the demo.
  const [isFirstLogin, setIsFirstLogin] = useState(() => {
    return localStorage.getItem('hasLoggedInBefore') !== 'true';
  });
  const [activeView, setActiveView] = useState(isFirstLogin ? 'Query Form' : 'Dashboard');

  const [queryForm, setQueryForm] = useState({
    name: user?.name || '',
    company: user?.company || '',
    email: user?.email || '',
    subject: '',
    description: '',
    priority: 'Medium'
  });

  const [isQuerySubmitted, setIsQuerySubmitted] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsQuerySubmitted(true);
    localStorage.setItem('hasLoggedInBefore', 'true');
    setIsFirstLogin(false);
  };

  // Mock checking first login
  useEffect(() => {
    if (!isFirstLogin) {
      localStorage.setItem('hasLoggedInBefore', 'true');
    }
  }, [isFirstLogin]);


  const navItems = [
    { id: 'Dashboard', icon: LayoutDashboard },
    { id: 'Query Form', icon: MessageSquare },
    { id: 'My Reports', icon: FileText },
    { id: 'System Health', icon: Server },
    { id: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col md:flex-row pt-20 md:pt-0">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-gray-100 dark:bg-slate-900 border-r border-border-color md:h-screen md:sticky md:top-0 md:flex flex-col hidden md:flex">
        <div className="p-6 border-b border-border-color mt-16 md:mt-0">
          <h2 className="text-xl font-bold text-brand-cyan dark:text-gray-200">User Portal</h2>
        </div>
        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-left ${
                activeView === item.id 
                  ? 'bg-brand-cyan/20 text-brand-cyan dark:text-gray-200 font-medium' 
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

      {/* Mobile Horizontal Nav (simple version) */}
      <div className="md:hidden flex overflow-x-auto p-4 gap-2 bg-gray-100 dark:bg-slate-900 border-b border-border-color">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm ${
                activeView === item.id 
                  ? 'bg-brand-cyan text-white' 
                  : 'bg-white dark:bg-slate-800 text-text-secondary'
              }`}
            >
              {item.id}
            </button>
          ))}
      </div>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-text-primary dark:text-white mb-4 md:mb-0"
          >
            {isFirstLogin && activeView === 'Query Form' ? 'Welcome! How can I help you today?' : activeView}
          </motion.h1>
        </div>

        {activeView === 'Dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cyber Overview */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-brand-cyan/20 flex flex-col items-center justify-center p-6">
                  <ShieldCheck className="w-8 h-8 text-brand-cyan dark:text-gray-200 mb-2" />
                  <h4 className="text-2xl font-bold dark:text-white">Optimal</h4>
                  <p className="text-xs text-text-secondary">System Health</p>
                </Card>
                <Card className="bg-brand-purple/10 flex flex-col items-center justify-center p-6">
                  <Activity className="w-8 h-8 text-brand-purple mb-2" />
                  <h4 className="text-2xl font-bold dark:text-white">Active</h4>
                  <p className="text-xs text-text-secondary">Monitoring</p>
                </Card>
                <Card className="bg-orange-500/10 flex flex-col items-center justify-center p-6">
                  <ShieldAlert className="w-8 h-8 text-orange-500 mb-2" />
                  <h4 className="text-2xl font-bold dark:text-white">0</h4>
                  <p className="text-xs text-text-secondary">Threats</p>
                </Card>
              </div>

              <Card>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 dark:text-white">
                  <Bell className="w-5 h-5 text-brand-cyan dark:text-gray-200" /> Recent Updates
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium dark:text-white">System is secure</p>
                      <p className="text-xs text-text-secondary">No vulnerabilities detected in the last scan.</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            
            {/* Quick Profile */}
            <Card className="lg:col-span-1 p-6 h-fit">
               <div className="flex flex-col items-center text-center">
                 <div className="w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                   <UserIcon className="w-10 h-10 text-gray-500" />
                 </div>
                 <h3 className="text-xl font-bold dark:text-white">{user?.name}</h3>
                 <p className="text-text-secondary dark:text-gray-400 text-sm mb-4">{user?.email}</p>
                 <Button variant="outline" className="w-full text-sm" onClick={() => setActiveView('Settings')}>Manage Profile</Button>
               </div>
            </Card>
          </div>
        )}

        {activeView === 'Query Form' && (
          <Card className="max-w-2xl mx-auto p-6 md:p-8 mt-4">
             {isQuerySubmitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold dark:text-white mb-2">Query Submitted Successfully</h2>
                  <p className="text-text-secondary dark:text-gray-400 mb-6">Our security experts will review your request and get back to you shortly. You can track the status in the Dashboard.</p>
                  <Button onClick={() => setActiveView('Dashboard')}>Go to Dashboard</Button>
                </div>
             ) : (
                <form onSubmit={handleQuerySubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Full Name" value={queryForm.name} onChange={(e) => setQueryForm({...queryForm, name: e.target.value})} required />
                    <Input label="Company Name" value={queryForm.company} onChange={(e) => setQueryForm({...queryForm, company: e.target.value})} />
                  </div>
                  <Input label="Email Address" type="email" value={queryForm.email} onChange={(e) => setQueryForm({...queryForm, email: e.target.value})} required />
                  <Input label="Subject" value={queryForm.subject} onChange={(e) => setQueryForm({...queryForm, subject: e.target.value})} required />
                  
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Query / Issue Description</label>
                    <textarea 
                      required
                      rows={5}
                      className="w-full bg-white dark:bg-[#1a2235] border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all"
                      value={queryForm.description}
                      onChange={(e) => setQueryForm({...queryForm, description: e.target.value})}
                    ></textarea>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Priority</label>
                    <select 
                      className="w-full bg-white dark:bg-[#1a2235] border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all"
                      value={queryForm.priority}
                      onChange={(e) => setQueryForm({...queryForm, priority: e.target.value})}
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Critical</option>
                    </select>
                  </div>
                  
                  <Button type="submit" className="w-full">Submit Request</Button>
                </form>
             )}
          </Card>
        )}

        {activeView === 'Settings' && (
          <div className="max-w-2xl">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-6 dark:text-white border-b border-border-color pb-4">Personal Profile</h3>
              <form className="space-y-6">
                <Input label="Full Name" defaultValue={user?.name} />
                <Input label="Company Name" defaultValue={user?.company || ''} />
                <Input label="Email Address" type="email" defaultValue={user?.email} disabled />
                
                <div className="space-y-1">
                  <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Password</label>
                  <div className="relative">
                    <input 
                      type="password" 
                      defaultValue="password123" 
                      className="w-full bg-white dark:bg-[#1a2235] border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all pr-20"
                    />
                    <button type="button" className="absolute right-3 top-2.5 text-sm text-brand-cyan dark:text-gray-200">Change</button>
                  </div>
                </div>

                <div className="pt-4 border-t border-border-color">
                  <Button type="button">Save Changes</Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {['My Reports', 'System Health'].includes(activeView) && (
          <Card className="p-10 text-center">
            <Activity className="w-16 h-16 text-brand-cyan dark:text-gray-200/50 mx-auto mb-4" />
            <h2 className="text-xl font-bold dark:text-white mb-2">{activeView}</h2>
            <p className="text-text-secondary dark:text-gray-400">Content for {activeView} will appear here.</p>
          </Card>
        )}

      </main>
    </div>
  );
};

export default UserDashboard;
