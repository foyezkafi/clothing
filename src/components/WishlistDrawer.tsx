import React from 'react';
import { Product } from '../types';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onBuyNow,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white border-l border-zinc-200 text-black h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
          <div className="flex items-center gap-2">
            <Heart size={20} className="text-black fill-black" />
            <h2 className="text-lg font-extrabold uppercase tracking-wider text-black">
              MY WISHLIST ({wishlistProducts.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-500 hover:text-black rounded-full hover:bg-zinc-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {wishlistProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
              <div className="w-16 h-16 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-400">
                <Heart size={28} />
              </div>
              <p className="text-base font-bold text-black">Your wishlist is empty</p>
              <p className="text-xs text-zinc-500 max-w-xs">
                Save your favorite Panjabis and outfits to easily purchase them later.
              </p>
            </div>
          ) : (
            wishlistProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white border border-zinc-200 rounded-xl p-3 flex gap-3 items-center shadow-sm"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-16 h-20 object-cover rounded-lg bg-zinc-100 shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="font-bold text-xs text-black line-clamp-1">{p.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-black">
                      ৳{p.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => {
                        onBuyNow(p);
                        onClose();
                      }}
                      className="bg-black text-white font-extrabold text-[11px] px-3 py-1.5 rounded-md uppercase hover:bg-zinc-800 transition-colors"
                    >
                      Buy Now
                    </button>
                    <button
                      onClick={() => onAddToCart(p)}
                      className="bg-zinc-100 border border-zinc-300 text-black font-bold text-[11px] px-2.5 py-1.5 rounded-md hover:bg-zinc-200 transition-colors flex items-center gap-1"
                    >
                      <ShoppingBag size={12} />
                      <span>Add</span>
                    </button>
                    <button
                      onClick={() => onRemoveFromWishlist(p)}
                      className="text-zinc-400 hover:text-red-600 p-1.5 ml-auto"
                      title="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
