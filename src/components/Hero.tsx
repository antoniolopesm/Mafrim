import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenOrderModal: () => void;
}

export default function Hero({ onOpenOrderModal }: HeroProps) {
  const handleLearnMoreClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector("#produtos");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-mafrim-cream pt-24 md:pt-12 px-6 md:px-12">
      {/* Decorative Elegant Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle large organic blurred circles representing sunset/tropical sun */}
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-mafrim-yellow/10 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-mafrim-green/5 blur-3xl" />
        
        {/* Sleek abstract leaf design in background */}
        <svg
          className="absolute right-[5%] bottom-[10%] w-72 h-72 text-mafrim-green/[0.03] transform rotate-45 select-none"
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          <path d="M50,0 C75,25 75,75 50,100 C25,75 25,25 50,0 Z" />
        </svg>
        <svg
          className="absolute left-[8%] top-[20%] w-56 h-56 text-mafrim-yellow/[0.03] transform -rotate-12 select-none"
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          <path d="M50,0 C75,25 75,75 50,100 C25,75 25,25 50,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 py-12">
        
        {/* Left Side: Editorial Typography */}
        <div className="lg:col-span-7 space-y-8 text-left order-2 lg:order-1">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mafrim-lightgreen/80 border border-mafrim-green/10 text-mafrim-green font-display font-bold text-xs tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-mafrim-yellow fill-mafrim-yellow" />
            <span>Premium Ritual Brasileiro</span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight leading-[1.05] text-mafrim-green"
            >
              Açaí de verdade.
              <span className="block font-serif font-normal italic text-mafrim-green/90 mt-1">
                Naturalmente brasileiro.
              </span>
            </motion.h1>
            
            {/* Divider line, asymmetrical design */}
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="w-24 h-[3px] bg-mafrim-yellow origin-left"
            />
          </div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-mafrim-green/70 max-w-xl font-sans font-light leading-relaxed"
          >
            Cremoso, gelado e feito com ingredientes que carregam a energia do Brasil. Uma joia amazônica pura, lapidada para quem não aceita imitações.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={onOpenOrderModal}
              className="px-8 py-4 bg-mafrim-green hover:bg-mafrim-green/95 text-white font-display font-bold text-sm uppercase tracking-widest rounded-full flex items-center justify-center gap-3 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-mafrim-green/20 hover:shadow-xl cursor-pointer group"
            >
              <span>Pedir Mafrim</span>
              <ArrowRight className="w-4 h-4 text-mafrim-yellow transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={handleLearnMoreClick}
              className="px-8 py-4 bg-white hover:bg-mafrim-lightgreen/40 text-mafrim-green font-display font-bold text-sm uppercase tracking-widest rounded-full border border-mafrim-green/10 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Conheça nossos produtos
            </button>
          </motion.div>

          {/* Clean minimal organic detail badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 1, delay: 1 }}
            className="pt-6 flex items-center gap-6 font-mono text-[10px] text-mafrim-green/60"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-mafrim-green rounded-full" />
              <span>COLHEITA SUSTENTÁVEL</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-mafrim-yellow rounded-full" />
              <span>FÓRMULA EXCLUSIVA</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Large Product Mockup (Protagonist) */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 80, delay: 0.3 }}
            className="relative w-full max-w-sm sm:max-w-md aspect-[3/4]"
          >
            {/* Elegant outer frame backdrop resembling modern editorial spreads */}
            <div className="absolute inset-4 rounded-[2.5rem] border border-mafrim-green/10 bg-white/40 p-4 shadow-sm backdrop-blur-sm" />
            
            {/* Floating shadow beneath cup */}
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.3, 0.4, 0.3]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/10 rounded-full blur-xl z-0"
            />

            {/* Product Image Wrapper with gentle floating motion */}
            <motion.div
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, 1, -1, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 flex items-center justify-center z-10 p-6 cursor-pointer"
              onClick={onOpenOrderModal}
            >
              <img
                src="/src/assets/images/mafrim_hero_acai_1782358138713.jpg"
                alt="Mafrim Açaí Copo Premium"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover rounded-[2rem] shadow-2xl border border-mafrim-green/10 transition-all duration-700 hover:scale-[1.03] hover:rotate-1"
              />
              
              {/* Premium Floating Badge overlay */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, type: "spring" }}
                className="absolute top-12 right-0 bg-mafrim-purple text-white p-4 rounded-full w-20 h-20 flex flex-col items-center justify-center border-2 border-mafrim-yellow shadow-xl select-none"
              >
                <span className="font-display font-extrabold text-[10px] tracking-widest uppercase text-mafrim-yellow">100%</span>
                <span className="font-serif italic text-xs">Puro</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
