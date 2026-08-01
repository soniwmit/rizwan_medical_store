import React, { useState, useEffect } from 'react';
import { PhoneCall, MessageCircle, ArrowUp, ShoppingBag } from 'lucide-react';

interface FloatingButtonsProps {
  onOpenOrderModal: () => void;
}

export const FloatingButtons: React.FC<FloatingButtonsProps> = ({ onOpenOrderModal }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppDirect = () => {
    const text = 'Hello Rizwan Medical Store, I need medicines. Please assist me.';
    window.open(`https://wa.me/916200908743?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      {/* Right Side Floating Action Buttons */}
      <div className="fixed right-4 bottom-20 md:bottom-6 z-40 flex flex-col gap-3 items-end pointer-events-auto">
        
        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="w-11 h-11 rounded-full bg-slate-800/90 hover:bg-slate-900 text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-all transform hover:scale-110 active:scale-95"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Call Button */}
        <a
          href="tel:6200908743"
          aria-label="Call Store"
          className="w-12 h-12 rounded-full bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center shadow-xl transition-all transform hover:scale-110 active:scale-95 group relative"
        >
          <PhoneCall className="w-5 h-5" />
          <span className="absolute right-14 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            Call +91 6200908743
          </span>
        </a>

        {/* WhatsApp Button with Pulsing Ring */}
        <button
          onClick={handleWhatsAppDirect}
          aria-label="WhatsApp Medicine Order"
          className="relative w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 active:scale-95 group"
        >
          <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping pointer-events-none" />
          <MessageCircle className="w-7 h-7 fill-white stroke-none relative z-10" />
          <span className="absolute right-16 whitespace-nowrap bg-emerald-950 text-emerald-200 text-xs font-bold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
            Order Medicine on WhatsApp
          </span>
        </button>
      </div>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-2.5 flex items-center gap-2 shadow-2xl">
        <a
          href="tel:6200908743"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-md"
        >
          <PhoneCall className="w-4 h-4 text-[#0A8F6A]" /> Call Now
        </a>

        <button
          onClick={onOpenOrderModal}
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#0A8F6A] text-white text-xs font-bold shadow-md"
        >
          <ShoppingBag className="w-4 h-4" /> WhatsApp Order
        </button>
      </div>
    </>
  );
};
