import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Bell, Check, Trash2, Send, AlertTriangle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { API_BASE_URL } from '../utils/constants';

interface Notification {
  _id: string;
  fileName: string;
  userName: string;
  malwareName: string;
  severity: string;
  isRead: boolean;
  createdAt: string;
}

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [warningMessage, setWarningMessage] = useState('');

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/notifications`, getAuthHeaders());
      setNotifications(response.data);
    } catch (error) {
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await axios.put(`${API_BASE_URL}/admin/notifications/${id}/read`, {}, getAuthHeaders());
      setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
      toast.success('Notification marked as read');
    } catch (error) {
      toast.error('Failed to update notification');
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/admin/notifications/${id}`, getAuthHeaders());
      setNotifications(notifications.filter(n => n._id !== id));
      toast.success('Notification deleted');
    } catch (error) {
      toast.error('Failed to delete notification');
    }
  };

  const sendWarning = async () => {
    if (!selectedUser || !warningMessage) return;
    
    try {
      await axios.post(`${API_BASE_URL}/admin/notify-user`, {
        userName: selectedUser,
        message: warningMessage
      }, getAuthHeaders());
      toast.success(`Warning sent to ${selectedUser}`);
      setSelectedUser(null);
      setWarningMessage('');
    } catch (error) {
      toast.error('Failed to send warning');
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-20">
      <ToastContainer theme="dark" />
      <div className="absolute inset-0 cyber-grid z-0 h-[400px]"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-brand-cyan/10 rounded-xl">
            <Bell className="w-8 h-8 text-brand-cyan" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]">Security Alerts</h1>
            <p className="text-[var(--text-secondary)] mt-1">Monitor and manage malware detections</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-6">Recent Detections</h2>
              
              {loading ? (
                <div className="flex justify-center p-8">
                  <div className="animate-spin w-8 h-8 border-4 border-brand-cyan border-t-transparent rounded-full"></div>
                </div>
              ) : notifications.length === 0 ? (
                <div className="text-center p-8 text-[var(--text-secondary)] flex flex-col items-center">
                  <Shield className="w-12 h-12 text-green-500 mb-4 opacity-50" />
                  <p>No security alerts found. All systems secure.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <motion.div 
                      key={notification._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl border ${notification.isRead ? 'border-[var(--border-color)] bg-[var(--bg-secondary)]' : 'border-red-500/50 bg-red-500/10'}`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="mt-1">
                            <AlertTriangle className={`w-6 h-6 ${notification.isRead ? 'text-gray-400' : 'text-red-500'}`} />
                          </div>
                          <div>
                            <h3 className="font-bold text-[var(--text-primary)] flex items-center gap-2">
                              {notification.fileName}
                              {!notification.isRead && (
                                <span className="text-[10px] uppercase bg-red-500 text-white px-2 py-0.5 rounded-full">New</span>
                              )}
                            </h3>
                            <div className="text-sm text-[var(--text-secondary)] mt-1 space-y-1">
                              <p><span className="font-medium">User:</span> {notification.userName}</p>
                              <p><span className="font-medium">Threat:</span> <span className="text-red-400">{notification.malwareName}</span></p>
                              <p><span className="font-medium">Detected:</span> {new Date(notification.createdAt).toLocaleString()}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          {!notification.isRead && (
                            <button 
                              onClick={() => markAsRead(notification._id)}
                              className="p-2 bg-green-500/10 text-green-500 rounded hover:bg-green-500/20 transition-colors"
                              title="Mark as read"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          <button 
                            onClick={() => setSelectedUser(notification.userName)}
                            className="p-2 bg-brand-cyan/10 text-brand-cyan rounded hover:bg-brand-cyan/20 transition-colors"
                            title="Send Warning"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => deleteNotification(notification._id)}
                            className="p-2 bg-red-500/10 text-red-500 rounded hover:bg-red-500/20 transition-colors"
                            title="Delete alert"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-6">User Actions</h2>
              
              {!selectedUser ? (
                <div className="text-center p-6 border border-dashed border-[var(--border-color)] rounded-xl text-[var(--text-secondary)]">
                  <p>Select a user from the alerts list to send a warning message.</p>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Target User</label>
                    <div className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded text-[var(--text-primary)] font-medium">
                      {selectedUser}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Warning Message</label>
                    <textarea 
                      className="form-input resize-none"
                      rows={5}
                      value={warningMessage}
                      onChange={(e) => setWarningMessage(e.target.value)}
                      placeholder="Warning! Malware has been detected in your uploaded file. Please remove the infected file and upload a clean version."
                    ></textarea>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button onClick={sendWarning} className="flex-1 flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" /> Send Warning
                    </Button>
                    <Button onClick={() => { setSelectedUser(null); setWarningMessage(''); }} variant="outline">
                      Cancel
                    </Button>
                  </div>
                </motion.div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNotifications;
