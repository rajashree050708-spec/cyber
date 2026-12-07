import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, Send } from 'lucide-react';

const SuccessPopup = ({ onClose }: { onClose: () => void }) => (
  <AnimatePresence>
    <motion.div
      key="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        key="popup"
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.7, opacity: 0, y: 40 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative max-w-md w-full mx-4 rounded-2xl p-8 text-center shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          border: '1px solid rgba(0, 255, 200, 0.3)',
          boxShadow: '0 0 60px rgba(0,255,200,0.15)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Glow effect */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-[60px] pointer-events-none"
          style={{ background: 'rgba(0,255,200,0.2)' }} />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Animated checkmark */}
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 250 }}
          className="flex items-center justify-center mb-6"
        >
          <div className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(0,255,200,0.1)', border: '2px solid rgba(0,255,200,0.4)' }}>
            <CheckCircle className="w-10 h-10" style={{ color: '#00ffc8' }} />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-2xl font-bold mb-2"
          style={{ color: '#00ffc8' }}
        >
          Message Sent!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-gray-300 mb-2 text-base"
        >
          ✅ Your message has been sent to the admin.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-gray-400 text-sm mb-8"
        >
          Our security team will get back to you shortly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={onClose}
            className="px-8 py-3 rounded-xl font-semibold text-black transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(90deg, #00ffc8, #7c3aed)' }}
          >
            Close
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

export const ConsultationForm = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message before submitting.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await axios.post('http://localhost:8000/api/messages/consultation', form);
      setShowSuccess(true);
      setForm({ name: '', email: '', phone: '', company: '', service: '', message: '' });
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showSuccess && <SuccessPopup onClose={() => setShowSuccess(false)} />}

      <Card className="p-8">
        <form className="space-y-6" onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
          {error && (
            <div className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Full Name"     name="name"    value={form.name}    onChange={handleChange} placeholder="John Doe" />
            <Input label="Email Address" name="email"   type="email" value={form.email}   onChange={handleChange} placeholder="john@company.com" />
            <Input label="Phone Number"  name="phone"   type="tel"   value={form.phone}   onChange={handleChange} placeholder="+1 (555) 000-0000" />
            <Input label="Company Name"  name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-[var(--text-secondary)]">Service Required</label>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="form-input"
            >
              <option value="">Select a service</option>
              <option value="pt">Penetration Testing</option>
              <option value="soc">SOC Monitoring</option>
              <option value="cloud">Cloud Security</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-[var(--text-secondary)]">Message</label>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="form-input resize-none"
              placeholder="Tell us about your security needs..."
            />
          </div>

          <Button type="submit" className="w-full flex items-center justify-center gap-2" size="lg" disabled={loading}>
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Enquiry
              </>
            )}
          </Button>
        </form>
      </Card>
    </>
  );
};
