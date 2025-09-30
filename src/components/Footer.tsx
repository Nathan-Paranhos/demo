import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Instagram, MessageCircle, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const menuItems = [
    { label: 'Início', href: '#home' },
    { label: 'Sobre', href: '#about' },
    { label: 'Serviços', href: '#services' },
    { label: 'Depoimentos', href: '#testimonials' },
    { label: 'Contato', href: '#contact' }
  ];

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 text-2xl font-bold mb-4">
              <Sparkles className="text-secondary-400" size={28} />
              <span className="bg-gradient-to-r from-primary-300 to-secondary-400 bg-clip-text text-transparent">
                LashStudio
              </span>
            </div>
            <p className="text-neutral-400 leading-relaxed mb-4">
              Beleza que destaca seu olhar. Extensões e tratamentos de cílios com técnica, cuidado e acabamento impecável.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="https://wa.me/5511916777511"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-green-400 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                <MessageCircle size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-semibold mb-4">Menu</h3>
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block text-neutral-400 hover:text-primary-300 transition-colors text-left"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <div className="space-y-2 text-neutral-400">
              <p className="pt-2">
                <a href="tel:+5511916777511" className="hover:text-primary-300 transition-colors">
                  (11) 91677-7511
                </a>
              </p>
              <p className="text-sm pt-2">Disponível para novos projetos</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-neutral-800 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-1 text-neutral-400 mb-4 md:mb-0">
              <span>© 2024 LashStudio. Feito com</span>
              <Heart className="text-primary-400" size={16} />
            </div>
            
            <motion.button
              onClick={scrollToTop}
              className="flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 px-4 py-2 rounded-full text-white text-sm font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp size={16} />
              <span>Voltar ao Topo</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;