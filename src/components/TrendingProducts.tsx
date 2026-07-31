import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface TrendingProductsProps {
  products: Product[];
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const TrendingProducts: React.FC<TrendingProductsProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
}) => {
  // Get 4 trending products
  const trendingItems = products.filter((p) => p.isTrending).slice(0, 4);

  return (
    <section id="trending" className="py-16 bg-white text-black border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-center my-6 sm:my-8 gap-3 sm:gap-6">
          <div className="h-[2px] w-10 sm:w-16 bg-black" />
          <h2 className="text-lg sm:text-2xl font-black text-black tracking-widest uppercase text-center">
            TRENDING PRODUCTS
          </h2>
          <div className="h-[2px] w-10 sm:w-16 bg-black" />
        </div>

        {/* 4 Cards Grid (Desktop 4 per row, Mobile 1 per row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isInWishlist={wishlistIds.has(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
