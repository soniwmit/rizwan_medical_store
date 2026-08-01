import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cross, MapPin, PhoneCall, Mail, Clock, ShieldCheck, Heart, ExternalLink, MessageSquare } from 'lucide-react';
import { LegalModal } from './LegalModal';

interface FooterProps {
  onOpenOrderModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOrderModal }) => {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    
    let cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid')!);
    }
    
    if (!cid) return;

    let visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);

    let sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = () => {
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, "").split("/").pop();
      return segment ? segment.split('?')[0] : 'Home';
    };

    const sendInitPayload = () => {
      const payload = {
        cid: cid, 
        visitor_id: visitorId, 
        session_id: sessionId,
        page_name: getPageName(), 
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent, 
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, { 
        method: 'POST', 
        mode: 'cors', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(payload) 
      }).catch(() => {});
    };

    const sendExitPayload = () => {
      const payload = { 
        cid: cid, 
        session_id: sessionId, 
        page_name: getPageName(), 
        action: 'page_change' 
      };
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, { 
          method: 'POST', 
          mode: 'cors', 
          headers: { 'Content-Type': 'application/json' }, 
          body: JSON.stringify(payload), 
          keepalive: true 
        }).catch(() => {});
      }
    };

    sendInitPayload();

    // === IDLE TIMEOUT LOGIC FOR REACT ===
    let idleTimer: ReturnType<typeof setTimeout>;
    let isIdle = false;

    const resetIdleTimer = () => {
      if (isIdle) {
        isIdle = false;
        sendInitPayload(); // Wake up! Resume tracking
      }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isIdle = true;
        sendExitPayload(); // Inactive! Stop tracking
      }, 60000); // 60 Seconds
    };

    const activityEvents = ['mousemove', 'keydown', 'scroll', 'touchstart'];
    activityEvents.forEach(evt => document.addEventListener(evt, resetIdleTimer, { passive: true }));
    resetIdleTimer(); // Initialize idle timer
    // ====================================

    const handleLocationChange = () => {
      sendExitPayload();
      setTimeout(sendInitPayload, 100);
    };

    window.addEventListener('popstate', handleLocationChange);
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') { 
        sendExitPayload(); 
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', sendExitPayload);
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', sendExitPayload);
      activityEvents.forEach(evt => document.removeEventListener(evt, resetIdleTimer));
      clearTimeout(idleTimer);
    };
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Column 1: Business Identity */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-lg">
                  <Cross className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xl font-extrabold text-white tracking-tight">
                    Rizwan <span className="text-emerald-400">Medical</span> Store
                  </span>
                  <span className="block text-xs text-slate-400 font-medium">
                    Sigodi, Paliganj, Bihar 801110
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Your trusted medical store providing 100% genuine medicines, surgical instruments, baby care, OTC supplements, and fast WhatsApp order delivery.
              </p>

              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Licensed Retail Pharmacy & Health Depot</span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
              <ul className="space-y-2 text-xs font-medium">
                <li>
                  <Link to="/" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                    › Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                    › About Us
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                    › Services & Live Stock
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                    › Store Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                    › Contact & Map
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Info & Working Hours */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Info & Hours</h4>
              <div className="space-y-2.5 text-xs text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Chowk, Paliganj - Sigori Rd, Sigodi, Bihar 801110</span>
                </div>

                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a href="tel:6200908743" className="hover:text-white transition-colors">
                    +91 6200908743
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                  <button onClick={onOpenOrderModal} className="hover:text-white text-emerald-400 font-semibold underline">
                    WhatsApp: 6200908743
                  </button>
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-slate-200">Mon - Sat: 7:00 AM - 10:00 PM</span>
                    <span className="block font-semibold text-slate-200">Sunday: 8:00 AM - 9:00 PM</span>
                    <span className="text-[11px] text-emerald-400 font-bold">24/7 Emergency Support Available</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 4: Google Map Preview */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location Map</h4>
              <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-700 relative">
                <iframe
                  title="Rizwan Medical Store Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.311545620857!2d84.8800201!3d25.3283105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d28a3f859a8ed%3A0x8e833481df72fbc!2sSigodi%2C%20Bihar%20801110!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://maps.google.com/?q=Rizwan+Medical+Store+Sigodi+Bihar"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:underline font-semibold"
              >
                <MapPin className="w-3.5 h-3.5" /> Get Directions on Google Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Legal Links & Copyright */}
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={() => setLegalModalType('privacy')} className="hover:text-white transition-colors">
                Privacy Policy
              </button>
              <span>•</span>
              <button onClick={() => setLegalModalType('terms')} className="hover:text-white transition-colors">
                Terms of Service
              </button>
              <span>•</span>
              <button onClick={() => setLegalModalType('disclaimer')} className="hover:text-white transition-colors">
                Medical Disclaimer
              </button>
            </div>

            <div className="text-center md:text-right space-y-1">
              <p>&copy; {currentYear} Rizwan Medical Store. All rights reserved.</p>
              <p className="text-[11px] text-slate-500">
                Developed by{' '}
                <a
                  href="https://main.webmakerit.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 font-semibold hover:underline inline-flex items-center gap-1"
                >
                  WMIT <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </div>
          </div>

        </div>
      </footer>

      {/* Legal Information Modal */}
      {legalModalType && (
        <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
      )}
    </>
  );
};
