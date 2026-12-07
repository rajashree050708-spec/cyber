import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, FileSearch, Lock, CheckCircle, ArrowRight, PlayCircle, Loader2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const Services = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const steps = [
    {
      id: 1,
      title: 'Initiation & Scoping',
      desc: 'Define the boundaries of the security assessment, identify critical assets, and establish the rules of engagement.',
      icon: <FileSearch className="w-6 h-6" />,
      status: activeStep > 1 ? 'completed' : activeStep === 1 ? 'active' : 'pending'
    },
    {
      id: 2,
      title: 'Vulnerability Scanning',
      desc: 'Automated discovery of known vulnerabilities across network infrastructure and web applications.',
      icon: <Loader2 className={`w-6 h-6 ${activeStep === 2 && isProcessing ? 'animate-spin' : ''}`} />,
      status: activeStep > 2 ? 'completed' : activeStep === 2 ? 'active' : 'pending'
    },
    {
      id: 3,
      title: 'Manual Exploitation',
      desc: 'Ethical hackers manually attempt to exploit identified vulnerabilities to verify risk and impact.',
      icon: <Lock className="w-6 h-6" />,
      status: activeStep > 3 ? 'completed' : activeStep === 3 ? 'active' : 'pending'
    },
    {
      id: 4,
      title: 'Reporting & Remediation',
      desc: 'Detailed reporting of findings with actionable remediation steps to secure the infrastructure.',
      icon: <Shield className="w-6 h-6" />,
      status: activeStep > 4 ? 'completed' : activeStep === 4 ? 'active' : 'pending'
    }
  ];

  const handleNextStep = () => {
    if (activeStep < 4) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setActiveStep(prev => prev + 1);
      }, 1500);
    }
  };

  const handleReset = () => {
    setActiveStep(1);
  };

  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-20">
      <div className="absolute inset-0 cyber-grid z-0 h-[400px]"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-sm font-medium mb-6"
          >
            <Shield className="w-4 h-4" /> Core Service Offering
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6"
          >
            Comprehensive <span className="text-gradient">Security Assessment</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Experience our end-to-end security evaluation process. We simulate real-world cyber attacks to identify and remediate vulnerabilities before they can be exploited.
          </motion.p>
        </div>

        <Card className="p-8 md:p-12 relative overflow-hidden">
          {/* Animated Background Gradient */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 pb-8 border-b border-border-color">
             <div>
                <h2 className="text-2xl font-bold dark:text-white flex items-center gap-3">
                  Live Workflow Demonstration
                  {isProcessing && <span className="text-xs bg-brand-purple/20 text-brand-purple px-2 py-1 rounded animate-pulse">PROCESSING</span>}
                </h2>
                <p className="text-text-secondary mt-2">Follow the progression of a standard security audit.</p>
             </div>
             <div className="mt-4 md:mt-0">
               {activeStep < 4 ? (
                 <Button onClick={handleNextStep} disabled={isProcessing} className="flex items-center gap-2">
                   {isProcessing ? 'Processing...' : 'Advance Workflow'} <ArrowRight className="w-4 h-4" />
                 </Button>
               ) : (
                 <Button onClick={handleReset} variant="outline" className="flex items-center gap-2">
                   <PlayCircle className="w-4 h-4" /> Restart Workflow
                 </Button>
               )}
             </div>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border-color hidden md:block z-0"></div>

            <div className="space-y-8 md:space-y-12 relative z-10">
              {steps.map((step) => (
                <div key={step.id} className={`flex flex-col md:flex-row gap-6 md:gap-10 transition-opacity duration-500 ${activeStep >= step.id ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                  {/* Status Icon */}
                  <div className="flex-shrink-0 flex items-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center border-4 relative bg-bg-primary
                      ${step.status === 'completed' ? 'border-green-500 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 
                        step.status === 'active' ? 'border-brand-cyan text-brand-cyan shadow-[0_0_20px_rgba(6,182,212,0.6)]' : 
                        'border-gray-300 dark:border-gray-700 text-gray-400'}`}
                    >
                      {step.status === 'completed' ? <CheckCircle className="w-7 h-7" /> : step.icon}
                    </div>
                  </div>
                  
                  {/* Content Box */}
                  <div className={`flex-grow p-6 rounded-xl border transition-all duration-300 bg-white/5 backdrop-blur-sm
                    ${step.status === 'active' ? 'border-brand-cyan/50 shadow-lg' : 'border-border-color'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold dark:text-white">Phase {step.id}: {step.title}</h3>
                      <span className={`text-xs font-bold uppercase px-2 py-1 rounded tracking-wider
                        ${step.status === 'completed' ? 'bg-green-500/10 text-green-500' : 
                          step.status === 'active' ? 'bg-brand-cyan/10 text-brand-cyan' : 
                          'bg-gray-500/10 text-gray-500'}`}
                      >
                        {step.status}
                      </span>
                    </div>
                    <p className="text-text-secondary leading-relaxed">{step.desc}</p>
                    
                    {step.status === 'active' && isProcessing && (
                      <div className="mt-4 h-1.5 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-cyan animate-pulse" style={{ width: '60%' }}></div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Services;
