import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Shield, Lock, Activity, Server, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isLoggedIn } = useAuth();
  const [typingText, setTypingText] = useState('');
  const fullText = "Enterprise-Grade Cybersecurity for the Modern World.";
  
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setTypingText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);
    return () => clearInterval(typingInterval);
  }, []);

  const features = [
    { icon: <Shield className="w-8 h-8 text-brand-cyan" />, title: 'Advanced Threat Protection', desc: 'Real-time defense against zero-day exploits and malware.' },
    { icon: <Lock className="w-8 h-8 text-brand-purple" />, title: 'Zero Trust Architecture', desc: 'Identity-based access control for all internal and external assets.' },
    { icon: <Activity className="w-8 h-8 text-brand-cyan" />, title: '24/7 SOC Monitoring', desc: 'Continuous surveillance and incident response by elite analysts.' },
    { icon: <Server className="w-8 h-8 text-brand-purple" />, title: 'Cloud Security', desc: 'Comprehensive protection for AWS, Azure, and GCP environments.' },
  ];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid z-0"></div>

      {/* Hero Section with Background Video */}
      <section className="relative w-full min-h-screen flex items-center justify-center pt-20 pb-32">
        {/* Background Video */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://cdn.pixabay.com/video/2021/08/17/85376-590480931_large.mp4" type="video/mp4" />
          </video>
          {/* Dark Overlay (60%) */}
          <div className="absolute inset-0 bg-black/60 z-10"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
              <span className="block text-white">Secure Your</span>
              <span className="block text-gradient">Digital Future.</span>
            </h1>
            <div className="h-20 mb-8">
              <p className="text-xl md:text-2xl text-gray-200 font-mono max-w-2xl mx-auto">
                {typingText}<span className="animate-pulse">_</span>
              </p>
            </div>
            <div className="flex justify-center mt-8">
              <Link to={isLoggedIn ? "/scanner" : "/login"}>
                <Button size="lg" className="text-base px-8 py-4">
                  Log In Scan <ArrowRight className="w-5 h-5 ml-2 inline" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 bg-gray-50 dark:bg-slate-900/50 border-y border-border-color">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Projects Completed', value: 1250, suffix: '+' },
              { label: 'Threats Prevented', value: 5, suffix: 'M+' },
              { label: 'Expert Consultants', value: 85, suffix: '' },
              { label: 'Customer Satisfaction', value: 99, suffix: '%' },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-4"
              >
                <h3 className="text-4xl font-bold text-text-primary dark:text-white mb-2">
                  <CountUp end={stat.value} duration={2.5} />{stat.suffix}
                </h3>
                <p className="text-text-secondary dark:text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-white mb-4">Why Choose CyberShield</h2>
          <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
            We provide military-grade security solutions tailored for modern enterprises, ensuring your data remains uncompromised.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <Card key={idx} className="flex flex-col items-start border-t-4 border-t-brand-cyan">
              <div className="bg-brand-cyan/10 p-3 rounded-lg mb-4">
                {feat.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-text-primary dark:text-white">{feat.title}</h3>
              <p className="text-text-secondary dark:text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                {feat.desc}
              </p>
              <Link to="/services" className="text-brand-cyan text-sm font-medium hover:underline flex items-center gap-1 mt-auto">
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="relative z-10 py-24 bg-gray-50 dark:bg-slate-900/50 border-t border-border-color">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary dark:text-white mb-4">Request a Consultation</h2>
            <p className="text-text-secondary dark:text-gray-400">Get in touch with our security experts to discuss your requirements.</p>
          </div>
          
          <Card className="p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" placeholder="John Doe" />
                <Input label="Email Address" type="email" placeholder="john@company.com" />
                <Input label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" />
                <Input label="Company Name" placeholder="Acme Corp" />
              </div>
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Service Required</label>
                <select className="w-full bg-white/5 border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all">
                  <option value="">Select a service</option>
                  <option value="pt">Penetration Testing</option>
                  <option value="soc">SOC Monitoring</option>
                  <option value="cloud">Cloud Security</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-text-secondary dark:text-gray-300">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/5 border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-cyan transition-all resize-none"
                  placeholder="Tell us about your security needs..."
                ></textarea>
              </div>

              <Button type="button" className="w-full" size="lg">Submit Enquiry</Button>
            </form>
          </Card>
        </div>
      </section>

    </div>
  );
};

export default Home;
