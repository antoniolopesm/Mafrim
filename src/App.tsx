import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Ingredients from "./components/Ingredients";
import BrandExperience from "./components/BrandExperience";
import About from "./components/About";
import WhereToFind from "./components/WhereToFind";
import Footer from "./components/Footer";
import OrderModal from "./components/OrderModal";

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>(undefined);

  const handleOpenOrderModal = (productId?: string) => {
    setSelectedProductId(productId);
    setIsOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
    setSelectedProductId(undefined);
  };

  return (
    <div className="relative min-h-screen bg-mafrim-cream selection:bg-mafrim-yellow selection:text-mafrim-green">
      {/* 1. Header Navigation */}
      <Header onOpenOrderModal={() => handleOpenOrderModal()} />

      {/* 2. Hero Presentation */}
      <Hero onOpenOrderModal={() => handleOpenOrderModal()} />

      {/* 3. Products Showcase (Apple Launch style) */}
      <Products onOpenOrderModal={(id) => handleOpenOrderModal(id)} />

      {/* 4. Ingredients Editorial Section */}
      <Ingredients />

      {/* 5. Brand Experience Lifestyle Section */}
      <BrandExperience />

      {/* 6. Brand Story Section (About) */}
      <About />

      {/* 7. Where to Find / Delivery Integrations */}
      <WhereToFind onOpenOrderModal={() => handleOpenOrderModal()} />

      {/* 8. Elegant Footer */}
      <Footer />

      {/* 9. Interactive Customized Order Builder Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={handleCloseOrderModal}
        selectedProductId={selectedProductId}
      />
    </div>
  );
}
