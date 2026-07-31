import React from 'react';
import { X, Award, Sparkles, MapPin, Phone, Mail } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-zinc-200 rounded-2xl shadow-2xl text-black overflow-hidden p-6 sm:p-8 my-6 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black text-white font-black text-xl rounded flex items-center justify-center">
              Z
            </div>
            <div>
              <h2 className="font-extrabold text-2xl tracking-widest text-black uppercase leading-none">
                ABOUT ZEN
              </h2>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                PREMIUM LIFESTYLE ATTIRĒ
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-500 hover:text-black rounded-full hover:bg-zinc-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-6 text-sm leading-relaxed text-zinc-700">
          <p>
            <strong className="text-black">ZEN</strong> is a premium lifestyle brand based in Bangladesh, dedicated to bringing the finest quality Men's ethnic and casual wear to your wardrobe. Our design methodology pairs timeless heritage craftsmanship with contemporary minimalist aesthetics.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-black font-bold">
                <Award size={18} />
                <span>Heritage Panjabi Craft</span>
              </div>
              <p className="text-xs text-zinc-600">
                Woven from high-count Egyptian and Pima combed cottons with hand-finished collar embroidery and custom metallic snaps.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-black font-bold">
                <Sparkles size={18} />
                <span>Modern Streetwear</span>
              </div>
              <p className="text-xs text-zinc-600">
                Heavyweight organic tees, Oxford shirts, and structured chinos tailored for clean silhouettes and daily wearability.
              </p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              HEADQUARTERS & CONTACT
            </h4>
            <div className="space-y-2 text-xs text-zinc-600">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-black shrink-0 mt-0.5" />
                <span>Head Office: House-12, Road-2, Block-C, Banasree, Dhaka-1219, Bangladesh.</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={15} className="text-black shrink-0" />
                <span>+880 1234 567890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-black shrink-0" />
                <span>info@zenbrand.com</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-black text-white font-extrabold text-xs py-3 rounded-xl uppercase tracking-wider hover:bg-zinc-800 transition-colors"
        >
          CLOSE
        </button>
      </div>
    </div>
  );
};
