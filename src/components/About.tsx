import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Heart, Users, MessageCircle } from 'lucide-react';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, duration: 0.6 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  // Removemos a grande imagem para focar na narrativa

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          ref={ref}
          className="grid grid-cols-1 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Content */}
          <motion.div variants={itemVariants}>
            <motion.h2 
              className="text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent font-serif"
              variants={itemVariants}
            >
              Sobre mim
            </motion.h2>
            
            <motion.p 
              className="text-neutral-300 text-lg mb-6 leading-relaxed"
              variants={itemVariants}
            >
              Sou Marina Silva, designer de cílios e criadora do LashStudio. 
              Minha história começa com um olhar curioso: eu sempre adorei como pequenos detalhes 
              mudam a forma como nos vemos. Transformei essa paixão em técnica, estudando cada 
              fio, curvatura e acabamento para entregar um resultado que parece seu — apenas realçado.
            </motion.p>

            <motion.p 
              className="text-neutral-300 text-lg mb-10 leading-relaxed"
              variants={itemVariants}
            >
              No LashStudio, cada sessão é pensada para o seu conforto: 
              ambiente higienizado, produtos testados e um processo tranquilo. 
              Eu acredito em beleza sem excessos, com técnicas modernas como Clássico, 
              Volume Russo, Híbrido e Lifting — sempre com acabamento impecável.
            </motion.p>

            {/* Achievements */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
              variants={itemVariants}
            >
              <div className="text-center p-6 bg-gradient-to-br from-primary-500/10 to-primary-600/10 rounded-xl border border-primary-500/20 backdrop-blur-sm">
                <div className="p-3 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-lg w-fit mx-auto mb-3">
                  <Award className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-1">Experiência</h3>
                <p className="text-neutral-400 text-sm">Técnicas certificadas e acabamento impecável</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-primary-500/10 to-primary-600/10 rounded-xl border border-primary-500/20 backdrop-blur-sm">
                <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg w-fit mx-auto mb-3">
                  <Heart className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-1">Cuidado</h3>
                <p className="text-neutral-400 text-sm">Higiene, conforto e atenção aos detalhes</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-primary-500/10 to-primary-600/10 rounded-xl border border-primary-500/20 backdrop-blur-sm">
                <div className="p-3 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg w-fit mx-auto mb-3">
                  <Users className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-1">Confiança</h3>
                <p className="text-neutral-400 text-sm">Clientes satisfeitas e resultados consistentes</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="flex space-x-4"
              variants={itemVariants}
            >
              <motion.a
                href="https://wa.me/5511916777511"
                className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-green-500/25 border border-green-500/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle size={20} />
                <span>WhatsApp</span>
              </motion.a>
            </motion.div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;