
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Target, Users, Shield, Zap } from 'lucide-react';

const About = () => {
  const values = [
    { icon: <Shield className="w-8 h-8 text-brand-cyan" />, title: 'Integrity', desc: 'Uncompromising ethical standards in handling sensitive data.' },
    { icon: <Zap className="w-8 h-8 text-brand-purple" />, title: 'Agility', desc: 'Rapid response to emerging threats in a dynamic landscape.' },
    { icon: <Target className="w-8 h-8 text-brand-cyan" />, title: 'Precision', desc: 'Exact identification and neutralization of vulnerabilities.' },
  ];



  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="absolute inset-0 cyber-grid z-0 h-[400px]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6"
          >
            About <span className="text-gradient">CyberShield</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary dark:text-gray-400 max-w-3xl mx-auto text-lg"
          >
            We are veterans of digital warfare, dedicated to securing the technological backbone of global enterprises.
          </motion.p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <Card className="border-l-4 border-l-brand-cyan">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 dark:text-white">
              <Target className="text-brand-cyan" /> Our Mission
            </h3>
            <p className="text-text-secondary dark:text-gray-400">
              To provide impenetrable security solutions that empower businesses to operate without fear of digital compromise. We strive to stay one step ahead of adversaries through relentless innovation and elite expertise.
            </p>
          </Card>
          <Card className="border-l-4 border-l-brand-purple">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 dark:text-white">
              <Users className="text-brand-purple" /> Our Vision
            </h3>
            <p className="text-text-secondary dark:text-gray-400">
              A future where digital infrastructure is universally resilient against all forms of cyber attacks, fostering a safe ecosystem for global commerce and human connection.
            </p>
          </Card>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div key={i} whileHover={{ y: -5 }}>
                <Card className="text-center h-full">
                  <div className="flex justify-center mb-4">{v.icon}</div>
                  <h4 className="text-xl font-bold mb-2 dark:text-white">{v.title}</h4>
                  <p className="text-text-secondary dark:text-gray-400 text-sm">{v.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
};

export default About;
