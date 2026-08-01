import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneCall,
  ShoppingBag,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Truck,
  ArrowRight,
  Heart,
  Calendar,
  Send,
  Pill,
  Sparkles,
  Search,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { MedicineStockChecker } from '../components/MedicineStockChecker';
import { ReviewSection } from '../components/ReviewSection';
import { FAQAccordion } from '../components/FAQAccordion';
import { HealthTipsModal } from '../components/HealthTipsModal';
import healthTipsData from '../data/healthTips.json';

interface HomeProps {
  onOpenOrderModal: (prefilledMedicine?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenOrderModal }) => {
  const [selectedTip, setSelectedTip] = useState<(typeof healthTipsData)[0] | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
  };

  const featuredServices = [
    {
      title: 'Prescription Medicines',
      desc: 'Authentic Schedule H & H1 prescription drugs sourced directly from accredited pharma manufacturers.',
      icon: <Pill className="w-6 h-6 text-emerald-600" />,
      tag: '100% Genuine',
    },
    {
      title: 'OTC & Daily Care',
      desc: 'Fever remedies, pain relievers, digestive health, antacids, and first-aid kits.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      tag: 'Ready Stock',
    },
    {
      title: 'Medical Devices & Monitors',
      desc: 'Digital BP monitors, fingertip oximeters, blood glucose meters, and nebulizers with warranty.',
      icon: <Heart className="w-6 h-6 text-emerald-600" />,
      tag: 'Tested Devices',
    },
    {
      title: 'Baby Care & Nutrition',
      desc: 'Infant formula, gentle pH-balanced skin washes, diapers, feeding supplies, and pediatric syrups.',
      icon: <Sparkles className="w-6 h-6 text-emerald-600" />,
      tag: 'Safe For Babies',
    },
    {
      title: 'Surgical & Wound Care',
      desc: 'Sterile cotton, gauze bandages, surgical gloves, antiseptics, and dressing kits.',
      icon: <HeartHandshake className="w-6 h-6 text-emerald-600" />,
      tag: 'Hospital Grade',
    },
    {
      title: 'WhatsApp Home Delivery',
      desc: 'Express dispatch across Sigodi, Paliganj, Sigori, and nearby rural Patna district areas.',
      icon: <Truck className="w-6 h-6 text-emerald-600" />,
      tag: 'Local Dispatch',
    },
  ];

  const whyChooseUsList = [
    {
      title: '100% Genuine Guarantee',
      desc: 'Direct sourcing from licensed distributors eliminates counterfeit risk.',
    },
    {
      title: 'Cold Chain Storage',
      desc: 'Refrigerated vaccine and insulin preservation maintains efficacy.',
    },
    {
      title: 'Fast Local Delivery',
      desc: 'Quick WhatsApp order dispatch across Sigodi & Paliganj road.',
    },
    {
      title: 'Expert Pharmacist Advice',
      desc: 'Clear guidance on dosage, instructions, and side-effect precautions.',
    },
    {
      title: 'Affordable Rates',
      desc: 'Maximum discounts on MRP with fair pricing for rural patients.',
    },
    {
      title: '24/7 Emergency Support',
      desc: 'Always available when urgent critical medicines are required.',
    },
  ];

  return (
    <>
      <SEO
        title="Home - Rizwan Medical Store"
        description="Providing genuine medicines, healthcare products, surgical supplies, baby care, personal care and daily medical essentials in Sigodi, Paliganj, Bihar."
      />

      <div className="space-y-12 md:space-y-16 pb-12">
        {/* BENTO GRID MAIN SHOWCASE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* BENTO BOX 1: MAIN HERO SHOWCASE (2 Cols, 2 Rows) */}
            <div className="lg:col-span-2 lg:row-span-2 bg-[#0A8F6A] rounded-3xl p-6 sm:p-8 md:p-10 text-white relative overflow-hidden flex flex-col justify-between shadow-xl shadow-emerald-900/10 min-h-[380px] group">
              {/* Decorative Blur Orbs */}
              <div className="absolute top-8 right-8 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <span className="inline-block px-3.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest text-white mb-4">
                  Premium Care • Sigodi Pharmacy
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 tracking-tight">
                  Genuine Medicines & Healthcare Essentials
                </h1>
                <p className="text-emerald-50 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mb-8">
                  Providing surgical supplies, baby care, prescription drugs, and daily medical needs at affordable prices in Sigodi, Paliganj, Bihar.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:6200908743"
                  className="bg-white text-[#0A8F6A] px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:scale-105 shadow-md transition-all"
                >
                  <PhoneCall className="w-4 h-4" /> Call Store (6200908743)
                </a>
                <button
                  onClick={() => onOpenOrderModal()}
                  className="bg-emerald-800/50 backdrop-blur-sm border border-emerald-300/40 text-white px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-emerald-800/70 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" /> WhatsApp Order
                </button>
              </div>
            </div>

            {/* BENTO BOX 2: MEDICINE STOCK CHECKER PREVIEW (2 Cols, 1 Row) */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase font-extrabold tracking-wider bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                    Live Inventory Status
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">Medicine Stock Checker</h2>
                </div>
                <Link
                  to="/services"
                  className="text-xs font-bold text-[#0A8F6A] dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  Full Directory →
                </Link>
              </div>

              {/* Quick Search Redirect Input */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search medicine name e.g. Paracetamol, Dolo, Insulin..."
                  onClick={() => {
                    window.location.href = '/services';
                  }}
                  readOnly
                  className="w-full bg-slate-100 dark:bg-slate-900 border-none rounded-2xl py-3 pl-11 pr-24 text-xs sm:text-sm text-slate-900 dark:text-white cursor-pointer focus:ring-2 focus:ring-[#0A8F6A]"
                />
                <Link
                  to="/services"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0A8F6A] text-white px-4 py-1.5 rounded-xl text-xs font-bold shadow-sm"
                >
                  Search
                </Link>
              </div>

              {/* Sample Stock Tags */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                <div className="flex items-center justify-between p-2.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-100 dark:border-emerald-900/40">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">Paracetamol</span>
                  <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded-full uppercase shrink-0">Available</span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-100 dark:border-amber-900/40">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">Insulin Vials</span>
                  <span className="text-[10px] bg-amber-500 text-white font-bold px-2 py-0.5 rounded-full uppercase shrink-0">Limited</span>
                </div>
                <div className="hidden sm:flex items-center justify-between p-2.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-100 dark:border-emerald-900/40">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">BP Monitors</span>
                  <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded-full uppercase shrink-0">Available</span>
                </div>
              </div>
            </div>

            {/* BENTO BOX 3: PRESCRIPTION MEDICINES (1 Col) */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4">
                <Pill className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Prescription Medicines</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Authorized chemist onsite verifying all doctor Rx and Schedule H/H1 drugs.
                </p>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => onOpenOrderModal('Prescription Medicine')}
                  className="text-xs font-bold text-[#0A8F6A] dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  Upload Doctor Rx →
                </button>
              </div>
            </div>

            {/* BENTO BOX 4: BABY & PERSONAL CARE (1 Col) */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
              <div className="w-12 h-12 bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-2xl flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Baby & Personal Care</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Pediatric safe formulas, pH 5.5 cleansers, and premium hygiene brands.
                </p>
              </div>
              <div className="pt-4">
                <Link
                  to="/services"
                  className="text-xs font-bold text-[#0A8F6A] dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  View Products →
                </Link>
              </div>
            </div>

            {/* BENTO BOX 5: HOME DELIVERY CTA (2 Cols) */}
            <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row justify-between items-center shadow-lg gap-6">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0A8F6A] bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800">
                  Express Delivery
                </span>
                <h3 className="text-xl sm:text-2xl font-bold">Need Home Delivery?</h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-sm">
                  Get your medicines delivered right to your doorstep in Sigodi & Paliganj.
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-4 pt-2 text-xs font-bold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-[#0A8F6A] rounded-full animate-pulse" /> Fast Delivery
                  </span>
                  <span className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-[#0A8F6A] rounded-full" /> Digital Payments
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center sm:items-end gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-800 pt-4 sm:pt-0 sm:pl-6 w-full sm:w-auto">
                <a href="tel:6200908743" className="text-2xl sm:text-3xl font-extrabold text-[#0A8F6A] hover:underline">
                  +91 6200908743
                </a>
                <span className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">
                  Call or WhatsApp to Order
                </span>
              </div>
            </div>

            {/* BENTO BOX 6: STORE LOCATION (2 Cols) */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center gap-5">
              <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950 rounded-2xl shrink-0 flex items-center justify-center text-[#0A8F6A]">
                <MapPin className="w-8 h-8" />
              </div>
              <div className="space-y-1.5 text-center sm:text-left flex-1">
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Find Us in Sigodi</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Chowk, Paliganj - Sigori Rd, Sigodi, Bihar 801110
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-4 pt-1 text-xs font-bold text-[#0A8F6A] dark:text-emerald-400">
                  <a
                    href="https://maps.google.com/?q=Rizwan+Medical+Store+Sigodi+Bihar"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline flex items-center gap-1"
                  >
                    Get Directions →
                  </a>
                  <Link to="/contact" className="hover:underline text-slate-600 dark:text-slate-400">
                    View Full Map
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SHORT ABOUT BENTO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 md:p-12 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-72 lg:h-96 shadow-md">
              <img
                src="/src/assets/images/store_front_view_1785571286882.jpg"
                alt="Rizwan Medical Store Front"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-6">
                <span className="text-white text-xs font-bold bg-[#0A8F6A] px-3 py-1.5 rounded-xl backdrop-blur-md">
                  📍 Located at Paliganj - Sigori Road, Chowk
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-extrabold text-[#0A8F6A] dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
                About Our Pharmacy
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Serving Sigodi & Surrounding Villages with Dedication & Integrity
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Rizwan Medical Store was established with a clear mission: ensuring genuine, high-quality, and affordable medicines reach every household in Sigodi, Paliganj, Sigori, and neighboring rural Patna district regions.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Under the experienced management of Mr. Rizwan and licensed pharmacy professionals, we maintain strict quality controls, cold chain refrigeration for critical vaccines, and personalized patient care.
              </p>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0A8F6A] hover:bg-[#087557] text-white text-xs font-bold shadow-md transition-all"
                >
                  Read Full Story <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED SERVICES PREVIEW (MAX 6) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-[#0A8F6A] dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
                Our Core Offerings
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
                Featured Healthcare Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A8F6A] dark:text-emerald-400 hover:underline"
            >
              View All Services & Live Inventory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 space-y-3 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 flex items-center justify-center group-hover:scale-110 transition-transform text-[#0A8F6A]">
                      {service.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#0A8F6A] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60">
                  <button
                    onClick={() => onOpenOrderModal(service.title)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0A8F6A] dark:text-emerald-400 hover:underline"
                  >
                    Order via WhatsApp →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-slate-100 dark:bg-slate-800/40 py-16 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-extrabold text-[#0A8F6A] dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
                Why Patients Trust Us
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
                Why Choose Rizwan Medical Store?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                We combine pharmaceutical accuracy with local community trust and warm personalized service.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChooseUsList.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-[#0A8F6A] dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LIVE MEDICINE CHECKER PREVIEW WIDGET */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-[#0A8F6A] dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
                Search Inventory
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
                Quick Medicine Availability Checker
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A8F6A] dark:text-emerald-400 hover:underline"
            >
              Open Full Search & Filter <Search className="w-3.5 h-3.5" />
            </Link>
          </div>

          <MedicineStockChecker onSelectOrder={(med) => onOpenOrderModal(med)} compactMode={true} />
        </section>

        {/* CUSTOMER REVIEWS PREVIEW */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-[#0A8F6A] dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
              Verified Feedback
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
              What Our Patients & Customers Say
            </h2>
          </div>

          <ReviewSection />
        </section>

        {/* FAQ PREVIEW SECTION */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <FAQAccordion limit={4} />

          <div className="text-center pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-200"
            >
              Have a specific question? Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* LATEST HEALTH TIPS PREVIEW */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                Health & Wellness
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Latest Health Tips & Guidelines
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthTipsData.map((tip) => (
              <div
                key={tip.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                    {tip.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                    {tip.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3">
                    {tip.summary}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedTip(tip)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline pt-2 border-t border-slate-100 dark:border-slate-700/60"
                >
                  Read Advisory <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* URGENT CTA BANNER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-800 to-sky-900 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-300 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
                Fast Emergency Dispatch
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                Need Urgent Medicines in Sigodi or Paliganj?
              </h2>
              <p className="text-emerald-100 text-sm md:text-base">
                Call our pharmacy directly or send your prescription photo on WhatsApp. Our team will verify and dispatch instantly.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
              <a
                href="tel:6200908743"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-extrabold text-sm shadow-lg hover:bg-slate-100"
              >
                <PhoneCall className="w-4 h-4 text-emerald-600" /> Call 6200908743
              </a>

              <button
                onClick={() => onOpenOrderModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" /> Order via WhatsApp
              </button>
            </div>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="p-8 rounded-3xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Stay Updated with Health Advisories & Stock Alerts
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              Subscribe to get seasonal health advisories, vaccination schedules, and medicine stock updates for Sigodi.
            </p>

            {newsletterSubscribed ? (
              <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-bold">
                Thank you for subscribing to Rizwan Medical Store advisories!
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email or phone number..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </div>

      {/* Article Detail Modal */}
      <HealthTipsModal tip={selectedTip} onClose={() => setSelectedTip(null)} />
    </>
  );
};
