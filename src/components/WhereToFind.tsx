import { motion } from "motion/react";
import { MessageSquare, Instagram, Compass, MapPin, ExternalLink } from "lucide-react";

interface WhereToFindProps {
  onOpenOrderModal: () => void;
}

export default function WhereToFind({ onOpenOrderModal }: WhereToFindProps) {
  const channels = [
    {
      id: "whatsapp",
      name: "WhatsApp Concierge",
      description: "Fale diretamente com nossa equipe, tire dúvidas e faça pedidos personalizados em tempo real.",
      actionText: "Iniciar Atendimento",
      link: "https://wa.me/5511999999999",
      icon: MessageSquare,
      color: "bg-[#25D366]",
      textColor: "text-white"
    },
    {
      id: "instagram",
      name: "Comunidade Instagram",
      description: "Acompanhe nossa rotina, novidades exclusivas e faça parte do lifestyle solar da Mafrim.",
      actionText: "Seguir @mafrim.acai",
      link: "https://instagram.com",
      icon: Instagram,
      color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
      textColor: "text-white"
    },
    {
      id: "delivery",
      name: "Delivery Expresso",
      description: "Encontre-nos nos principais aplicativos (iFood, Rappi) para entrega rápida e segura em minutos.",
      actionText: "Pedir no iFood",
      link: "https://ifood.com.br",
      icon: Compass,
      color: "bg-[#EA1D2C]",
      textColor: "text-white"
    }
  ];

  return (
    <section id="onde-encontrar" className="py-24 md:py-32 bg-white relative overflow-hidden text-mafrim-green">
      {/* Subtle bottom line */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-mafrim-green/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block: Message & Call To Action */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-mafrim-yellow">
              Onde Encontrar
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none">
              Sua pausa gelada <br />
              está chegando.
            </h2>
            <p className="text-base md:text-lg text-mafrim-green/60 font-light leading-relaxed">
              Disponível para entrega imediata ou atendimento de eventos exclusivos. Escolha sua plataforma favorita e desfrute de um momento premium.
            </p>

            {/* Quick action button that opens our interactive modal directly */}
            <div className="pt-4">
              <button
                onClick={onOpenOrderModal}
                className="px-8 py-4 bg-mafrim-green hover:bg-mafrim-green/95 text-white font-display font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center gap-2.5 shadow-sm cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-mafrim-yellow" />
                <span>Simular pedido local</span>
              </button>
            </div>
          </div>

          {/* Right Block: Elegant Channel Cards */}
          <div className="lg:col-span-7 space-y-4">
            {channels.map((chan) => (
              <motion.a
                key={chan.id}
                href={chan.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="group block p-6 bg-mafrim-cream hover:bg-mafrim-lightgreen/50 border border-mafrim-green/5 rounded-2xl transition-all duration-300 shadow-sm relative overflow-hidden"
              >
                {/* Horizontal Layout */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
                  
                  {/* Left content: Icon + Title + Desc */}
                  <div className="flex gap-4 items-start">
                    <div className={`p-3.5 rounded-xl ${chan.color} ${chan.textColor} shadow-md shrink-0 flex items-center justify-center`}>
                      <chan.icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-extrabold text-base md:text-lg tracking-tight">
                        {chan.name}
                      </h4>
                      <p className="text-xs md:text-sm text-mafrim-green/60 font-light leading-relaxed max-w-md">
                        {chan.description}
                      </p>
                    </div>
                  </div>

                  {/* Right content: Action pill */}
                  <span className="px-4 py-2 bg-white group-hover:bg-mafrim-green group-hover:text-white rounded-full text-xs font-display font-bold tracking-wider uppercase border border-mafrim-green/10 transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer">
                    <span>{chan.actionText}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </span>

                </div>

                {/* Micro reflection accent on hover */}
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-full group-hover:translate-x-[-150%] transition-transform duration-1000" />
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
