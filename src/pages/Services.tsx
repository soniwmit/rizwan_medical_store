import React from 'react';
import { SEO } from '../components/SEO';
import { MedicineStockChecker } from '../components/MedicineStockChecker';
import {
  Pill,
  ShieldCheck,
  HeartPulse,
  Baby,
  Activity,
  Sparkles,
  Truck,
  HeartHandshake,
  ShoppingBag,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';

interface ServicesProps {
  onOpenOrderModal: (prefilledMedicine?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenOrderModal }) => {
  const serviceCategories = [
    {
      id: 'prescription',
      title: 'Prescription Medicines (Rx)',
      icon: <Pill className="w-6 h-6 text-emerald-600" />,
      tag: 'Doctor Rx Required',
      description:
        'Complete range of cardiac, anti-diabetic, hypertensive, antibiotics, and chronic therapy drugs sourced directly from accredited company distributors.',
      highlights: [
        'Antibiotics & Antivirals',
        'Cardiac & Blood Pressure Drugs',
        'Diabetes & Insulin Management',
        'Neurology & Gastroenterology',
      ],
    },
    {
      id: 'otc',
      title: 'OTC Medicines & First Aid',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      tag: 'Direct Purchase',
      description:
        'Immediate solutions for seasonal fevers, coughs, colds, indigestion, hyperacidity, pain relief sprays, and emergency first aid supplies.',
      highlights: [
        'Paracetamol, Dolo & Analgesics',
        'Antacids, Pan-40 & Digestion',
        'Cough Syrups & Decongestants',
        'Volini & Pain Relief Sprays',
      ],
    },
    {
      id: 'devices',
      title: 'Health Devices & Equipment',
      icon: <HeartPulse className="w-6 h-6 text-emerald-600" />,
      tag: 'Certified & Warranted',
      description:
        'High-precision digital blood pressure monitors, blood glucose testing kits, pulse oximeters, steam inhalers, and compressor nebulizers.',
      highlights: [
        'Omron & Dr. Trust BP Monitors',
        'Accu-Chek Glucometers & Strips',
        'Fingertip Pulse Oximeters',
        'Ultrasound & Mesh Nebulizers',
      ],
    },
    {
      id: 'babycare',
      title: 'Baby Care & Nutrition',
      icon: <Baby className="w-6 h-6 text-emerald-600" />,
      tag: 'Pediatric Safe',
      description:
        'Infant formula powders, pH 5.5 skin cleansers, baby wipes, gentle lotions, teething gels, and feeding bottles for infant hygiene.',
      highlights: [
        'Lactogen & Nan Pro Formulas',
        'Sebamed & Himalaya Baby Care',
        'Pampers & Premium Diapers',
        'Sterilized Feeding Equipment',
      ],
    },
    {
      id: 'supplements',
      title: 'Supplements & Daily Vitamins',
      icon: <Activity className="w-6 h-6 text-emerald-600" />,
      tag: 'Wellness Boost',
      description:
        'Multivitamins, calcium & vitamin D3 tablets, protein powders, immunity boosters, and herbal health tonics.',
      highlights: [
        'Multivitamin Capsules',
        'Calcium & Bone Density Care',
        'Electral ORS Hydration Sachet',
        'Ayurvedic Liv-52 & Tonics',
      ],
    },
    {
      id: 'surgical',
      title: 'Surgical & Wound Dressings',
      icon: <HeartHandshake className="w-6 h-6 text-emerald-600" />,
      tag: 'Hospital Grade',
      description:
        'Absorbent cotton wool, sterile gauze, micro-pore surgical tapes, crepe bandages, antiseptic lotions, and wound care ointments.',
      highlights: [
        'Betadine Antiseptic Solutions',
        'Sterile Gauze & Cotton Rolls',
        'Crepe Bandages & Splints',
        'Surgical Gloves & Syringes',
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Services & Medicine Stock - Rizwan Medical Store"
        description="Explore healthcare services, OTC medicines, prescription drugs, baby care, medical equipment, and live medicine availability at Rizwan Medical Store Sigodi."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        {/* PAGE HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
            Comprehensive Pharmacy Services
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Healthcare Services & Medicine Inventory
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Discover our complete category offerings and check real-time medicine availability at Rizwan Medical Store in Sigodi, Bihar.
          </p>
        </div>

        {/* EXCLUSIVE FEATURE: LIVE MEDICINE STOCK CHECKER */}
        <section className="p-6 md:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-700/80 pb-4">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Exclusive Online Feature
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Medicine Stock Checker & Price Inquiry
            </h2>
          </div>

          <MedicineStockChecker onSelectOrder={(med) => onOpenOrderModal(med)} />
        </section>

        {/* CATEGORY-WISE SERVICES DETAILED */}
        <section className="space-y-10 pt-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              Category Wise Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Healthcare & Medicine Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((cat) => (
              <div
                key={cat.id}
                className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {cat.icon}
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {cat.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {cat.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="pt-2 space-y-1.5 border-t border-slate-100 dark:border-slate-700/60">
                    {cat.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <button
                    onClick={() => onOpenOrderModal(cat.title)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#0A8F6A] hover:bg-[#087557] text-white font-bold text-xs shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" /> Order in Category
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DELIVERY & DISPATCH BANNER */}
        <section className="p-8 md:p-12 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              WhatsApp Local Delivery
            </span>
            <h3 className="text-2xl font-extrabold">Have a Doctor&apos;s Prescription?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Upload or send prescription photo on WhatsApp. We deliver straight to your doorstep in Sigodi & Paliganj.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenOrderModal()}
              className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg"
            >
              Upload Prescription on WhatsApp
            </button>
          </div>
        </section>

      </div>
    </>
  );
};
