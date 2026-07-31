import React from 'react';
import heroBannerImg from '../assets/images/fashion_hero_banner_1785434584308.jpg';

interface BannerProps {
  onShopClick: () => void;
}

export const Banner: React.FC<BannerProps> = ({ onShopClick }) => {
  return (
    <section className="relative w-full bg-[#e3e1de] text-black overflow-hidden border-b border-zinc-300">
      
      {/* Banner Container matching Image Layout */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div 
          onClick={onShopClick}
          className="relative cursor-pointer group rounded-xl overflow-hidden shadow-sm border border-zinc-300 bg-[#e3e1de] transition-transform duration-300 hover:shadow-md"
        >
          {/* Main Generated High-Res Fashion Banner */}
          <img
            src={heroBannerImg}
            alt="NEW COLLECTION - FASHION FOR EVERY YOU"
            className="w-full max-h-[260px] sm:max-h-[340px] md:max-h-[380px] object-cover rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

