import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Shield } from 'lucide-react';
import { User } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password) {
      return setError('Please fill in all required fields.');
    }

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match.');
    }

    // Mock Backend: check duplicate email in an array of users in localStorage
    const existingUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    if (existingUsers.find((u: any) => u.email === formData.email)) {
      return setError('Email is already registered.');
    }

    const newUser: User & { password?: string } = {
      id: Math.random().toString(36).substring(2, 9),
      name: formData.name,
      email: formData.email,
      company: formData.company,
      phone: formData.phone,
      role: 'user',
      password: formData.password // Storing password only for mock purposes!
    };

    existingUsers.push(newUser);
    localStorage.setItem('mockUsers', JSON.stringify(existingUsers));

    setSuccess(true);
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center relative overflow-hidden py-20 px-4">
      <div className="absolute inset-0 cyber-grid z-0"></div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-purple/10 blur-[100px] rounded-full z-0"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
            <Shield className="w-10 h-10 text-brand-purple group-hover:cyber-glow rounded-full transition-shadow duration-300" />
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-purple">
              CyberShield
            </span>
          </Link>
          <h2 className="text-2xl font-bold text-text-primary dark:text-white">Request Platform Access</h2>
          <p className="text-text-secondary dark:text-gray-400 text-sm mt-2">Join elite organizations securing their digital assets.</p>
        </div>

        <Card className="p-8">
          {error && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 text-red-500 rounded text-sm text-center">{error}</div>}
          {success && <div className="mb-4 p-3 bg-green-500/20 border border-green-500 text-green-500 rounded text-sm text-center">Registration successful! Redirecting to login...</div>}
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <Input name="name" value={formData.name} onChange={handleChange} label="Full Name *" placeholder="Jane Doe" />
              <Input name="company" value={formData.company} onChange={handleChange} label="Company Name" placeholder="Acme Corp" />
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Input name="email" type="email" value={formData.email} onChange={handleChange} label="Email Address *" placeholder="jane@company.com" />
              <Input name="phone" type="tel" value={formData.phone} onChange={handleChange} label="Phone Number" placeholder="+1 (555) 000-0000" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Input name="password" type="password" value={formData.password} onChange={handleChange} label="Password *" placeholder="••••••••" />
              <Input name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} label="Confirm Password *" placeholder="••••••••" />
            </div>

            <div className="flex items-start mt-4">
              <div className="flex items-center h-5">
                <input required type="checkbox" id="terms" className="rounded border-gray-400 text-brand-cyan focus:ring-brand-cyan bg-transparent" />
              </div>
              <label htmlFor="terms" className="ml-2 text-sm text-text-secondary dark:text-gray-400 leading-tight">
                I agree to the <Link to="#" className="text-brand-cyan hover:underline">Terms of Service</Link>, <Link to="#" className="text-brand-cyan hover:underline">Privacy Policy</Link>, and consent to security background checks.
              </label>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={success}>
              Submit Access Request
            </Button>
          </form>
        </Card>

        <p className="mt-8 text-center text-sm text-text-secondary dark:text-gray-400">
          Already have an account? <Link to="/login" className="text-brand-purple hover:underline font-medium">Log in here</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
