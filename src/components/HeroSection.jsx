import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import heroBg from '../assets/images/pwoslide2.png';
//import aquaImg from '../assets/images/program_aqua_care.png';
import aquaImg from '../assets/images/pwoslide3.png';
import empowerImg from '../assets/images/pwoslide1.png';

const slides = [
  {
    image: heroBg,
  },
  {
    image: aquaImg,
  },
  {
    image: empowerImg,
  }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-video min-h-[200px] md:aspect-auto md:h-[550px] w-full bg-slate-900 overflow-hidden">
      {/* Background slide switcher */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0.6, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.6 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full flex items-center justify-center"
        >
          <img
            src={slides[currentSlide].image}
            alt={`Slide ${currentSlide + 1}`}
            className="w-full h-full object-contain md:object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Floating Elements (Visual Indicators) */}
      <div className="absolute right-8 bottom-8 z-20 hidden md:flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-brand-green' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
