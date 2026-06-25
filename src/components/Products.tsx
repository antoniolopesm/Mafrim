import { motion } from "motion/react";
import { PRODUCTS, Product } from "../data";
import { ArrowUpRight, Sparkles, Droplet, Thermometer } from "lucide-react";

interface ProductsProps {
  onOpenOrderModal: (productId?: string) => void;
}

export default function Products({ onOpenOrderModal }: ProductsProps) {
  // Custom minimal symbols instead of generic icons
  const renderBenefitSymbol = (type: "energy" | "creamy" | "cold") => {
    switch (type) {
      case "energy":
        return (
          <svg className="w-8 h-8 text-mafrim-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.2" />
            <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" strokeLinecap="round" />
          </svg>
        );
      case "creamy":
        return (
          <svg className="w-8 h-8 text-mafrim-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2C12 2 4 8 4 13c0 4.4 3.6 8 8 8s8-3.6 8-8c0-5-8-11-8-11z" fill="currentColor" fillOpacity="0.2" />
            <path d="M12 6a4 4 0 0 1 4 4" strokeLinecap="round" />
          </svg>
        );
      case "cold":
        return (
          <svg className="w-8 h-8 text-mafrim-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v20M17 5H7M19 12H5M17 19H7M12 2L9 5M12 22l3-3M5 12l3 3M19 12l-3-3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
    }
  };

  const benefits = [
    {
      type: "energy" as const,
      title: "Fonte de energia",
      desc: "Liberação de energia contínua e natural para as suas atividades."
    },
    {
      type: "creamy" as const,
      title: "Textura cremosa",
      desc: "Processamento ultra-fino para um aveludado único na colher ou copo."
    },
    {
      type: "cold" as const,
      title: "Bem gelado",
      desc: "Mantido na temperatura exata que ressalta o sabor puro e refrescante."
    }
  ];

  return (
    <section id="produtos" className="py-24 md:py-32 bg-white relative overflow-hidden text-mafrim-green">
      {/* Subtle details */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-mafrim-green/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title Block - Apple launch vibe */}
        <div className="text-center space-y-4 mb-20 md:mb-28 max-w-2xl mx-auto">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-mafrim-yellow">
            Vitrine Exclusiva
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight">
            Naturalmente gelado.
          </h2>
          <p className="text-base md:text-lg text-mafrim-green/60 font-light max-w-lg mx-auto">
            Uma linha essencial pensada para momentos de foco, esporte ou pura pausa urbana.
          </p>
        </div>

        {/* Product Showcase (Apple style cards) */}
        <div className="space-y-16 md:space-y-28">
          {PRODUCTS.map((prod, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={prod.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center"
              >
                {/* Product Image */}
                <div 
                  className={`lg:col-span-6 flex justify-center ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className={`w-full max-w-md aspect-[3/4] ${prod.bgColor} rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden flex flex-col justify-between border border-mafrim-green/5 shadow-sm group hover:shadow-md transition-shadow duration-500`}
                  >
                    {/* Size and Temp tags */}
                    <div className="flex justify-between items-center z-10">
                      <span className="px-3.5 py-1.5 bg-white/80 rounded-full font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
                        {prod.size}
                      </span>
                      <span className="px-3.5 py-1.5 bg-white/80 rounded-full font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
                        {prod.temp}
                      </span>
                    </div>

                    {/* Elegant background graphics */}
                    <div className="absolute inset-x-0 bottom-0 top-1/3 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />

                    {/* Large Product image as protagonist */}
                    <div className="relative flex-1 flex items-center justify-center py-6">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="h-full max-h-[320px] object-cover rounded-2xl shadow-xl transition-all duration-700 group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Quick call to action in visual card */}
                    <div className="flex justify-between items-baseline z-10 mt-2">
                      <span className="text-[10px] font-display uppercase tracking-widest text-mafrim-green/50">
                        RECEITA ORIGINAL
                      </span>
                      <button 
                        onClick={() => onOpenOrderModal(prod.id)}
                        className="text-xs font-display font-extrabold uppercase tracking-wider flex items-center gap-1 group/btn cursor-pointer hover:text-mafrim-yellow transition-colors"
                      >
                        <span>Customizar</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                    </div>
                  </motion.div>
                </div>

                {/* Product Info */}
                <div 
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="space-y-3">
                    <span className="text-xs font-display font-bold tracking-widest text-mafrim-yellow uppercase">
                      {prod.tagline}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight">
                      {prod.name}
                    </h3>
                  </div>

                  <p className="text-base md:text-lg text-mafrim-green/70 font-light leading-relaxed">
                    {prod.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="py-4 space-y-3 border-y border-mafrim-green/10">
                    <h4 className="text-[10px] font-display font-bold tracking-widest text-mafrim-green/50 uppercase">
                      Diferenciais Mafrim
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {prod.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 bg-mafrim-yellow rounded-full shrink-0" />
                          <span className="text-sm font-medium text-mafrim-green/90">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => onOpenOrderModal(prod.id)}
                    className="px-8 py-3.5 bg-mafrim-green hover:bg-mafrim-green/95 text-white font-display font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    <span>Experimentar {prod.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-mafrim-yellow" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Benefits Section with custom symbols instead of icons */}
        <div className="mt-32 pt-20 border-t border-mafrim-green/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {benefits.map((b) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="space-y-4 text-center md:text-left flex flex-col items-center md:items-start"
              >
                <div className="p-3.5 bg-mafrim-lightgreen/70 rounded-2xl border border-mafrim-green/5 flex items-center justify-center shadow-sm">
                  {renderBenefitSymbol(b.type)}
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-extrabold text-lg md:text-xl tracking-tight text-mafrim-green">
                    {b.title}
                  </h4>
                  <p className="text-sm text-mafrim-green/60 leading-relaxed font-light">
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
