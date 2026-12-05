import { useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { CartDrawer } from './components/CartDrawer';
import { ContactSection } from './components/ContactSection';
import { FeaturedMenu } from './components/FeaturedMenu';
import { Footer } from './components/Footer';
import { FullMenu } from './components/FullMenu';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OffersSection } from './components/OffersSection';
import { ProductModal } from './components/ProductModal';
import { CartItem, MenuItem } from './types/menu';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (newEntry: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.cartKey === newEntry.cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === newEntry.cartKey
            ? { ...entry, quantity: entry.quantity + newEntry.quantity }
            : entry
        );
      }
      return [...prev, newEntry];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const handleClearCart = () => setCart([]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <Hero onOrderNow={() => setCartOpen(true)} />
        <FeaturedMenu onSelectProduct={setSelectedProduct} />
        <FullMenu onSelectProduct={setSelectedProduct} />
        <BrandStory />
        <OffersSection />
        <ContactSection />
      </main>

      <Footer />

      <ProductModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={handleClearCart}
      />
    </div>
  );
}
