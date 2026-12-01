import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EtymologyAndCollab } from './components/EtymologyAndCollab';
import { SensoryStory } from './components/SensoryStory';
import { ProductCollection } from './components/ProductCollection';
import { FlavorFinder } from './components/FlavorFinder';
import { CocoaLifeStory } from './components/CocoaLifeStory';
import { TendernessCard } from './components/TendernessCard';
import { ProjectCreditsSection } from './components/ProjectCreditsSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TastingBoxDrawer, CartItem } from './components/TastingBoxDrawer';
import { RenewalAuditModal } from './components/RenewalAuditModal';
import { Product } from './data/milkaData';
import { Check, ShoppingBag, X } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    setToastMessage(`'${product.name}'이(가) 테이스팅 박스에 담겼습니다.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSecret = () => {
    const el = document.getElementById('secret');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#73589B] text-white flex flex-col font-sans selection:bg-white/25 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar
        onOpenAudit={() => setIsAuditOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartCount}
      />

      {/* 2. Main Landing Page Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
          onOpenMeltingModal={scrollToSecret}
        />

        {/* Brand Etymology (MILCH + KAKAO) & Global Collaborations */}
        <EtymologyAndCollab
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
        />

        {/* Sensory Brand Story & 32°C Thermal Conching */}
        <SensoryStory />

        {/* Curated Product Lineup */}
        <ProductCollection
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
          cartProductIds={cartItems.map(item => item.product.id)}
        />

        {/* Interactive 3-Step Flavor Matcher */}
        <FlavorFinder
          onAddToCart={handleAddToCart}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        {/* Dedicated Cocoa Life Sustainability Section */}
        <CocoaLifeStory />

        {/* Brand Movement: Send Tenderness Postcard */}
        <TendernessCard />

        {/* Unofficial Disclaimer, Human vs AI Roles & Sources */}
        <ProjectCreditsSection />
      </main>

      {/* 3. Footer */}
      <Footer onOpenAudit={() => setIsAuditOpen(true)} />

      {/* 4. Modals and Slide-Over Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <TastingBoxDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <RenewalAuditModal
        isOpen={isAuditOpen}
        onClose={() => setIsAuditOpen(false)}
      />

      {/* Subtle Toast Notification when item is added */}
      {toastMessage && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 bg-[#3F295B] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-white/20 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-medium">{toastMessage}</span>
          <button
            onClick={() => {
              setIsCartOpen(true);
              setToastMessage(null);
            }}
            className="text-xs text-[#E1D4F7] hover:text-white font-semibold underline underline-offset-2 ml-1 cursor-pointer"
          >
            박스 열기
          </button>
          <button
            onClick={() => setToastMessage(null)}
            className="text-white/60 hover:text-white ml-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
