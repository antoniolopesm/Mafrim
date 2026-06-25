import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, ShoppingBag, Send } from "lucide-react";
import { PRODUCTS, Product } from "../data";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProductId?: string;
}

export default function OrderModal({ isOpen, onClose, selectedProductId }: OrderModalProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product>(
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0]
  );
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [comments, setComments] = useState("");

  const handleProductChange = (prod: Product) => {
    setSelectedProduct(prod);
    setSelectedToppings([]);
  };

  const toggleTopping = (topping: string) => {
    if (selectedToppings.includes(topping)) {
      setSelectedToppings(selectedToppings.filter((t) => t !== topping));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    const toppingsList = selectedToppings.length > 0 
      ? selectedToppings.join(", ") 
      : "Sem adicionais";
    
    const message = `Olá Mafrim! Gostaria de fazer um pedido premium:
*Produto*: ${selectedProduct.name} (${selectedProduct.size})
*Adicionais*: ${toppingsList}
${name ? `*Nome*: ${name}` : ""}
${comments ? `*Observações*: ${comments}` : ""}
_Enviado através do site Mafrim_`;

    const encodedMessage = encodeURIComponent(message);
    // Real-world premium action - direct WhatsApp link
    window.open(`https://wa.me/5511999999999?text=${encodedMessage}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-xl bg-mafrim-cream shadow-2xl z-50 flex flex-col overflow-hidden text-mafrim-green"
          >
            {/* Header */}
            <div className="p-6 border-b border-mafrim-green/10 flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-mafrim-yellow fill-mafrim-yellow" />
                <h3 className="font-display text-xl font-bold tracking-tight">Experiência Mafrim</h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-mafrim-lightgreen/50 transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Content */}
            <form onSubmit={handleSendOrder} className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
              
              {/* Product Select */}
              <div className="space-y-3">
                <label className="text-xs font-display font-semibold uppercase tracking-wider text-mafrim-green/60">
                  1. Escolha sua Base Gelada
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {PRODUCTS.map((prod) => {
                    const isSelected = selectedProduct.id === prod.id;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => handleProductChange(prod)}
                        className={`p-4 rounded-xl border text-left transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                          isSelected
                            ? "border-mafrim-green bg-white shadow-md"
                            : "border-mafrim-green/10 bg-white/50 hover:border-mafrim-green/30"
                        }`}
                      >
                        <div className="flex flex-col h-full justify-between">
                          <div>
                            <span className="text-[10px] font-display uppercase tracking-widest text-mafrim-green/50">
                              {prod.size}
                            </span>
                            <h4 className="font-display font-bold text-base mt-0.5">{prod.name}</h4>
                          </div>
                          
                          {/* Indicator */}
                          <div className="mt-4 flex items-center justify-between">
                            <span className="text-xs font-mono text-mafrim-green/60">{prod.temp}</span>
                            {isSelected ? (
                              <span className="bg-mafrim-green text-white p-1 rounded-full">
                                <Check className="w-3 h-3" />
                              </span>
                            ) : (
                              <span className="w-5 h-5 rounded-full border border-mafrim-green/20 group-hover:border-mafrim-green/40 transition-colors" />
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Toppings / Customization */}
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-display font-semibold uppercase tracking-wider text-mafrim-green/60">
                    2. Monte seu Ritual (Toppings)
                  </label>
                  <span className="text-xs text-mafrim-green/50">Selecione quantos desejar</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.toppingsSuggested.map((topping) => {
                    const isSelected = selectedToppings.includes(topping);
                    return (
                      <button
                        key={topping}
                        type="button"
                        onClick={() => toggleTopping(topping)}
                        className={`px-4 py-2.5 rounded-full border text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          isSelected
                            ? "bg-mafrim-green text-white border-mafrim-green shadow-sm"
                            : "bg-white text-mafrim-green border-mafrim-green/10 hover:border-mafrim-green/30"
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 text-mafrim-yellow" />}
                        <span>{topping}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Visualizer of the cup */}
              <div className="bg-white rounded-2xl p-5 border border-mafrim-green/10 space-y-4 shadow-sm relative overflow-hidden">
                {/* Visual Accent */}
                <div className="absolute right-[-40px] bottom-[-40px] w-32 h-32 bg-mafrim-yellow/10 rounded-full blur-2xl" />
                
                <h4 className="font-display text-sm font-bold tracking-tight border-b border-mafrim-green/10 pb-2 flex justify-between">
                  <span>Visualização do Pedido</span>
                  <span className="text-xs font-mono text-mafrim-green/50 uppercase">Mafrim Lab</span>
                </h4>

                <div className="flex gap-4 items-center">
                  {/* Miniature Cup Visualizer */}
                  <div className="w-16 h-24 bg-mafrim-purple rounded-t-lg rounded-b-2xl relative overflow-hidden border border-mafrim-green/20 flex flex-col justify-end p-2 shrink-0">
                    {/* Creamy layers representing toppings */}
                    <div className="absolute inset-x-0 bottom-0 top-1/4 bg-mafrim-purple/90" />
                    {selectedToppings.length > 0 && (
                      <div className="absolute inset-x-0 top-0 h-1/4 bg-mafrim-yellow/70 flex items-center justify-center">
                        <span className="text-[7px] text-mafrim-green font-bold uppercase tracking-wider">TOPPED</span>
                      </div>
                    )}
                    
                    {/* Tiny Brand name on cup */}
                    <div className="relative text-[8px] text-white/50 font-display font-extrabold tracking-widest text-center mb-4">
                      MAFRIM
                    </div>
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <p className="text-sm font-display font-bold">{selectedProduct.name}</p>
                    <p className="text-xs text-mafrim-green/70">Tamanho: <span className="font-semibold text-mafrim-green">{selectedProduct.size}</span></p>
                    <div className="flex flex-wrap gap-1">
                      {selectedToppings.length === 0 ? (
                        <span className="text-xs text-mafrim-green/40 italic">Nenhum adicional selecionado ainda.</span>
                      ) : (
                        selectedToppings.map((t) => (
                          <span key={t} className="text-[10px] bg-mafrim-lightgreen px-2 py-0.5 rounded text-mafrim-green font-medium">
                            {t}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Info */}
              <div className="space-y-4">
                <label className="text-xs font-display font-semibold uppercase tracking-wider text-mafrim-green/60 block">
                  3. Identificação e Observações
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-mafrim-green/10 focus:border-mafrim-green focus:outline-none transition-all text-sm"
                  />
                  <textarea
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Quer trocar a banana por morango? Adicionar granola extra? Escreva aqui..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-mafrim-green/10 focus:border-mafrim-green focus:outline-none transition-all text-sm resize-none"
                  />
                </div>
              </div>

            </form>

            {/* Sticky Action Footer */}
            <div className="absolute bottom-0 inset-x-0 p-6 bg-white border-t border-mafrim-green/10 flex flex-col gap-3">
              <button
                type="submit"
                onClick={handleSendOrder}
                className="w-full py-4 px-6 bg-mafrim-green hover:bg-mafrim-green/90 text-white rounded-full font-display font-bold tracking-wide flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <Send className="w-4 h-4 text-mafrim-yellow transition-transform group-hover:translate-x-1" />
                <span>Pedir pelo WhatsApp</span>
              </button>
              <p className="text-[10px] text-center text-mafrim-green/40 font-mono">
                Você será redirecionado para concluir seu pedido.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
