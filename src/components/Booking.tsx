import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Phone, User, MessageCircle, Send, CheckCircle, ShoppingCart, Plus, Trash } from 'lucide-react';

const Booking = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    { name: 'Extensão Clássica', price: 120 },
    { name: 'Volume Russo', price: 180 },
    { name: 'Volume Híbrido', price: 150 },
    { name: 'Manutenção', price: 80 },
    { name: 'Lifting de Cílios', price: 100 }
  ];

  const serviceOptions = services.map(s => `${s.name} - R$ ${s.price}`);

  type CartItem = { name: string; price: number };
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setCartItems(prev => [...prev, item]);
  };

  const removeFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `Olá! Gostaria de agendar um horário:
    
Nome: ${formData.name}
Telefone: ${formData.phone}
Serviço: ${formData.service}
Data preferida: ${formData.date}
Mensagem: ${formData.message || 'Nenhuma mensagem adicional'}`;

    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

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
    <section id="booking" className="py-20 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-300 to-secondary-300 bg-clip-text text-transparent font-['Playfair_Display']">
              Agende Sua Sessão
            </h2>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto">
              Pronta para transformar seu olhar? Preencha o formulário abaixo e 
              entraremos em contato para confirmar seu horário.
            </p>
          </motion.div>

          <motion.div className="max-w-2xl mx-auto" variants={itemVariants}>
            <motion.div
              className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 rounded-2xl p-8 border border-neutral-700/50 backdrop-blur-sm"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      <User className="inline mr-2" size={16} />
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-rose-400 focus:ring-1 focus:ring-rose-400 outline-none transition-all"
                      placeholder="Digite seu nome completo"
                    />
                  </motion.div>

                  {/* Phone field */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      <Phone className="inline mr-2" size={16} />
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-rose-400 focus:ring-1 focus:ring-rose-400 outline-none transition-all"
                      placeholder="(11) 99999-9999"
                    />
                  </motion.div>

                  {/* Service field */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      <MessageCircle className="inline mr-2" size={16} />
                      Serviço Desejado
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    className="w-full px-4 py-3 bg-black/30 border border-neutral-600 rounded-lg text-white focus:border-primary-400 focus:ring-1 focus:ring-primary-400 outline-none transition-all"
                    >
                      <option value="">Selecione um serviço</option>
                      {serviceOptions.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </motion.div>

                  {/* Date field */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      <Calendar className="inline mr-2" size={16} />
                      Data Preferida
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    className="w-full px-4 py-3 bg-black/30 border border-neutral-600 rounded-lg text-white focus:border-primary-400 focus:ring-1 focus:ring-primary-400 outline-none transition-all"
                    />
                  </motion.div>

                  {/* Message field */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Mensagem (Opcional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-rose-400 focus:ring-1 focus:ring-rose-400 outline-none transition-all resize-none"
                      placeholder="Alguma observação especial?"
                    />
                  </motion.div>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-4 px-6 rounded-lg hover:shadow-lg hover:shadow-rose-500/25 transition-all inline-flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    variants={itemVariants}
                  >
                    <Send size={20} />
                    <span>Enviar pelo WhatsApp</span>
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle className="text-green-400 mx-auto mb-4" size={64} />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Mensagem Enviada!
                  </h3>
                  <p className="text-gray-300">
                    Você será redirecionada para o WhatsApp. Aguarde nosso contato!
                  </p>
                </motion.div>
              )}
            </motion.div>

            {/* Micro Carrinho */}
            <motion.div className="mt-10" variants={itemVariants}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 rounded-2xl p-6 border border-neutral-700/50 backdrop-blur-sm">
                  <div className="flex items-center space-x-2 mb-4">
                    <ShoppingCart className="text-primary-300" size={20} />
                    <h3 className="text-xl font-semibold">Adicionar Serviços</h3>
                  </div>
                  <div className="space-y-3">
                    {services.map((s, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-black/30 border border-neutral-700 rounded-lg p-3">
                        <span className="text-neutral-200">{s.name} <span className="text-neutral-400">— R$ {s.price}</span></span>
                        <motion.button
                          onClick={() => addToCart({ name: s.name, price: s.price })}
                          className="inline-flex items-center space-x-1 bg-primary-600 hover:bg-primary-500 text-white text-sm px-3 py-2 rounded-md"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Plus size={16} />
                          <span>Adicionar</span>
                        </motion.button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 rounded-2xl p-6 border border-neutral-700/50 backdrop-blur-sm">
                  <h3 className="text-xl font-semibold mb-4">Seu Carrinho</h3>
                  {cartItems.length === 0 ? (
                    <p className="text-neutral-400">Nenhum item adicionado ainda.</p>
                  ) : (
                    <div className="space-y-2">
                      {cartItems.map((item, i) => (
                        <div key={`${item.name}-${i}`} className="flex items-center justify-between text-neutral-200">
                          <span>{item.name}</span>
                          <div className="flex items-center space-x-3">
                            <span>R$ {item.price}</span>
                            <motion.button
                              onClick={() => removeFromCart(i)}
                              className="inline-flex items-center justify-center bg-neutral-700 hover:bg-neutral-600 text-white/90 p-2 rounded-md"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              aria-label={`Remover ${item.name}`}
                            >
                              <Trash size={16} />
                            </motion.button>
                          </div>
                        </div>
                      ))}
                      <div className="border-t border-neutral-700 mt-3 pt-3 flex justify-between font-semibold">
                        <span>Total</span>
                        <span>R$ {cartItems.reduce((sum, it) => sum + it.price, 0)}</span>
                      </div>
                    </div>
                  )}

                  {/* Botão Comprar via WhatsApp */}
                  <motion.a
                    href={(function(){
                      const buyMessage = cartItems.length > 0
                        ? `Olá! Gostaria de comprar os seguintes serviços:\n${cartItems.map((it)=>`- ${it.name} (R$ ${it.price})`).join('\n')}\n\nTotal: R$ ${cartItems.reduce((sum,it)=> sum+it.price,0)}\n\ndesenvolvido por Nathan`
                        : `Olá! Gostaria de informações sobre serviços.\n\ndesenvolvido por Nathan`;
                      return `https://wa.me/5511999999999?text=${encodeURIComponent(buyMessage)}`;
                    })()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-500 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle size={20} />
                    <span>Comprar via WhatsApp</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;