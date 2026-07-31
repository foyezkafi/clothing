import React from 'react';
import { CartItem, Product } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (product: Product) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white border-l border-zinc-200 text-black h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-black" />
            <h2 className="text-lg font-extrabold uppercase tracking-wider text-black">
              SHOPPING CART ({cartItems.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-500 hover:text-black rounded-full hover:bg-zinc-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
              <div className="w-16 h-16 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-400">
                <ShoppingBag size={28} />
              </div>
              <p className="text-base font-bold text-black">Your cart is empty</p>
              <p className="text-xs text-zinc-500 max-w-xs">
                Browse our collection of premium ethnic panjabis and casual wear to add items.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-white border border-zinc-200 rounded-xl p-3 flex gap-3 items-center shadow-sm"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-20 object-cover rounded-lg bg-zinc-100 shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="font-bold text-xs text-black line-clamp-1">
                    {item.product.name}
                  </h3>
                  <div className="text-[11px] text-zinc-500">
                    Size: <span className="text-black font-bold">{item.selectedSize}</span> | Color: <span className="text-black font-bold">{item.selectedColor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-black">
                      ৳{item.product.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center bg-zinc-100 border border-zinc-300 rounded px-2 py-0.5">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                        }
                        className="text-zinc-600 hover:text-black px-1 font-bold text-xs"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-black px-2">{item.quantity}</span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="text-zinc-600 hover:text-black px-1 font-bold text-xs"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-zinc-400 hover:text-red-600 p-1"
                      title="Remove Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Bar */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-zinc-200 bg-zinc-50 space-y-3">
            <div className="flex justify-between items-baseline text-sm">
              <span className="text-zinc-600 font-semibold uppercase">Subtotal</span>
              <span className="text-lg font-black text-black">
                ৳{subtotal.toLocaleString()}
              </span>
            </div>
            <p className="text-[10px] text-zinc-500">
              Taxes and nationwide delivery fee calculated at checkout.
            </p>

            <button
              onClick={() => {
                onCheckout(cartItems[0].product);
                onClose();
              }}
              className="w-full bg-black text-white font-extrabold text-xs py-3.5 rounded-xl uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
