import React, { useState } from 'react';
import { Product } from '../types';
import { X, Heart, ShoppingBag, Star, ShieldCheck, Truck, ArrowRight } from 'lucide-react';

interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isInWishlist: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  isOpen,
  onClose,
  isInWishlist,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}) => {
  if (!isOpen || !product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'L');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Black');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white border border-zinc-200 rounded-2xl shadow-2xl text-black overflow-hidden my-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-zinc-600 hover:text-black bg-white/80 rounded-full hover:bg-zinc-100 transition-colors backdrop-blur-md border border-zinc-200"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative aspect-square md:aspect-auto bg-zinc-100 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {/* Discount Tag (Percentage only) */}
            <div className="absolute top-4 right-4 bg-black text-white font-extrabold text-xs px-3 py-1 rounded-md tracking-wider shadow-md">
              {product.discountPercent}%
            </div>
          </div>

          {/* Right: Product Specs */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5 max-h-[80vh] overflow-y-auto">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold">
                {product.category}
              </span>

              <h2 className="text-xl sm:text-2xl font-black text-black leading-tight">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 text-amber-500 text-xs font-semibold">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span>{product.rating}</span>
                <span className="text-zinc-500">({product.reviewsCount} customer reviews)</span>
              </div>

              {/* Price (Single price display) */}
              <div className="flex items-baseline gap-3 pt-1 border-t border-zinc-200">
                <span className="text-2xl font-black text-black">৳{product.price.toLocaleString()}</span>
              </div>

              {/* Description */}
              <p className="text-xs text-zinc-600 leading-relaxed pt-2">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="space-y-1.5 pt-2">
                <label className="text-xs uppercase tracking-wider text-zinc-500 font-bold block">
                  Select Size
                </label>
                <div className="flex gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                        selectedSize === s
                          ? 'bg-black text-white border-black'
                          : 'bg-zinc-100 text-zinc-700 border-zinc-200 hover:border-black'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-zinc-500 font-bold block">
                  Select Color
                </label>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${
                        selectedColor === c
                          ? 'bg-black text-white border-black'
                          : 'bg-zinc-100 text-zinc-700 border-zinc-200 hover:border-black'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-zinc-200">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onBuyNow(product);
                    onClose();
                  }}
                  className="bg-black text-white hover:bg-zinc-800 font-extrabold text-xs py-3 rounded-xl uppercase tracking-wider transition-colors flex items-center justify-center gap-1 shadow-md"
                >
                  <span>Shop Now</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={() => onAddToCart(product)}
                  className="bg-zinc-100 border border-zinc-300 hover:bg-zinc-200 text-black font-bold text-xs py-3 rounded-xl uppercase tracking-wider transition-colors flex items-center justify-center gap-1"
                >
                  <ShoppingBag size={14} />
                  <span>Add to Cart</span>
                </button>
              </div>

              <button
                onClick={() => onToggleWishlist(product)}
                className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-zinc-600 hover:text-black py-1"
              >
                <Heart size={14} fill={isInWishlist ? 'currentColor' : 'none'} className={isInWishlist ? 'text-red-500' : ''} />
                <span>{isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}</span>
              </button>

              <div className="flex items-center justify-around text-[10px] text-zinc-500 pt-2 border-t border-zinc-200">
                <span className="flex items-center gap-1">
                  <Truck size={12} /> Fast Shipping
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck size={12} /> 100% Original
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
