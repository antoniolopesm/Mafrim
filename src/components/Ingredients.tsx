import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { INGREDIENTS, Ingredient } from "../data";
import { Sparkles } from "lucide-react";

export default function Ingredients() {
  const [activeIngredient, setActiveIngredient] = useState<Ingredient>(INGREDIENTS[0]);

  return (
    <section id="nosso-acai" className="py-24 md:py-32 bg-mafrim-cream relative overflow-hidden text-mafrim-green">
      {/* Absolute floating tropical background accents */}
      <div className="absolute right-[-10%] top-[-10%] w-[40vw] h-[40vw] rounded-full bg-mafrim-lightgreen/50 blur-3xl" />
      <div className="absolute left-[-15%] bottom-[-10%] w-[50vw] h-[50vw] rounded-full bg-mafrim-lightpurple/30 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Heading Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-mafrim-yellow">
              Pureza Máxima
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight">
              Só o essencial.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base md:text-lg text-mafrim-green/70 font-light leading-relaxed border-l-2 border-mafrim-yellow pl-4 lg:pl-6">
              Uma receita simples, cremosa e refrescante feita para qualquer hora do dia. Sem conservantes artificiais ou corantes. Apenas energia de verdade.
            </p>
          </div>
        </div>

        {/* Editorial Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Image with editorial caption */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl border border-mafrim-green/5 group"
            >
              <img
                src={activeIngredient.image}
                alt={activeIngredient.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
              />
              {/* Subtle natural leaf shadow overlay simulator */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              
              {/* Image label */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white z-10">
                <span className="text-xs font-mono tracking-widest uppercase opacity-80">
                  Macro Fotografia
                </span>
                <span className="text-xs font-serif italic">
                  Mafrim Colheita Real
                </span>
              </div>
            </motion.div>

            {/* Micro Caption */}
            <p className="text-xs text-mafrim-green/50 text-center lg:text-left font-mono">
              *Ingredientes nativos selecionados sob estrito controle de pureza e temperatura.
            </p>
          </div>

          {/* Right Column: Interactive Tab / Accordion details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-display font-bold uppercase tracking-widest text-mafrim-green/50">
                Selecione um Ingrediente
              </h3>
              
              {/* Tab Selector pills */}
              <div className="flex flex-col sm:flex-row gap-3">
                {INGREDIENTS.map((ing) => {
                  const isActive = ing.id === activeIngredient.id;
                  return (
                    <button
                      key={ing.id}
                      onClick={() => setActiveIngredient(ing)}
                      className={`px-5 py-3.5 rounded-full text-sm font-display font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer text-left sm:text-center ${
                        isActive
                          ? "bg-mafrim-green text-white shadow-md border-mafrim-green"
                          : "bg-white text-mafrim-green/70 border border-mafrim-green/10 hover:border-mafrim-green/30"
                      }`}
                    >
                      {ing.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Content Container with transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIngredient.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-[2rem] p-8 border border-mafrim-green/5 shadow-sm space-y-6"
              >
                {/* Header detail */}
                <div className="space-y-1">
                  <span className="text-xs font-serif italic text-mafrim-yellow">
                    {activeIngredient.scientificName}
                  </span>
                  <h4 className="text-3xl font-display font-extrabold tracking-tight">
                    {activeIngredient.name}
                  </h4>
                </div>

                <p className="text-sm md:text-base text-mafrim-green/70 font-light leading-relaxed">
                  {activeIngredient.description}
                </p>

                {/* Highlight box */}
                <div className="p-4 rounded-xl bg-mafrim-lightgreen/50 border border-mafrim-green/5 flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-mafrim-yellow shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-[10px] font-display font-bold tracking-widest text-mafrim-green/50 uppercase block">
                      Benefício Funcional
                    </span>
                    <p className="text-xs font-bold text-mafrim-green">
                      {activeIngredient.benefit}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
