import { motion } from "motion/react";
import { LIFESTYLE_GALLERY } from "../data";
import { Compass, Sparkles } from "lucide-react";

export default function BrandExperience() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden text-mafrim-green">
      {/* Decorative linear vectors simulating natural waves or grids */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="absolute top-[10%] left-[-5%] w-96 h-96 text-mafrim-green/5" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <circle cx="50" cy="50" r="40" />
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="20" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Block - Editorial style */}
        <div className="max-w-3xl space-y-6 mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-mafrim-lightgreen text-mafrim-green font-display font-bold text-[10px] tracking-widest uppercase">
            <Compass className="w-3.5 h-3.5 text-mafrim-yellow" />
            <span>Estilo de Vida Mafrim</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold tracking-tight leading-tight">
            Do Brasil para <br className="hidden sm:block" />
            <span className="font-serif font-normal italic text-mafrim-green/90">
              a sua rotina.
            </span>
          </h2>
          <p className="text-base md:text-lg text-mafrim-green/60 font-light max-w-xl">
            Açaí não é sobre saciedade; é sobre vibração, presença e celebração do sol. Sinta a textura, respire fundo e conecte-se com a sua melhor versão.
          </p>
        </div>

        {/* Asymmetrical Photo Grid / Bento Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Big Featured Item: Beach */}
          <div className="md:col-span-8 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group relative aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-md border border-mafrim-green/5 flex flex-col justify-end p-8 cursor-pointer"
            >
              <img
                src={LIFESTYLE_GALLERY[0].image}
                alt={LIFESTYLE_GALLERY[0].title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

              {/* Tag overlay */}
              <div className="absolute top-6 left-6 z-10 px-3.5 py-1.5 bg-white/10 blur-backdrop rounded-full text-[10px] text-white font-display font-bold tracking-widest uppercase border border-white/10">
                {LIFESTYLE_GALLERY[0].tag}
              </div>

              {/* Bottom Info overlay */}
              <div className="relative text-white space-y-2 max-w-md">
                <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-tight leading-none">
                  {LIFESTYLE_GALLERY[0].title}
                </h3>
                <p className="text-xs md:text-sm text-white/80 font-light leading-relaxed">
                  {LIFESTYLE_GALLERY[0].desc}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Side Small Item 1: Movement */}
          <div className="md:col-span-4 flex">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="group relative w-full aspect-square md:aspect-auto rounded-[2.5rem] overflow-hidden shadow-md border border-mafrim-green/5 flex flex-col justify-end p-8 cursor-pointer"
            >
              <img
                src={LIFESTYLE_GALLERY[1].image}
                alt={LIFESTYLE_GALLERY[1].title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute top-6 left-6 z-10 px-3.5 py-1.5 bg-white/10 blur-backdrop rounded-full text-[10px] text-white font-display font-bold tracking-widest uppercase border border-white/10">
                {LIFESTYLE_GALLERY[1].tag}
              </div>

              <div className="relative text-white space-y-2">
                <h3 className="font-display font-extrabold text-xl md:text-2xl tracking-tight leading-none">
                  {LIFESTYLE_GALLERY[1].title}
                </h3>
                <p className="text-xs text-white/80 font-light leading-relaxed">
                  {LIFESTYLE_GALLERY[1].desc}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Small Item 2: Urban */}
          <div className="md:col-span-4 flex">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group relative w-full aspect-square md:aspect-auto rounded-[2.5rem] overflow-hidden shadow-md border border-mafrim-green/5 flex flex-col justify-end p-8 cursor-pointer"
            >
              <img
                src={LIFESTYLE_GALLERY[2].image}
                alt={LIFESTYLE_GALLERY[2].title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute top-6 left-6 z-10 px-3.5 py-1.5 bg-white/10 blur-backdrop rounded-full text-[10px] text-white font-display font-bold tracking-widest uppercase border border-white/10">
                {LIFESTYLE_GALLERY[2].tag}
              </div>

              <div className="relative text-white space-y-2">
                <h3 className="font-display font-extrabold text-xl md:text-2xl tracking-tight leading-none">
                  {LIFESTYLE_GALLERY[2].title}
                </h3>
                <p className="text-xs text-white/80 font-light leading-relaxed">
                  {LIFESTYLE_GALLERY[2].desc}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Custom lifestyle aesthetic quote block (Bento item style) */}
          <div className="md:col-span-8 flex">
            <div className="w-full bg-mafrim-lightgreen/70 border border-mafrim-green/10 rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute right-[-20px] bottom-[-20px] w-64 h-64 bg-mafrim-yellow/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex justify-between items-start">
                <span className="font-serif italic text-4xl text-mafrim-yellow">“</span>
                <span className="text-[10px] font-mono tracking-widest uppercase text-mafrim-green/60">
                  Manifesto Mafrim
                </span>
              </div>

              <p className="font-serif text-xl sm:text-2xl md:text-3xl text-mafrim-green font-normal italic leading-relaxed py-8 max-w-xl relative z-10">
                Acreditamos no poder do gelado para desacelerar o caos e aquecer as conexões humanas. Do coração do Brasil para a sua rotina diária.
              </p>

              <div className="flex items-center gap-3">
                <div className="w-8 h-[1px] bg-mafrim-green/30" />
                <span className="text-xs font-display font-bold uppercase tracking-wider text-mafrim-green/80">
                  Mafrim Brasil Co.
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
