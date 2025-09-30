import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Eye } from 'lucide-react';
import AnimatedLetters from './AnimatedLetters';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#home' },
    { label: 'Sobre', href: '#about' },
    { label: 'Serviços', href: '#services' },
    { label: 'Depoimentos', href: '#testimonials' },
    { label: 'Contato', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-neutral-950/95 backdrop-blur-md shadow-xl border-b border-neutral-800' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          className="flex items-center space-x-3 text-2xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          <div className="p-2 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg">
            <Eye className="text-white" size={24} />
          </div>
          <AnimatedLetters 
            text="LashStudio"
            className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent font-serif"
          />
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center space-x-10">
          {menuItems.map((item) => (
            <motion.button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 font-medium text-sm tracking-wide"
              whileHover={{ y: -2 }}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex">
          <motion.button
            onClick={() => scrollToSection('#booking')}
            className="bg-gradient-to-r from-rose-500 to-pink-600 px-5 py-2 rounded-full text-white text-sm font-semibold hover:shadow-lg hover:shadow-rose-500/25 border border-rose-400/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Agende Agora
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div 
            className="absolute top-full left-0 right-0 bg-neutral-950/95 backdrop-blur-md lg:hidden border-b border-neutral-800"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left text-neutral-300 hover:text-primary-400 py-2 font-medium"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4">
                <motion.button
                  onClick={() => scrollToSection('#booking')}
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-600 px-5 py-3 rounded-xl text-white text-sm font-semibold hover:shadow-lg hover:shadow-rose-500/25 border border-rose-400/30"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Agende Agora
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;