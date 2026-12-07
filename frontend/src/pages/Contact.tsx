import { useState } from 'react';

import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { MapPin, MessageSquare, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/messages/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email,
          phone,
          reason,
          subject,
          message,
        }),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      toast.success('Message sent to admin');
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (<>
    <div className="min-h-screen bg-[#080D18]">
      <div className="absolute inset-0 cyber-grid z-0 h-[400px]"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6"
          >
            Contact <span className="text-gradient">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary dark:text-gray-400 max-w-3xl mx-auto text-lg"
          >
            Our security experts are on standby. Reach out for a consultation, emergency response, or general inquiries.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-[#111C2E] text-white">
              <h3 className="text-lg font-bold mb-4 dark:text-white">Follow Our Intel</h3>
              <div className="flex space-x-4">
                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-brand-cyan hover:text-white transition-colors dark:text-gray-300">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-brand-purple hover:text-white transition-colors dark:text-gray-300">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-brand-cyan hover:text-white transition-colors dark:text-gray-300">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-brand-purple hover:text-white transition-colors dark:text-gray-300">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 h-full shadow-2xl relative overflow-hidden bg-[#111C2E] text-white">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 text-brand-cyan/10">
                <MessageSquare className="w-48 h-48" />
              </div>
              <h3 className="text-2xl font-bold mb-6 relative z-10 dark:text-white">Send us a Message</h3>
              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Full Name" placeholder="Your Name" value={fullName} onChange={e => setFullName(e.target.value)} />
                  <Input label="Email Address" type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
                  <Input label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" value={phone} onChange={e => setPhone(e.target.value)} />
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Reason for Contact</label>
                    <select className="w-full bg-[#172235] border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all" value={reason} onChange={e => setReason(e.target.value)}>
                      <option value="">Select a reason</option>
                      <option value="consultation">Consultation</option>
                      <option value="pentesting">Pen Testing</option>
                      <option value="incident">Incident Response</option>
                      <option value="support">Support</option>
                      <option value="partnership">Partnership</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>
                </div>
                <Input label="Subject" placeholder="What is this regarding?" value={subject} onChange={e => setSubject(e.target.value)} />
                <div className="space-y-1">
                  <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Message</label>
                  <textarea
                    rows={5}
                    className="w-full bg-[#172235] border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all resize-none"
                    placeholder="Provide details about your inquiry..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full md:w-auto px-12" disabled={isSubmitting}>
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 rounded-xl overflow-hidden h-96 glass-panel relative flex items-center justify-center">
          <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 opacity-50"></div>
          <div className="z-10 text-center">
            <MapPin className="w-16 h-16 text-brand-cyan mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium text-text-secondary dark:text-gray-400">Interactive Map Integration Pending</p>
          </div>
        </div>
      </div>
    </div>
    <ToastContainer />
  </>);
};

export default Contact;
