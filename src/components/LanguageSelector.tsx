import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe } from 'lucide-react';

export default function LanguageSelector() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden">
      {/* English Section */}
      <motion.div 
        className="relative flex-1 h-1/2 md:h-full bg-brand-blue text-white flex flex-col items-center justify-center p-8 cursor-pointer group overflow-hidden"
        onClick={() => navigate('/en')}
        whileHover={{ flex: 1.2 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
        
        <div className="relative z-10 text-center space-y-6">
          <div className="w-20 h-12 mx-auto bg-white/10 rounded-md flex items-center justify-center border border-white/20 backdrop-blur-sm">
            <span className="text-3xl">🇺🇸</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            I want to learn<br/>in English
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-md mx-auto">
            Master Spanish with a native perspective.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-brand-blue rounded-full font-semibold flex items-center gap-2 mx-auto"
          >
            Enter Site <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* Spanish Section */}
      <motion.div 
        className="relative flex-1 h-1/2 md:h-full bg-brand-orange text-white flex flex-col items-center justify-center p-8 cursor-pointer group overflow-hidden"
        onClick={() => navigate('/es')}
        whileHover={{ flex: 1.2 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1543796007-536c65050d7e?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center" />

        <div className="relative z-10 text-center space-y-6">
          <div className="w-20 h-12 mx-auto bg-white/10 rounded-md flex items-center justify-center border border-white/20 backdrop-blur-sm">
            <span className="text-3xl">🇻🇪</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Quiero aprender<br/>en Español
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-md mx-auto">
            Domina el inglés con confianza y fluidez.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-brand-orange rounded-full font-semibold flex items-center gap-2 mx-auto"
          >
            Entrar al Sitio <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
      
      {/* Center Logo/Divider */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white p-4 rounded-full shadow-xl">
        <Globe className="w-8 h-8 text-brand-black" />
      </div>
    </div>
  );
}
