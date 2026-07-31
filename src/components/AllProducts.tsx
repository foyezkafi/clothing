import React, { useMemo } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { CATEGORIES } from '../data/products';

interface AllProductsProps {
  products: Product[];
  wishlistIds: Set<string>;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const AllProducts: React.FC<AllProductsProps> = ({
  products,
  wishlistIds,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
}) => {
  // Filter products by category and search
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <section id="shop-all" className="py-16 bg-white text-black border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-center my-6 sm:my-8 gap-3 sm:gap-6">
          <div className="h-[2px] w-10 sm:w-16 bg-black" />
          <h2 className="text-lg sm:text-2xl font-black text-black tracking-widest uppercase text-center">
            EXPLORE ALL PRODUCTS
          </h2>
          <div className="h-[2px] w-10 sm:w-16 bg-black" />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap pb-4 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-black text-white shadow-md'
                  : 'bg-zinc-100 text-zinc-700 border border-zinc-200 hover:border-black hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid (Desktop 4 per row, Mobile 1 per row) */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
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
        ) : (
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-12 text-center max-w-md mx-auto my-8 space-y-3">
            <p className="text-lg font-bold text-black">No products found</p>
            <p className="text-xs text-zinc-500">
              Try adjusting your category filter or search query.
            </p>
            <button
              onClick={() => onSelectCategory('All')}
              className="mt-2 bg-black text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-zinc-800"
            >
              Reset Category
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
