import { motion } from "motion/react";
import { Sparkles, Calendar } from "lucide-react";

export default function About() {
  return (
    <section id="historia" className="py-24 md:py-32 bg-mafrim-cream relative overflow-hidden text-mafrim-green">
      {/* Decorative large numbers / background letters */}
      <div className="absolute right-[5%] bottom-[-5%] font-display font-black text-[22vw] text-mafrim-green/[0.02] select-none pointer-events-none tracking-tighter uppercase leading-none">
        BR26
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Rotating Premium Seal & Visual frame */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            
            {/* Visual Frame */}
            <div className="relative w-full max-w-sm aspect-square bg-white rounded-[3rem] border border-mafrim-green/5 shadow-md flex items-center justify-center p-8 overflow-hidden group">
              {/* Animated abstract organic background graphic */}
              <div className="absolute inset-0 bg-gradient-to-tr from-mafrim-lightgreen/50 to-transparent opacity-80" />
              
              <svg
                className="absolute w-80 h-80 text-mafrim-yellow/10 transform rotate-12"
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <path d="M50,0 C75,25 75,75 50,100 C25,75 25,25 50,0 Z" />
              </svg>

              {/* Rotating Circular Seal (Ultimate Premium Branding Element) */}
              <div className="relative z-10 flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <svg viewBox="0 0 100 100" className="w-40 h-40 animate-[spin_20s_linear_infinite] select-none">
                    <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                    <text className="font-display font-extrabold text-[7.5px] tracking-[0.25em] uppercase fill-mafrim-green">
                      <textPath href="#circlePath">
                        ★ MAFRIM BRASIL ★ EST. 2026 ★ PREMIUM AÇAÍ
                      </textPath>
                    </text>
                  </svg>
                  
                  {/* Central Icon in Seal */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-mafrim-green text-mafrim-yellow flex flex-col items-center justify-center border-2 border-mafrim-cream shadow-md">
                      <span className="font-display font-extrabold text-xs">EST.</span>
                      <span className="font-mono font-bold text-sm tracking-tight">2026</span>
                    </div>
                  </div>
                </div>

                <span className="font-mono text-[10px] tracking-widest text-mafrim-green/40 mt-4 block uppercase">
                  Selo de Autenticidade
                </span>
              </div>
            </div>

            {/* Floating leaf shadow simulator */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-mafrim-cream pointer-events-none" />
          </div>

          {/* Right Column: Narrative Copy */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-mafrim-yellow">
              Nossa Origem
            </span>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight">
              Mafrim nasceu do jeito brasileiro de viver.
            </h2>

            <p className="text-lg md:text-xl text-mafrim-green/80 font-serif italic leading-relaxed">
              “Uma marca criada para transformar o açaí em uma experiência: natural, refrescante e cheia de energia.”
            </p>

            <div className="space-y-4 text-base text-mafrim-green/70 font-light leading-relaxed">
              <p>
                Nossa jornada começou com um desejo simples: trazer o açaí em seu estado de pureza máxima, sem excesso de xaropes, emulsificantes artificiais ou aditivos que mascaram o verdadeiro sabor da floresta amazônica.
              </p>
              <p>
                Nos conectamos diretamente com ribeirinhos e produtores sustentáveis do Norte do país para garantir que cada fruto seja respeitado e processado sob rigorosos padrões de qualidade. Mafrim representa o movimento do sol, o suor do pós-treino, o encontro descontraído à beira-mar e a energia vital da nossa terra.
              </p>
            </div>

            {/* Highlighted Values Grid */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-mafrim-green/10">
              <div className="space-y-1">
                <h4 className="font-display font-extrabold text-2xl tracking-tight text-mafrim-green">100%</h4>
                <p className="text-[10px] font-mono uppercase tracking-widest text-mafrim-green/50">Nativo e Puro</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-extrabold text-2xl tracking-tight text-mafrim-green">Zero</h4>
                <p className="text-[10px] font-mono uppercase tracking-widest text-mafrim-green/50">Químicos</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-extrabold text-2xl tracking-tight text-mafrim-green">Est.</h4>
                <p className="text-[10px] font-mono uppercase tracking-widest text-mafrim-green/50">São Paulo, BR</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
