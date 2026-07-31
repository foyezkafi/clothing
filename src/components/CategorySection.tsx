import React from 'react';
import { CATEGORIES } from '../data/products';

interface CategorySectionProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CATEGORY_IMAGES: Record<string, string> = {
  All: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
  Panjabi: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
  'Casual Shirts': 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800',
  'Ethnic Wear': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
  'Pants & Trousers': 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800',
  Outerwear: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
  Footwear: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800',
};

export const CategorySection: React.FC<CategorySectionProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  // Filter out 'All' for the main visual grid cards, but keep a button for 'All'
  const visualCategories = CATEGORIES.filter((c) => c !== 'All');

  return (
    <section className="py-6 sm:py-10 bg-white border-b border-zinc-200 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header matching image: —— FEATURED CATEGORIES —— */}
        <div className="flex items-center justify-center my-6 sm:my-8 gap-3 sm:gap-6">
          <div className="h-[2px] w-10 sm:w-16 bg-black" />
          <h2 className="text-lg sm:text-2xl font-black text-black tracking-widest uppercase text-center">
            FEATURED CATEGORIES
          </h2>
          <div className="h-[2px] w-10 sm:w-16 bg-black" />
        </div>

        {/* All Products Reset Filter Pill if a category is selected */}
        {selectedCategory !== 'All' && (
          <div className="text-center mb-6">
            <button
              onClick={() => onSelectCategory('All')}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
            >
              <span>Showing: {selectedCategory}</span>
              <span className="text-zinc-400 hover:text-white font-extrabold ml-1">✕ Clear Filter</span>
            </button>
          </div>
        )}

        {/* 4 Portrait Columns Category Grid matching user image layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {visualCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const bgImage = CATEGORY_IMAGES[cat] || CATEGORY_IMAGES['All'];

            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`relative group overflow-hidden aspect-[3/4] w-full rounded-none flex flex-col justify-end p-4 text-center cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? 'ring-4 ring-black ring-offset-2'
                    : 'hover:opacity-95'
                }`}
              >
                {/* Background Image */}
                <img
                  src={bgImage}
                  alt={cat}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Subtle gradient overlay for text readability at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Category Title matching the image font style */}
                <div className="relative z-10 w-full pb-1 text-center">
                  <span className="block text-base sm:text-lg font-bold text-white tracking-wide drop-shadow-md">
                    {cat}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

