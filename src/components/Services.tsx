import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Eye, Sparkles, Star, Clock } from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const services = [
    {
      icon: Eye,
      title: 'Extensão Clássica',
      description: 'Cílios naturais realçados com técnica clássica e acabamento elegante.',
      features: ['Duração: 90 min', 'Manutenção: 2-3 semanas', 'Preço: R$ 120']
    },
    {
      icon: Sparkles,
      title: 'Volume Russo',
      description: 'Mais volume e impacto, perfeito para eventos e fotos.',
      features: ['Duração: 120 min', 'Manutenção: 2-3 semanas', 'Preço: R$ 180']
    },
    {
      icon: Star,
      title: 'Volume Híbrido',
      description: 'Equilíbrio entre natural e dramático com fios combinados.',
      features: ['Duração: 105 min', 'Manutenção: 2-3 semanas', 'Preço: R$ 150']
    },
    {
      icon: Clock,
      title: 'Manutenção / Lifting',
      description: 'Manutenção do alongamento ou lifting para curvatura natural.',
      features: ['Manutenção: R$ 80', 'Lifting: R$ 100', 'Tempo: 60–75 min']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  // Seção de serviços com microinterações e foco em UX/qualidade

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent font-serif">
              Serviços
            </h2>
            <p className="text-neutral-300 text-xl max-w-4xl mx-auto leading-relaxed">
              Técnicas profissionais para realçar sua beleza com segurança, conforto e resultados duradouros.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 p-8 rounded-2xl border border-neutral-700/50 hover:border-rose-500/50 backdrop-blur-sm transition-all duration-300"
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  rotate: 0.25,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                {/* Background glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-600 to-pink-600 rounded-xl mb-6 group-hover:shadow-lg group-hover:shadow-rose-500/25 transition-all duration-300"
                    whileHover={{ rotate: 5 }}
                  >
                    <service.icon className="text-white" size={28} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-rose-300 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-neutral-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-neutral-300 text-sm">
                        <div className="w-1.5 h-1.5 bg-rose-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA inline */}
                  <motion.a
                    href="#booking"
                    className="inline-flex items-center space-x-2 text-rose-300 hover:text-rose-200 font-medium"
                    whileHover={{ x: 4 }}
                  >
                    <span>Agendar</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;