import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, Shield, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLoggedIn, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-panel py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Shield className="w-8 h-8 text-brand-cyan group-hover:cyber-glow rounded-full transition-shadow duration-300" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-purple">
              CyberShield
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-brand-cyan ${
                      isActive ? 'text-brand-cyan' : 'text-text-primary dark:text-gray-300'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center space-x-4 border-l border-border-color pl-4">
              {!isLoggedIn ? (
                <>
                  <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
                  <Link to="/signup"><Button size="sm">Sign Up</Button></Link>
                  <Link to="/admin"><Button variant="outline" size="sm">Admin</Button></Link>
                </>
              ) : (
                <>
                  <Link to={role === 'admin' ? "/admin/dashboard" : "/dashboard"}>
                    <Button size="sm" className="flex items-center gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      {role === 'admin' ? "Admin Dashboard" : "Dashboard"}
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-600 hover:bg-red-500/10">
                    <LogOut className="w-4 h-4" /> Logout
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-primary dark:text-gray-300 hover:text-brand-cyan"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass-panel mt-2 mx-4 rounded-xl overflow-hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive ? 'bg-brand-cyan/20 text-brand-cyan' : 'text-text-primary dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="mt-4 flex flex-col gap-2 p-2">
              {!isLoggedIn ? (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)}><Button variant="ghost" className="w-full">Login</Button></Link>
                  <Link to="/signup" onClick={() => setIsOpen(false)}><Button className="w-full">Sign Up</Button></Link>
                  <Link to="/admin" onClick={() => setIsOpen(false)}><Button variant="outline" className="w-full">Admin</Button></Link>
                </>
              ) : (
                <>
                  <Link to={role === 'admin' ? "/admin/dashboard" : "/dashboard"} onClick={() => setIsOpen(false)}>
                    <Button className="w-full flex items-center justify-center gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      {role === 'admin' ? "Admin Dashboard" : "Dashboard"}
                    </Button>
                  </Link>
                  <Button variant="outline" onClick={handleLogout} className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10">
                    <LogOut className="w-4 h-4" /> Logout
                  </Button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};
