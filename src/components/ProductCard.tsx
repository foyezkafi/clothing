import React from 'react';
import { Product } from '../types';
import { Heart, Maximize2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isInWishlist: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isInWishlist,
  onToggleWishlist,
  onSelectProduct,
}) => {
  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group cursor-pointer bg-white flex flex-col transition-all duration-300"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[3/4] w-full bg-zinc-100 overflow-hidden mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Quick View Expand Icon Top-Left */}
        <div className="absolute top-3 left-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white p-1.5 rounded backdrop-blur-sm">
          <Maximize2 size={16} />
        </div>

        {/* Wishlist Heart Toggle Top-Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all ${
            isInWishlist
              ? 'bg-red-600 text-white opacity-100'
              : 'bg-white/90 text-black hover:bg-black hover:text-white opacity-0 group-hover:opacity-100 shadow-sm'
          }`}
          title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart size={16} fill={isInWishlist ? 'currentColor' : 'none'} />
        </button>

        {/* Discount Tag Badge */}
        {product.discountPercent > 0 && (
          <div className="absolute bottom-3 left-3 z-10 bg-black/90 text-white font-extrabold text-[10px] px-2 py-0.5 rounded tracking-wider shadow">
            {product.discountPercent}% OFF
          </div>
        )}
      </div>

      {/* Product Info below image */}
      <div className="space-y-1 text-left px-0.5">
        <h3 className="text-sm font-extrabold text-black group-hover:text-zinc-600 transition-colors line-clamp-1 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs font-bold text-zinc-800">
          Tk {product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
    </div>
  );
};

