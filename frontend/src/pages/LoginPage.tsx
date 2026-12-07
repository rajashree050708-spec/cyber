// @ts-nocheck
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import {  } from '@/components/ui/Input';
import {  } from '@/components/ui/Button';
import type { LoginFormData } from '@/types';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const navigate = useNavigate();
  const users = [
  {
    email: "sarah.chen@acmecorp.com",
    password: "Admin@123",
    role: "admin",
  },
  {
    email: "marcus.j@acmecorp.com",
    password: "Analyst@123",
    role: "analyst",
  },
  {
    email: "emily.w@acmecorp.com",
    password: "Analyst@123",
    role: "analyst",
  },
  {
    email: "alex.r@acmecorp.com",
    password: "Manager@123",
    role: "manager",
  },
  {
    email: "james.p@acmecorp.com",
    password: "Viewer@123",
    role: "viewer",
  },
];
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    defaultValues: { rememberMe: false },
  });
  const onSubmit = async (data: LoginFormData) => {
  setLoading(true);
  setApiError(null);

  await new Promise((resolve) => setTimeout(resolve, 1000));

  const user = users.find(
    (u) =>
      u.email === data.email &&
      u.password === data.password
  );

  if (!user) {
    setApiError("Invalid Email or Password");
    setLoading(false);
    return;
  }

  localStorage.setItem("cybershield_token", "demo-token");
  localStorage.setItem("user", JSON.stringify(user));

  if (data.rememberMe) {
    localStorage.setItem("cybershield_remember", "true");
  }

  navigate("/dashboard");
  setLoading(false);
};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <div className="glass rounded-2xl p-8 glow-primary">
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4"
          >
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
          <p className="text-sm text-slate-400 mt-2">Sign in to your CyberShield account</p>
        </div>

        {apiError && (
          <div className="p-3 mb-4 rounded-xl bg-danger/10 border border-danger/20 text-sm text-danger text-center">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Email Address"
            type="email"
            placeholder="you@company.com"
            icon={<Mail className="w-4 h-4" />}
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' },
            })}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              icon={<Lock className="w-4 h-4" />}
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum 6 characters' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 bottom-3 text-slate-400 hover:text-white transition-colors"
            >
              <motion.div animate={{ rotate: showPassword ? 180 : 0 }}>
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </motion.div>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="rounded border-white/20 bg-white/5 text-primary focus:ring-primary/25"
                {...register('rememberMe')}
              />
              <span className="text-sm text-slate-400">Remember me</span>
            </label>
            <a href="#" className="text-sm text-primary hover:text-primary/80 transition-colors">
              Forgot password?
            </a>
          </div>

          <Button type="submit" loading={loading} className="w-full">
            Sign In
          </Button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-primary hover:underline">Create account</Link>
        </p>
      </div>
    </motion.div>
  );
}
