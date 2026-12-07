
import { Link } from 'react-router-dom';
import { Shield, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-border-color bg-bg-secondary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-brand-cyan" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-purple">
                CyberShield
              </span>
            </Link>
            <p className="text-text-secondary dark:text-gray-400 text-sm mb-6">
              Enterprise-grade cybersecurity solutions protecting your digital assets against next-generation threats.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-cyan transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-cyan transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-cyan transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-cyan transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-text-primary dark:text-white">Services</h3>
            <ul className="space-y-2 text-sm text-text-secondary dark:text-gray-400">
              <li><Link to="/services" className="hover:text-brand-cyan transition-colors">Penetration Testing</Link></li>
              <li><Link to="/services" className="hover:text-brand-cyan transition-colors">SOC Monitoring</Link></li>
              <li><Link to="/services" className="hover:text-brand-cyan transition-colors">Cloud Security</Link></li>
              <li><Link to="/services" className="hover:text-brand-cyan transition-colors">Incident Response</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-text-primary dark:text-white">Company</h3>
            <ul className="space-y-2 text-sm text-text-secondary dark:text-gray-400">
              <li><Link to="/about" className="hover:text-brand-cyan transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-cyan transition-colors">Contact</Link></li>
              <li><Link to="/contact" className="hover:text-brand-cyan transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-text-primary dark:text-white">Newsletter</h3>
            <p className="text-sm text-text-secondary dark:text-gray-400 mb-4">
              Subscribe to get the latest security news and updates.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-l-md px-3 py-2 text-sm focus:outline-none focus:border-brand-cyan"
              />
              <button
                type="submit"
                className="bg-brand-cyan hover:bg-cyan-600 text-white px-4 py-2 rounded-r-md text-sm font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-border-color mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} CyberShield. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:text-brand-cyan">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cyan">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
