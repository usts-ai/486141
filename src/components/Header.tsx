import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../data/mockData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
      style={{
        background: scrolled ? 'rgba(10, 10, 15, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(123, 31, 162, 0.2)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <motion.a
          href="#accueil"
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg"
            style={{ background: 'linear-gradient(135deg, #7B1FA2, #FF4081)' }}
          >
            B
          </div>
          <span className="text-white font-bold text-lg hidden sm:block">
            Battle<span style={{ color: '#FF4081' }}>Live</span>Sex
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              whileHover={{ y: -2 }}
            >
              {link.label}
              <motion.span
                className="absolute bottom-0 left-1/2 h-0.5 rounded-full"
                style={{ background: 'linear-gradient(90deg, #7B1FA2, #40E0D0)' }}
                initial={{ width: 0, x: '-50%' }}
                whileHover={{ width: '60%' }}
              />
            </motion.a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 text-sm text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            Connexion
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 64, 129, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 text-sm font-semibold text-white rounded-xl cursor-pointer"
            style={{ background: 'linear-gradient(90deg, #7B1FA2, #FF4081)' }}
          >
            S&apos;inscrire
          </motion.button>
        </div>

        <button
          className="md:hidden text-white p-2 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(10, 10, 15, 0.98)' }}
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex gap-2 pt-2">
                <button className="flex-1 py-3 text-sm text-gray-300 border border-gray-700 rounded-xl cursor-pointer">
                  Connexion
                </button>
                <button
                  className="flex-1 py-3 text-sm font-semibold text-white rounded-xl cursor-pointer"
                  style={{ background: 'linear-gradient(90deg, #7B1FA2, #FF4081)' }}
                >
                  S&apos;inscrire
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
