import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          setPosition({ lat: -23.55052, lng: -46.633308 });
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      setPosition({ lat: -23.55052, lng: -46.633308 });
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-300 to-secondary-300 bg-clip-text text-transparent font-serif">
              Contato
            </h2>
            <p className="text-neutral-300 text-xl max-w-3xl mx-auto">
              Fale comigo para discutir seu projeto ou tirar dúvidas.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 gap-12">
            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <motion.div
                className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 rounded-2xl p-8 border border-neutral-700/50 backdrop-blur-sm h-full"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3 className="text-2xl font-bold text-white mb-8">
                  Informações de Contato
                </h3>

                <div className="space-y-6">
                  {/* Phone */}
                  <motion.div 
                    className="flex items-start space-x-4 p-4 bg-black/20 rounded-lg hover:bg-black/30 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <Phone className="text-primary-400 mt-1" size={24} />
                    <div>
                      <h4 className="text-white font-semibold mb-1">Telefone</h4>
                        <a href="tel:+5511916777511" className="text-neutral-300 hover:text-primary-300 transition-colors">
                          (11) 91677-7511
                        </a>
                      </div>
                    </motion.div>
                </div>

                {/* WhatsApp */}
                <div className="mt-8 pt-8 border-t border-neutral-700">
                  <h4 className="text-white font-semibold mb-4">WhatsApp</h4>
                  <div className="flex space-x-4">
                    <motion.a
                      href="https://wa.me/5511916777511"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 rounded-full text-white font-medium hover:shadow-lg hover:shadow-green-500/25"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MessageCircle size={18} />
                      <span>Enviar mensagem</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Mapa */}
          <motion.div variants={itemVariants} className="mt-2">
            <div className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 rounded-2xl p-6 border border-neutral-700/50 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-4">Localização</h3>
              <p className="text-neutral-400 mb-6">Exibindo sua localização atual (ou um ponto central caso a permissão seja negada).</p>
              <div className="relative w-full h-80 rounded-xl overflow-hidden border border-neutral-700/40">
                {position ? (
                  <iframe
                    title="Mapa"
                    src={`https://www.google.com/maps?q=${position.lat},${position.lng}&z=15&output=embed`}
                    className="w-full h-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-neutral-400">
                    Carregando mapa...
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Quick Contact CTA */}
          <motion.div className="text-center mt-12" variants={itemVariants}>
            <motion.a
              href="https://wa.me/5511916777511?text=Olá! Gostaria de falar sobre um projeto."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-4 rounded-full text-white font-semibold text-lg hover:shadow-lg hover:shadow-primary-500/25"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={24} />
              <span>Fale comigo no WhatsApp</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;