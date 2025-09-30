import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedLettersProps {
  text: string;
  className?: string;
}

const AnimatedLetters: React.FC<AnimatedLettersProps> = ({ text, className = '' }) => {
  const letters = Array.from(text);

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.03 }
    }
  };

  const child = {
    hidden: { y: 0, opacity: 1 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.span variants={container} initial="hidden" animate="visible" className={className}>
      {letters.map((char, i) => (
        <motion.span
          key={i}
          variants={child}
          whileHover={{ y: -2, rotate: 0.5, color: '#f9a8d4' }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default AnimatedLetters;