import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import zenLogoImg from '../assets/images/zen_brand_logo_1785520275254.jpg';

interface FooterProps {
  onNavigateToShop: () => void;
  onOpenAbout: () => void;
  onSelectCategory: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateToShop,
  onOpenAbout,
  onSelectCategory,
}) => {
  return (
    <footer className="bg-white text-black border-t border-zinc-200 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          
          {/* Column 1: Brand Logo & About text */}
          <div className="space-y-4">
            {/* Logo Header */}
            <div className="flex items-center gap-3">
              <img
                src={zenLogoImg}
                alt="ZEN Logo"
                className="w-9 h-9 object-cover rounded shadow-sm border border-zinc-200"
              />
              <span className="font-extrabold text-xl tracking-widest text-black uppercase">
                ZEN
              </span>
            </div>

            {/* Brand Bio */}
            <p className="text-xs text-zinc-600 leading-relaxed pr-2 font-normal">
              ZEN is a premium lifestyle brand based in Bangladesh, dedicated to bringing the finest quality Men's ethnic and casual wear to your wardrobe.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 hover:border-black hover:bg-black hover:text-white text-black flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 hover:border-black hover:bg-black hover:text-white text-black flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 hover:border-black hover:bg-black hover:text-white text-black flex items-center justify-center transition-colors text-xs font-bold"
                title="TikTok"
              >
                d
              </a>
            </div>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-black">
              QUICK LINKS
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-600 font-medium">
              <li>
                <button
                  onClick={onNavigateToShop}
                  className="hover:text-black transition-colors"
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAbout}
                  className="hover:text-black transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('Panjabi')}
                  className="hover:text-black transition-colors"
                >
                  Panjabi Collection
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAbout}
                  className="hover:text-black transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: CUSTOMER CARE */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-black">
              CUSTOMER CARE
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-600 font-medium">
              <li>
                <a href="#shipping" onClick={(e) => { e.preventDefault(); alert('Shipping Policy: We offer nationwide delivery within 2-4 business days across Bangladesh.'); }} className="hover:text-black transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#refund" onClick={(e) => { e.preventDefault(); alert('Return & Refund: Easy 7-day hassle free replacement for size or quality adjustments.'); }} className="hover:text-black transition-colors">
                  Return & Refund
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service: All garments crafted under strict quality control standards.'); }} className="hover:text-black transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: Your personal information is encrypted and protected.'); }} className="hover:text-black transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: STORE LOCATION */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-black">
              STORE LOCATION
            </h3>
            <ul className="space-y-3 text-xs text-zinc-600 font-normal">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-zinc-700 shrink-0 mt-0.5" />
                <span>Head Office: House-12, Road-2, Block-C, Banasree, Dhaka-1219, Bangladesh.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-zinc-700 shrink-0" />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-zinc-700 shrink-0" />
                <span>info@zenbrand.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Sub-Footer Copyright Line */}
        <div className="border-t border-zinc-200 pt-6 text-[11px] font-semibold text-zinc-500 uppercase tracking-widest text-center sm:text-left">
          © 2026 ZEN. ALL RIGHTS RESERVED.
        </div>

      </div>
    </footer>
  );
};
