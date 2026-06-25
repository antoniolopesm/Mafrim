import { Instagram, Mail, ShieldAlert, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-mafrim-green text-mafrim-cream py-16 md:py-24 relative overflow-hidden">
      {/* Decorative large visual shadow of leaf inside the footer */}
      <div className="absolute right-[-10%] top-[-20%] w-96 h-96 bg-mafrim-yellow/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        
        {/* Upper footer: Logo & Navigation */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Block */}
          <div className="space-y-4 max-w-sm">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTop();
              }}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <svg
                className="w-8 h-8 text-mafrim-yellow transition-transform duration-500 group-hover:rotate-12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2C6.5 2 2 6.5 2 12c0 3 1.5 5.5 4 7l2-5h8l2 5c2.5-1.5 4-4 4-7 0-5.5-4.5-10-10-10z" />
                <path d="M12 22s2-4-2-4-4 4-4 4 4 4 4-4z" />
              </svg>
              <span className="font-display font-extrabold text-3xl tracking-widest uppercase">
                MAFRIM
              </span>
            </a>
            <p className="text-sm text-mafrim-cream/60 font-light leading-relaxed">
              Transformando o açaí em um verdadeiro ritual de sabor, vitalidade e sofisticação brasileira.
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12 text-left">
            
            {/* Column 1: Social */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-display font-bold tracking-widest text-mafrim-yellow uppercase">
                Conecte-se
              </h4>
              <ul className="space-y-2 text-sm text-mafrim-cream/70">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-mafrim-yellow transition-colors flex items-center gap-2 group"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contato@mafrim.com.br"
                    className="hover:text-mafrim-yellow transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>E-mail</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Legal */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-display font-bold tracking-widest text-mafrim-yellow uppercase">
                Institucional
              </h4>
              <ul className="space-y-2 text-sm text-mafrim-cream/70">
                <li>
                  <a href="#" className="hover:text-mafrim-yellow transition-colors">
                    Sobre nós
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-mafrim-yellow transition-colors flex items-center gap-2">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Políticas</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Actions */}
            <div className="col-span-2 sm:col-span-1 space-y-3">
              <button
                onClick={handleScrollTop}
                className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer text-xs font-display font-bold uppercase tracking-wider"
              >
                <ArrowUp className="w-4 h-4 text-mafrim-yellow" />
                <span>Voltar ao topo</span>
              </button>
            </div>

          </div>

        </div>

        {/* Lower footer: Trademark and tagline */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-4 text-xs text-mafrim-cream/40 font-mono">
          <div>
            © {new Date().getFullYear()} Mafrim Premium Açaí S.A. Todos os direitos reservados.
          </div>
          
          {/* Centered large ending phrase */}
          <div className="font-serif italic text-lg text-mafrim-yellow font-medium">
            “Açaí de verdade.”
          </div>
          
          <div>
            Desenvolvido com sofisticação brasileira.
          </div>
        </div>

      </div>
    </footer>
  );
}
