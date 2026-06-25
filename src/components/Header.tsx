import React, { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onOpenOrderModal: () => void;
}

export default function Header({ onOpenOrderModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Nosso Açaí", href: "#nosso-acai" },
    { label: "Produtos", href: "#produtos" },
    { label: "História", href: "#historia" },
    { label: "Onde Encontrar", href: "#onde-encontrar" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of header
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
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? "bg-white/90 blur-backdrop border-b border-mafrim-green/5 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            {/* Elegant minimalist stylized logo symbol (Brazilian leaf style) */}
            <svg
              className="w-6 h-6 text-mafrim-green transition-transform duration-500 group-hover:rotate-12"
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
            <span className="font-display font-extrabold text-xl md:text-2xl tracking-widest text-mafrim-green uppercase">
              MAFRIM
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-display font-semibold text-sm tracking-wide text-mafrim-green/80 hover:text-mafrim-green transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-mafrim-yellow hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenOrderModal}
              className="px-6 py-2.5 bg-mafrim-green hover:bg-mafrim-green/90 text-white rounded-full font-display font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-mafrim-yellow" />
              <span>Pedir agora</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={onOpenOrderModal}
              className="p-2.5 bg-mafrim-green text-white rounded-full transition-transform duration-300 cursor-pointer"
              aria-label="Pedir"
            >
              <ShoppingBag className="w-4 h-4 text-mafrim-yellow" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-mafrim-green rounded-full hover:bg-mafrim-green/5 transition-colors cursor-pointer"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] bg-white border-b border-mafrim-green/10 shadow-lg z-30 md:hidden flex flex-col p-6 space-y-4"
          >
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-display font-bold text-lg text-mafrim-green py-2 border-b border-mafrim-green/5 flex justify-between items-center"
              >
                <span>{item.label}</span>
                <span className="text-mafrim-yellow font-serif">→</span>
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenOrderModal();
              }}
              className="w-full mt-4 py-4 bg-mafrim-green text-white rounded-full font-display font-bold tracking-wider uppercase text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-mafrim-yellow" />
              <span>Pedir Mafrim</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
