// @ts-nocheck
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Building2, Shield, CheckCircle, Mail, Lock, Phone } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import type { RegisterFormData } from '@/types';
import { authApi } from '@/services/api';

const STEPS = [
  { title: 'Personal', icon: User, fields: ['firstName', 'lastName', 'email', 'phone'] as const },
  { title: 'Organization', icon: Building2, fields: ['organization', 'industry', 'teamSize'] as const },
  { title: 'Security', icon: Shield, fields: ['password', 'confirmPassword', 'mfaEnabled'] as const },
  { title: 'Finish', icon: CheckCircle, fields: ['acceptTerms'] as const },
];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm<RegisterFormData>({
    defaultValues: { mfaEnabled: true, acceptTerms: false },
  });

  const password = watch('password');

  const nextStep = async () => {
    const fields = STEPS[step].fields;
    const valid = await trigger(fields as unknown as (keyof RegisterFormData)[]);
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    setApiError(null);
    try {
      const response = await authApi.register({
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
        organization: data.organization,
        industry: data.industry,
        teamSize: data.teamSize,
        phone: data.phone,
        mfaEnabled: data.mfaEnabled
      });
      localStorage.setItem('cybershield_token', response.data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg"
    >
      <div className="glass rounded-2xl p-8 glow-primary">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
          <p className="text-sm text-slate-400 mt-2">Step {step + 1} of {STEPS.length}: {STEPS[step].title}</p>
        </div>

        <div className="mb-8">
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            />
          </div>
          <div className="flex justify-between mt-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className={`flex flex-col items-center gap-1 ${i <= step ? 'text-primary' : 'text-slate-600'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i <= step ? 'bg-primary/20' : 'bg-white/5'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs hidden sm:block">{s.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {apiError && (
            <div className="p-3 mb-4 rounded-xl bg-danger/10 border border-danger/20 text-sm text-danger text-center">
              {apiError}
            </div>
          )}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4 min-h-[280px]"
            >
              {step === 0 && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="First Name" placeholder="Enter your full name" error={errors.firstName?.message}
                      {...register('firstName', { required: 'Required' })} />
                    <Input label="Last Name" placeholder="Enter your full name" error={errors.lastName?.message}
                      {...register('lastName', { required: 'Required' })} />
                  </div>
                  <Input label="Email" type="email" placeholder="Enter your email ID" icon={<Mail className="w-4 h-4" />}
                    error={errors.email?.message}
                    {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })} />
                  <Input label="Phone" placeholder="Enter your phone number" icon={<Phone className="w-4 h-4" />}
                    {...register('phone')} />
                </>
              )}

              {step === 1 && (
                <>
                  <Input label="Organization" placeholder="Enter your company name" error={errors.organization?.message}
                    {...register('organization', { required: 'Required' })} />
                  <Input label="Industry" placeholder="Technology, Finance, Healthcare..." error={errors.industry?.message}
                    {...register('industry', { required: 'Required' })} />
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Team Size</label>
                    <select
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary/50"
                      {...register('teamSize', { required: 'Required' })}
                    >
                      <option value="">Select team size</option>
                      <option value="1-10">1-10</option>
                      <option value="11-50">11-50</option>
                      <option value="51-200">51-200</option>
                      <option value="201-1000">201-1000</option>
                      <option value="1000+">1000+</option>
                    </select>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <Input label="Password" type="password" placeholder="Enter your password" icon={<Lock className="w-4 h-4" />}
                    error={errors.password?.message}
                    {...register('password', { required: 'Required', minLength: { value: 8, message: 'Min 8 characters' } })} />
                  <Input label="Confirm Password" type="password" placeholder="Re-enter your password" icon={<Lock className="w-4 h-4" />}
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword', {
                      required: 'Required',
                      validate: (v) => v === password || 'Passwords do not match',
                    })} />
                  <label className="flex items-center gap-3 p-4 rounded-xl glass-light cursor-pointer">
                    <input type="checkbox" className="rounded text-primary" {...register('mfaEnabled')} />
                    <div>
                      <p className="text-sm font-medium text-white">Enable Multi-Factor Authentication</p>
                      <p className="text-xs text-slate-400">Recommended for enhanced security</p>
                    </div>
                  </label>
                </>
              )}

              {step === 3 && (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                    className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-success" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">Almost Done!</h3>
                  <p className="text-sm text-slate-400 mb-6">Review and accept our terms to complete registration.</p>
                  <label className="flex items-start gap-3 text-left">
                    <input type="checkbox" className="rounded text-primary mt-1"
                      {...register('acceptTerms', { required: 'You must accept the terms' })} />
                    <span className="text-sm text-slate-400">
                      I agree to the Terms of Service and Privacy Policy
                    </span>
                  </label>
                  {errors.acceptTerms && <p className="text-sm text-danger mt-2">{errors.acceptTerms.message}</p>}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)} className="flex-1">
                Back
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={nextStep} className="flex-1">Continue</Button>
            ) : (
              <Button type="submit" loading={loading} className="flex-1">Create Account</Button>
            )}
          </div>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </motion.div>
  );
}
