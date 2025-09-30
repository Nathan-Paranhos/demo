import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, Award } from 'lucide-react';

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  
  const textOptions = [
    'Realce sua beleza com um olhar inesquecível',
    'Cílios volumosos e naturais para você',
    'Desperte o seu melhor olhar'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % textOptions.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [textOptions.length]);

  const scrollToBooking = () => {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/50 to-neutral-950/90" />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full opacity-60"
          style={{
            left: `${20 + (i * 15)}%`,
            top: `${30 + (i * 10)}%`
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5
          }}
        />
      ))}

      <motion.div
        className="max-w-7xl mx-auto px-4 lg:px-8 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main heading with text rotation */}
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight max-w-5xl mx-auto"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-r from-primary-300 via-primary-400 to-secondary-300 bg-clip-text text-transparent block mb-4 font-serif">
            {textOptions[currentText]}
          </span>
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-neutral-300 mb-12 max-w-4xl mx-auto font-light leading-relaxed"
          variants={itemVariants}
        >
          Especialista em extensão de cílios com mais de 5 anos de experiência. 
          Transforme seu olhar com técnicas profissionais e produtos de alta qualidade.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={scrollToBooking}
          className="group bg-gradient-to-r from-rose-500 via-pink-600 to-rose-700 px-12 py-5 rounded-lg text-xl font-semibold text-white shadow-2xl hover:shadow-rose-500/30 mb-16 inline-flex items-center space-x-3 border border-rose-400/20"
          variants={itemVariants}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Agendar Sessão</span>
          <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
        </motion.button>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto"
          variants={itemVariants}
        >
          <div className="text-center p-6 bg-neutral-900/50 rounded-xl border border-neutral-800/50 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg mr-3">
                <Users className="text-white" size={24} />
              </div>
              <span className="text-4xl font-bold text-white">500+</span>
            </div>
            <p className="text-neutral-400 font-medium">Clientes Satisfeitas</p>
          </div>
          
          <div className="text-center p-6 bg-neutral-900/50 rounded-xl border border-neutral-800/50 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-lg mr-3">
                <Award className="text-white" size={24} />
              </div>
              <span className="text-4xl font-bold text-white">5+</span>
            </div>
            <p className="text-neutral-400 font-medium">Anos de Experiência</p>
          </div>
          
          <div className="text-center p-6 bg-neutral-900/50 rounded-xl border border-neutral-800/50 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-secondary-400 fill-current" size={20} />
                ))}
              </div>
            </div>
            <p className="text-neutral-400 font-medium">Avaliação Média</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-1 h-12 bg-gradient-to-b from-primary-400 to-transparent rounded-full"></div>
      </motion.div>
    </section>
  );
};

export default Hero;