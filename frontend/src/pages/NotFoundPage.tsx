// @ts-nocheck
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Home, ArrowLeft } from 'lucide-react';
import {  } from '@/components/ui/Button';
import CyberBackground from '@/components/ui/CyberBackground';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative p-4">
      <CyberBackground />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center relative z-10"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0], y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mb-8"
        >
          <Shield className="w-24 h-24 text-primary/30 mx-auto" />
        </motion.div>

        <motion.h1
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-8xl font-bold text-gradient mb-4"
        >
          404
        </motion.h1>

        <h2 className="text-2xl font-bold text-white mb-3">Access Denied</h2>
        <p className="text-slate-400 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for has been moved, deleted, or never existed.
          This incident has been logged.
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/">
            <Button><Home className="w-4 h-4" /> Go Home</Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="outline"><ArrowLeft className="w-4 h-4" /> Dashboard</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
