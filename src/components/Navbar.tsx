import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, ArrowRight } from 'lucide-react';
import { Product } from '../types';

import zenLogoImg from '../assets/images/zen_brand_logo_1785520275254.jpg';

interface NavbarProps {
  wishlistCount: number;
  cartCount: number;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenAbout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigateToShop: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
  onOpenAuth,
  onOpenAbout,
  searchQuery,
  setSearchQuery,
  products,
  onSelectProduct,
  onNavigateToShop,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchResults = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white text-black border-b border-zinc-200 backdrop-blur-md bg-opacity-95 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Left: Brand Logo */}
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToShop(); }} className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <img
              src={zenLogoImg}
              alt="ZEN Logo"
              className="w-8 h-8 sm:w-10 sm:h-10 object-cover rounded-md shadow-sm border border-zinc-200 group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-2xl tracking-widest text-black leading-none">
                ZEN
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] text-zinc-500 uppercase font-semibold">
                ATTIRĒ
              </span>
            </div>
          </a>

          {/* Right: Modern Header Actions Matching Image 2 */}
          <div className="flex items-center gap-2 sm:gap-4 md:gap-6 shrink-0">
            
            {/* 1. Shopping Bag Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-1.5 text-black hover:opacity-75 transition-opacity"
              title="Shopping Cart"
              aria-label="Cart"
            >
              <ShoppingBag size={20} className="sm:w-[22px] sm:h-[22px]" strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-black text-white font-bold text-[9px] sm:text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* 2. User / Profile Icon */}
            <button
              onClick={onOpenAuth}
              className="p-1.5 text-black hover:opacity-75 transition-opacity"
              title="Account"
              aria-label="Account"
            >
              <User size={20} className="sm:w-[22px] sm:h-[22px]" strokeWidth={1.8} />
            </button>

            {/* 3. Search Toggle Icon */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-1.5 text-black hover:opacity-75 transition-opacity"
              title="Search"
              aria-label="Search"
            >
              <Search size={20} className="sm:w-[22px] sm:h-[22px]" strokeWidth={1.8} />
            </button>

            {/* 4. Menu Icon + "MENU" Label */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-1 p-1.5 text-black hover:opacity-75 transition-opacity font-bold text-xs uppercase tracking-wider"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={20} className="sm:w-[22px] sm:h-[22px]" strokeWidth={1.8} /> : <Menu size={20} className="sm:w-[22px] sm:h-[22px]" strokeWidth={1.8} />}
              <span className="font-extrabold tracking-widest text-[11px] sm:text-xs hidden xs:inline">MENU</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar Overlay */}
        {isSearchOpen && (
          <div className="pb-4 pt-1 animate-fadeIn">
            <div className="relative max-w-xl mx-auto">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Panjabi, Shirts, Collections..."
                className="w-full bg-zinc-100 text-black placeholder-zinc-500 text-sm rounded-full pl-10 pr-10 py-2.5 border border-zinc-300 focus:outline-none focus:border-black transition-all"
              />
              <Search className="absolute left-3.5 top-3 text-zinc-500" size={18} />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3 text-xs text-zinc-500 hover:text-black font-bold"
                >
                  Clear
                </button>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-3.5 top-3 text-zinc-400 hover:text-black"
                >
                  <X size={16} />
                </button>
              )}

              {/* Live Search Results */}
              {searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-zinc-200 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="p-2 border-b border-zinc-200 text-xs text-zinc-500 font-semibold uppercase tracking-wider bg-zinc-50">
                    Search Results ({searchResults.length})
                  </div>
                  {searchResults.length > 0 ? (
                    <div className="max-h-80 overflow-y-auto divide-y divide-zinc-100">
                      {searchResults.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            onSelectProduct(p);
                            setSearchQuery('');
                            setIsSearchOpen(false);
                          }}
                          className="w-full flex items-center gap-3 p-2.5 text-left hover:bg-zinc-50 transition-colors"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-12 h-12 object-cover rounded-md bg-zinc-100"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-black truncate">{p.name}</p>
                            <p className="text-xs text-zinc-500">{p.category}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-bold text-black">৳{p.price.toLocaleString()}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-sm text-zinc-500">
                      No products found matching "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Menu Overlay Drawer when MENU is clicked */}
      {isMobileMenuOpen && (
        <div className="bg-white border-t border-zinc-200 p-6 space-y-4 shadow-xl animate-fadeIn">
          <div className="max-w-md mx-auto space-y-3">
            <button
              onClick={() => {
                onNavigateToShop();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left font-bold text-zinc-900 hover:text-black py-2.5 text-base border-b border-zinc-100 flex justify-between items-center"
            >
              <span>Shop Collection</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => {
                onOpenWishlist();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left font-bold text-zinc-900 hover:text-black py-2.5 text-base border-b border-zinc-100 flex justify-between items-center"
            >
              <span>My Wishlist ({wishlistCount})</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => {
                onOpenAbout();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left font-bold text-zinc-900 hover:text-black py-2.5 text-base border-b border-zinc-100 flex justify-between items-center"
            >
              <span>About ZEN</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => {
                onOpenAuth();
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-black text-white mt-2 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-center"
            >
              My Account / Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
