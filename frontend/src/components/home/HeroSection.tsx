// @ts-nocheck
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield, Lock, Server, Cloud, ArrowRight, Play,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useMouseParallax } from '@/hooks/useMouseParallax';

function BinaryRain() {
  const chars = '0101101010010110101010100110101010101001011010101010011010101010100';
  return (
    <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: ['-100%', '100%'] }}
          transition={{ duration: 15 + i * 2, repeat: Infinity, ease: 'linear', delay: i * 1.5 }}
          className="absolute text-primary text-xs font-mono whitespace-nowrap"
          style={{ left: `${10 + i * 12}%`, top: '-20%' }}
        >
          {chars.slice(i * 10, i * 10 + 40)}
        </motion.div>
      ))}
    </div>
  );
}

function FloatingIcon({ children, delay = 0, x = 0, y = 0 }: { children: React.ReactNode; delay?: number; x?: number; y?: number }) {
  return (
    <motion.div
      animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ x, y }}
      className="absolute"
    >
      {children}
    </motion.div>
  );
}

export default function HeroSection() {
  const parallax = useMouseParallax(30);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <BinaryRain />

      <motion.div
        style={{ x: parallax.x * 0.5, y: parallax.y * 0.5 }}
        className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full border border-primary/10"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{ x: parallax.x * -0.3, y: parallax.y * -0.3 }}
        className="absolute top-1/3 right-1/3 w-96 h-96 rounded-full border border-accent/10 border-dashed"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-primary mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Enterprise-Grade Security Platform
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-white">Defend Your</span>
              <br />
              <span className="text-gradient">Digital Frontier</span>
            </h1>

            <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
              CyberShield delivers real-time incident response, vulnerability tracking,
              and threat intelligence — empowering security teams to detect, respond,
              and recover faster than ever.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/login">
                <Button size="lg">
                  Log In Scan <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-8 mt-10 pt-8 border-t border-white/5">
              {[
                { value: '99.8%', label: 'Uptime SLA' },
                { value: '<12min', label: 'Avg Response' },
                { value: '350+', label: 'Enterprises' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-gradient">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative h-[500px] hidden lg:block"
            style={{ x: parallax.x, y: parallax.y }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-64 h-64 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl"
              />
            </div>

            <FloatingIcon delay={0}>
              <div className="top-16 left-1/2 -translate-x-1/2 glass rounded-2xl p-6 glow-primary">
                <Shield className="w-20 h-20 text-primary" />
              </div>
            </FloatingIcon>

            <FloatingIcon delay={1} x={-80} y={60}>
              <div className="glass rounded-xl p-4">
                <Lock className="w-10 h-10 text-secondary" />
              </div>
            </FloatingIcon>

            <FloatingIcon delay={2} x={100} y={40}>
              <div className="glass rounded-xl p-4">
                <Server className="w-10 h-10 text-accent" />
              </div>
            </FloatingIcon>

            <FloatingIcon delay={1.5} x={-40} y={-80}>
              <div className="glass rounded-xl p-4">
                <Cloud className="w-10 h-10 text-primary" />
              </div>
            </FloatingIcon>

            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.line
                  key={i}
                  x1={200} y1={200}
                  x2={200 + Math.cos(i * 1.05) * 150}
                  y2={200 + Math.sin(i * 1.05) * 150}
                  stroke="rgba(6,182,212,0.15)"
                  strokeWidth="1"
                  animate={{ opacity: [0.1, 0.4, 0.1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}
            </svg>

            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
                className="absolute w-1 h-1 rounded-full bg-primary"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
