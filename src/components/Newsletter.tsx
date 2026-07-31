import React from 'react';
import { ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const Newsletter: React.FC = () => {
  return (
    <section className="py-16 bg-zinc-50 text-black border-b border-zinc-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-black leading-tight">
          PREMIUM ETHNIC & CASUAL CRAFTSMANSHIP
        </h2>

        {/* Subheading */}
        <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto leading-relaxed">
          Every ZEN garment is meticulously crafted with premium high-count cottons and tailored to offer unmatched comfort and modern elegance across Bangladesh.
        </p>

        {/* Feature Icons Row */}
        <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-3">
            <Truck size={24} className="text-black shrink-0" />
            <div>
              <p className="text-xs font-bold text-black uppercase">Nationwide Delivery</p>
              <p className="text-[11px] text-zinc-500">Fast cash on delivery</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-3">
            <ShieldCheck size={24} className="text-black shrink-0" />
            <div>
              <p className="text-xs font-bold text-black uppercase">100% Guaranteed</p>
              <p className="text-[11px] text-zinc-500">Authentic materials</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-3">
            <RefreshCw size={24} className="text-black shrink-0" />
            <div>
              <p className="text-xs font-bold text-black uppercase">7-Day Easy Return</p>
              <p className="text-[11px] text-zinc-500">Hassle free replacement</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
