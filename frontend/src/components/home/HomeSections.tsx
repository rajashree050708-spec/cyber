// @ts-nocheck
import { motion } from 'framer-motion';
import {
  Shield, Brain, Bug, CheckCircle, FileText, TrendingUp,
  BarChart3, Bell, Users, Radar, Search, Lock, Wrench, RefreshCw, CheckCircle2,
} from 'lucide-react';
import CountUp from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { FadeIn } from '@/components/ui/PageTransition';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import {
  FEATURES, WORKFLOW_STEPS, STATS, TRUSTED_COMPANIES,
  CAROUSEL_SLIDES, FAQ_ITEMS,
} from '@/utils/constants';
import { mockTestimonials } from '@/services/mockData';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ChevronDown, Star, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Shield, Brain, Bug, CheckCircle, FileText, TrendingUp, BarChart3, Bell, Users,
  Radar, Search, Lock, Wrench, RefreshCw, CheckCircle2,
};

export function TrustedCompanies() {
  const doubled = [...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES];
  return (
    <section className="py-16 border-y border-white/5 overflow-hidden">
      <FadeIn className="text-center mb-10">
        <p className="text-sm text-slate-500 uppercase tracking-widest">Trusted by Industry Leaders</p>
      </FadeIn>
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((company, i) => (
            <div key={i} className="mx-8 flex items-center gap-3 text-slate-500 hover:text-primary transition-colors">
              <Shield className="w-5 h-5" />
              <span className="text-lg font-semibold">{company}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Powerful Features</span> for Modern Security Teams
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Everything you need to detect, respond, and recover from cyber threats — in one unified platform.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <FadeIn key={feature.title} delay={i * 0.1}>
                <Card hover glow className="h-full group">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-primary/20 transition-shadow"
                  >
                    <Icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Incident Response <span className="text-gradient">Workflow</span>
          </h2>
          <p className="text-slate-400">From detection to closure — automated at every step.</p>
        </FadeIn>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-success -translate-x-1/2 hidden sm:block" />
          {WORKFLOW_STEPS.map((step, i) => {
            const Icon = iconMap[step.icon];
            return (
              <FadeIn key={step.title} delay={i * 0.15}>
                <div className={`flex items-center gap-6 mb-8 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'}`}>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{step.description}</p>
                  </div>
                  <motion.div
                    whileInView={{ scale: [0.8, 1.1, 1] }}
                    viewport={{ once: true }}
                    className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 glow-primary"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div className="flex-1 hidden sm:block" />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <Card className="text-center py-8">
                <p className="text-4xl font-bold text-gradient mb-2">
                  <CountUp
                    end={stat.value}
                    decimals={stat.decimals || 0}
                    duration={2.5}
                    suffix={stat.suffix}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DashboardPreview() {
  const bars = [65, 45, 80, 55, 70, 90, 60];
  return (
    <section id="dashboard-preview" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Command Center <span className="text-gradient">Dashboard</span>
          </h2>
          <p className="text-slate-400">Real-time visibility into your security posture.</p>
        </FadeIn>

        <FadeIn>
          <div className="relative mx-auto max-w-4xl">
            <div className="glass rounded-t-2xl p-3 border-b-0">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-danger/60" />
                <div className="w-3 h-3 rounded-full bg-warning/60" />
                <div className="w-3 h-3 rounded-full bg-success/60" />
                <span className="ml-4 text-xs text-slate-500">CyberShield Dashboard</span>
              </div>
            </div>
            <div className="glass rounded-b-2xl p-6 border-t-0">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Open Incidents', value: '12', color: 'text-danger' },
                  { label: 'Critical CVEs', value: '3', color: 'text-warning' },
                  { label: 'Resolved Today', value: '8', color: 'text-success' },
                  { label: 'Risk Score', value: '48', color: 'text-primary' },
                ].map((card) => (
                  <motion.div
                    key={card.label}
                    whileHover={{ y: -2 }}
                    className="glass-light rounded-xl p-4"
                  >
                    <p className="text-xs text-slate-500">{card.label}</p>
                    <p className={`text-2xl font-bold ${card.color} mt-1`}>{card.value}</p>
                  </motion.div>
                ))}
              </div>
              <div className="grid lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 glass-light rounded-xl p-4">
                  <p className="text-xs text-slate-500 mb-3">Incident Trend</p>
                  <div className="flex items-end gap-2 h-32">
                    {bars.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="flex-1 bg-gradient-to-t from-primary/40 to-primary rounded-t"
                      />
                    ))}
                  </div>
                </div>
                <div className="glass-light rounded-xl p-4">
                  <p className="text-xs text-slate-500 mb-3">Recent Alerts</p>
                  {['Ransomware detected', 'Failed login burst', 'CVE patch available'].map((alert, i) => (
                    <div key={i} className="flex items-center gap-2 py-2 border-b border-white/5 last:border-0">
                      <div className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                      <span className="text-xs text-slate-300">{alert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function CarouselSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Explore <span className="text-gradient">Capabilities</span>
          </h2>
        </FadeIn>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="pb-12"
        >
          {CAROUSEL_SLIDES.map((slide) => {
            const Icon = iconMap[slide.icon] || Shield;
            return (
              <SwiperSlide key={slide.title}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className={`rounded-2xl p-8 bg-gradient-to-br ${slide.gradient} relative overflow-hidden h-64 flex flex-col justify-between`}
                >
                  <div className="absolute inset-0 bg-black/20" />
                  <Icon className="w-10 h-10 text-white/80 relative z-10" />
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-white">{slide.title}</h3>
                    <p className="text-sm text-white/70 mt-2">{slide.subtitle}</p>
                    <Link to="/dashboard">
                      <Button variant="outline" size="sm" className="mt-4 border-white/30 text-white hover:bg-white/10">
                        Explore <ArrowRight className="w-3 h-3" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trusted by <span className="text-gradient">Security Leaders</span>
          </h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-6">
          {mockTestimonials.map((t, i) => (
            <FadeIn key={t.id} delay={i * 0.1}>
              <Card hover className="h-full">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-warning fill-warning" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </FadeIn>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="glass rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-medium text-white pr-4">{item.question}</span>
                  <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }}>
                    <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{item.answer}</p>
                </motion.div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative pt-24 pb-8">
      <div className="absolute top-0 left-0 right-0 h-24 overflow-hidden">
        <svg viewBox="0 0 1440 100" className="w-full" preserveAspectRatio="none">
          <motion.path
            animate={{ d: [
              'M0,50 Q360,80 720,50 T1440,50 L1440,100 L0,100 Z',
              'M0,50 Q360,20 720,50 T1440,50 L1440,100 L0,100 Z',
              'M0,50 Q360,80 720,50 T1440,50 L1440,100 L0,100 Z',
            ] }}
            transition={{ duration: 8, repeat: Infinity }}
            fill="rgba(15,23,42,0.8)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg text-gradient">CyberShield</span>
            </div>
            <p className="text-sm text-slate-400">Enterprise cybersecurity platform for incident response and vulnerability management.</p>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
            { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Compliance'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">&copy; 2024 CyberShield. All rights reserved.</p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
              <a key={social} href="#" className="text-sm text-slate-400 hover:text-primary transition-colors">{social}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
