import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Ana Carolina",
      avatar: "https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      rating: 5,
      text: "Marina é incrível! Meus cílios ficaram perfeitos e duraram muito mais do que eu esperava. O atendimento é excepcional e o ambiente muito acolhedor.",
      service: "Volume Russo"
    },
    {
      name: "Beatriz Santos",
      avatar: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      rating: 5,
      text: "Sempre saio de lá me sentindo linda! A Marina tem um dom especial para realçar a beleza natural. Super recomendo!",
      service: "Extensão Clássica"
    },
    {
      name: "Carla Mendes",
      avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      rating: 5,
      text: "Profissional extremamente cuidadosa e detalhista. Meus cílios ficaram naturais e lindos. Já sou cliente há mais de 1 ano!",
      service: "Volume Híbrido"
    },
    {
      name: "Daniela Costa",
      avatar: "https://images.pexels.com/photos/1080213/pexels-photo-1080213.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      rating: 5,
      text: "Melhor investimento que já fiz! Acordo todos os dias com cílios perfeitos. A Marina é uma artista!",
      service: "Mega Volume"
    },
    {
      name: "Elena Rodriguez",
      avatar: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      rating: 5,
      text: "Atendimento cinco estrelas! Local limpo, organizado e a Marina é super profissional. Meus cílios ficaram incríveis!",
      service: "Lifting de Cílios"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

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

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-300 to-yellow-300 bg-clip-text text-transparent font-['Playfair_Display']">
              O Que Dizem Nossas Clientes
            </h2>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto">
              A satisfação das nossas clientes é nossa maior conquista. 
              Veja os depoimentos de quem confia no nosso trabalho.
            </p>
          </motion.div>

          <motion.div className="relative max-w-4xl mx-auto" variants={itemVariants}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-8 md:p-12 border border-gray-700/50 backdrop-blur-sm"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                {/* Quote icon */}
                <Quote className="text-rose-400 mb-6 mx-auto" size={48} />

                {/* Testimonial text */}
                <blockquote className="text-gray-200 text-xl md:text-2xl leading-relaxed text-center mb-8 font-light">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Client info */}
                <div className="flex flex-col items-center">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full mb-4 border-2 border-rose-400"
                  />
                  
                  <h4 className="text-white font-semibold text-lg mb-2">
                    {testimonials[currentIndex].name}
                  </h4>
                  
                  <div className="flex items-center mb-2">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={20} />
                    ))}
                  </div>
                  
                  <span className="text-rose-300 text-sm">
                    {testimonials[currentIndex].service}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-16 bg-gradient-to-r from-rose-500 to-pink-500 p-3 rounded-full text-white hover:shadow-lg hover:shadow-rose-500/25 transition-all"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-16 bg-gradient-to-r from-rose-500 to-pink-500 p-3 rounded-full text-white hover:shadow-lg hover:shadow-rose-500/25 transition-all"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex 
                      ? 'bg-rose-400 w-8' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;