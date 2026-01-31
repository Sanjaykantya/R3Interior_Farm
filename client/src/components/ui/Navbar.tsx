import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Portfolio', href: '/projects' },
    { name: 'Services', href: '#services' },
    { name: 'Materials', href: '#materials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-6'
          }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="relative z-50 text-white">
            <span className="font-serif text-2xl font-bold tracking-tighter cursor-pointer">
              R3 <span className="text-primary">INTERIOR FARM</span> & <span className="text-primary">BUILDER</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm uppercase tracking-widest text-white/80 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2 bg-primary text-black text-sm uppercase font-bold tracking-wider hover:bg-white transition-colors"
            >
              Start Project
            </a>

            <Link href={user ? (user.role === "admin" ? "/admin" : "/profile") : "/auth"}>
              <div className="flex items-center gap-2 text-white/80 hover:text-primary transition-colors uppercase tracking-widest text-[10px] border border-white/10 px-4 py-2 hover:bg-white/5 cursor-pointer">
                <User size={14} />
                {user
                  ? (user.role === 'admin' ? 'Admin Panel' : user.username)
                  : 'Login'}
              </div>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden relative z-50 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center space-y-8"
          >
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-serif text-white hover:text-primary transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * navLinks.length }}
            >
              <Link href={user ? (user.role === "admin" ? "/admin" : "/profile") : "/auth"}>
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-serif text-primary border border-primary/20 px-8 py-3 hover:bg-primary hover:text-black transition-all"
                >
                  {user ? (user.role === 'admin' ? 'Admin Panel' : user.username) : 'Login'}
                </a>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
