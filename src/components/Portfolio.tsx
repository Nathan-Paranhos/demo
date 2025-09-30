import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ZoomIn } from 'lucide-react';

const Portfolio = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const portfolioItems = [
    {
      before: "https://images.pexels.com/photos/4041391/pexels-photo-4041391.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      after: "https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      title: "Volume Russo Clássico",
      description: "Transformação completa com técnica de volume russo"
    },
    {
      before: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      after: "https://images.pexels.com/photos/3997380/pexels-photo-3997380.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      title: "Extensão Natural",
      description: "Look natural e elegante para o dia a dia"
    },
    {
      before: "https://images.pexels.com/photos/4041393/pexels-photo-4041393.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      after: "https://images.pexels.com/photos/3997381/pexels-photo-3997381.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      title: "Volume Híbrido",
      description: "Combinação perfeita entre natural e dramático"
    },
    {
      before: "https://images.pexels.com/photos/4041394/pexels-photo-4041394.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      after: "https://images.pexels.com/photos/3997382/pexels-photo-3997382.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      title: "Mega Volume",
      description: "Máximo impacto para ocasiões especiais"
    },
    {
      before: "https://images.pexels.com/photos/4041395/pexels-photo-4041395.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      after: "https://images.pexels.com/photos/3997383/pexels-photo-3997383.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      title: "Cílios Coloridos",
      description: "Toque de cor para um visual único"
    },
    {
      before: "https://images.pexels.com/photos/4041396/pexels-photo-4041396.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      after: "https://images.pexels.com/photos/3997384/pexels-photo-3997384.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      title: "Lifting de Cílios",
      description: "Curvatura natural realçada"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-300 to-yellow-300 bg-clip-text text-transparent font-['Playfair_Display']">
              Portfólio
            </h2>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto">
              Confira alguns dos nossos trabalhos e veja a transformação que podemos fazer nos seus cílios.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {portfolioItems.map((item, index) => (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-rose-500/50 cursor-pointer"
                variants={itemVariants}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedImage(index)}
              >
                {/* Before/After Images */}
                <div className="relative h-64 overflow-hidden">
                  <div className="flex h-full">
                    <div className="w-1/2 relative overflow-hidden">
                      <img
                        src={item.before}
                        alt="Antes"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        ANTES
                      </div>
                    </div>
                    <div className="w-1/2 relative overflow-hidden">
                      <img
                        src={item.after}
                        alt="Depois"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute bottom-2 right-2 bg-rose-500 text-white text-xs px-2 py-1 rounded">
                        DEPOIS
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full mx-4"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-rose-300 z-10"
              >
                <X size={32} />
              </button>
              
              <div className="bg-gray-800 rounded-2xl overflow-hidden">
                <div className="flex">
                  <div className="w-1/2 relative">
                    <img
                      src={portfolioItems[selectedImage].before}
                      alt="Antes"
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded">
                      ANTES
                    </div>
                  </div>
                  <div className="w-1/2 relative">
                    <img
                      src={portfolioItems[selectedImage].after}
                      alt="Depois"
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute bottom-4 right-4 bg-rose-500 text-white px-3 py-2 rounded">
                      DEPOIS
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {portfolioItems[selectedImage].title}
                  </h3>
                  <p className="text-gray-300">
                    {portfolioItems[selectedImage].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;