import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Shield, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const existingUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    const user = existingUsers.find((u: any) => u.email === email && u.password === password);

    if (user) {
      // Create mock token and login
      const mockToken = `jwt-mock-token-${Date.now()}`;
      
      // Remove password before putting in context
      const { password: _, ...userData } = user;
      
      login(userData, mockToken);
      navigate('/dashboard');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center relative overflow-hidden py-20 px-4">
      <div className="absolute inset-0 cyber-grid z-0"></div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-cyan/20 blur-[100px] rounded-full z-0"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
            <Shield className="w-10 h-10 text-brand-cyan group-hover:cyber-glow rounded-full transition-shadow duration-300" />
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-purple">
              CyberShield
            </span>
          </Link>
          <h2 className="text-2xl font-bold text-text-primary dark:text-white">Welcome Back</h2>
          <p className="text-text-secondary dark:text-gray-400 text-sm mt-2">Enter your credentials to access the secure portal.</p>
        </div>

        <Card className="p-8">
          {error && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 text-red-500 rounded text-sm text-center">{error}</div>}

          <form className="space-y-6" onSubmit={handleLogin}>
            <Input 
              label="Email Address" 
              type="email" 
              placeholder="agent@cybershield.inc" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Password</label>
                <Link to="#" className="text-xs text-brand-cyan hover:underline">Forgot password?</Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/5 border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all placeholder:text-gray-500"
                placeholder="••••••••"
              />
            </div>

            <Button type="submit" className="w-full flex items-center justify-center gap-2 mt-6">
              <LogIn className="w-4 h-4" /> Secure Login
            </Button>
          </form>
        </Card>

        <p className="mt-8 text-center text-sm text-text-secondary dark:text-gray-400">
          Don't have an account? <Link to="/signup" className="text-brand-cyan hover:underline font-medium">Create one now</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
