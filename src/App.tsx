import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Banner } from './components/Banner';
import { CategorySection } from './components/CategorySection';
import { TrendingProducts } from './components/TrendingProducts';
import { AllProducts } from './components/AllProducts';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { BuyNowModal } from './components/BuyNowModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AuthModal } from './components/AuthModal';
import { AboutModal } from './components/AboutModal';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { PRODUCTS } from './data/products';
import { Product, CartItem, OrderConfirmation } from './types';
import { Check } from 'lucide-react';

export default function App() {
  // State management
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Wishlist state
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Modals state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  
  // Selected product for Buy Now / Details
  const [buyNowProduct, setBuyNowProduct] = useState<Product | null>(null);
  const [isBuyNowOpen, setIsBuyNowOpen] = useState(false);

  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Cart actions
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: 1,
          selectedSize: product.sizes[0] || 'L',
          selectedColor: product.colors[0] || 'Black',
        },
      ];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Wishlist actions
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
        showToast(`Removed from wishlist`);
      } else {
        next.add(product.id);
        showToast(`Saved to wishlist`);
      }
      return next;
    });
  };

  // Buy Now Trigger
  const handleBuyNow = (product: Product) => {
    setBuyNowProduct(product);
    setIsBuyNowOpen(true);
  };

  const handleSelectProduct = (product: Product) => {
    setDetailProduct(product);
    setIsDetailOpen(true);
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.has(p.id));
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavigateToShop = () => {
    setSelectedCategory('All');
    const el = document.getElementById('shop-all');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white font-sans antialiased">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-black text-white font-extrabold text-xs px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-zinc-800 animate-bounce">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Navbar */}
      <Navbar
        wishlistCount={wishlistIds.size}
        cartCount={cartCount}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        products={PRODUCTS}
        onSelectProduct={handleSelectProduct}
        onNavigateToShop={handleNavigateToShop}
      />

      {/* 2. Banner */}
      <Banner onShopClick={handleNavigateToShop} />

      {/* 3. Category Section */}
      <CategorySection
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          handleNavigateToShop();
        }}
      />

      {/* 4. Trending Products (4 cards grid desktop, 1 card mobile) */}
      <TrendingProducts
        products={PRODUCTS}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onSelectProduct={handleSelectProduct}
      />

      {/* 5. All Products Section */}
      <AllProducts
        products={PRODUCTS}
        wishlistIds={wishlistIds}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onSelectProduct={handleSelectProduct}
      />

      {/* 7. Newsletter Section */}
      <Newsletter />

      {/* 9. Footer (Exact image layout) */}
      <Footer
        onNavigateToShop={handleNavigateToShop}
        onOpenAbout={() => setIsAboutOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          handleNavigateToShop();
        }}
      />

      {/* 8. Buy Now Checkout Order Modal */}
      <BuyNowModal
        product={buyNowProduct}
        isOpen={isBuyNowOpen}
        onClose={() => setIsBuyNowOpen(false)}
        onOrderComplete={(confirmation) => {
          showToast(`Order ${confirmation.orderId} placed successfully!`);
        }}
      />

      {/* Cart Side Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={(product) => handleBuyNow(product)}
      />

      {/* Wishlist Side Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* About Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* Product Details Inspection Modal */}
      <ProductDetailsModal
        product={detailProduct}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        isInWishlist={detailProduct ? wishlistIds.has(detailProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

    </div>
  );
}
