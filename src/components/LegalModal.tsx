import React from 'react';
import { X, ShieldAlert, FileText, Lock } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'disclaimer';
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const getContent = () => {
    switch (type) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          icon: <Lock className="w-5 h-5 text-emerald-600" />,
          body: (
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong>Rizwan Medical Store</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects patient and customer privacy. This Privacy Policy outlines how information collected through our website and WhatsApp ordering services is handled.
              </p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">1. Information Collection</h4>
              <p>
                When you place a medicine order or inquiry, we collect your name, phone number, address, and uploaded prescription images purely for order fulfillment and delivery.
              </p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">2. Prescription Confidentiality</h4>
              <p>
                Doctor prescriptions uploaded through our website or sent via WhatsApp are handled strictly by registered pharmacist personnel in compliance with Indian Drug Regulations.
              </p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">3. Data Security</h4>
              <p>
                We do not sell, rent, or lease customer details to any third-party advertisers. All customer order communications are encrypted via WhatsApp standard protocols.
              </p>
            </div>
          ),
        };
      case 'terms':
        return {
          title: 'Terms of Service',
          icon: <FileText className="w-5 h-5 text-emerald-600" />,
          body: (
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                By using the <strong>Rizwan Medical Store</strong> website and ordering platform, you agree to these terms:
              </p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">1. Prescription Requirement</h4>
              <p>
                Schedule H and H1 prescription drugs require a valid prescription issued by a registered medical doctor in India before dispatch.
              </p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">2. Pricing & Availability</h4>
              <p>
                Prices shown on our stock checker reflect MRP. Availability is updated regularly but subject to store inventory fluctuations.
              </p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">3. Local Home Delivery</h4>
              <p>
                Delivery times are estimated for Sigodi, Paliganj, Sigori, and surrounding Patna district localities. Emergency dispatches take priority.
              </p>
            </div>
          ),
        };
      case 'disclaimer':
        return {
          title: 'Medical Disclaimer',
          icon: <ShieldAlert className="w-5 h-5 text-amber-600" />,
          body: (
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 font-medium">
                <strong>Important Notice:</strong> Content on this website is for informational purposes only and does not substitute professional medical advice.
              </div>
              <p>
                Always seek advice from a qualified healthcare practitioner regarding any medical condition or drug treatment. Do not disregard professional medical advice or delay seeking it because of information read on this website.
              </p>
              <p>
                Rizwan Medical Store dispenses pharmaceutical products in accordance with the Drugs and Cosmetics Act of India.
              </p>
            </div>
          ),
        };
    }
  };

  const content = getContent();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            {content.icon}
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {content.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>{content.body}</div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
