import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsApp = () => {
  const [isVisible, setIsVisible] = useState(true);
  const phoneNumber = "910000000000";
  const message = "Hi Rajat, I'm interested in a website for my business.";

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const footerPosition = footer.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;
        
        // Agar footer screen par aa gaya hai, toh hide karo
        if (footerPosition < screenHeight - 100) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-green-500/30 transition-shadow"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={28} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default WhatsApp;
