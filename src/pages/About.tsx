import React from 'react';
import { SEO } from '../components/SEO';
import { ShieldCheck, Heart, Clock, Award, Users, MapPin, CheckCircle, Sparkles, Building2 } from 'lucide-react';

export const About: React.FC = () => {
  const timelineEvents = [
    {
      year: '2016',
      title: 'Store Founding in Sigodi',
      desc: 'Opened our doors at Paliganj - Sigori Road Chowk to provide reliable, authentic pharmaceutical access to Sigodi residents.',
    },
    {
      year: '2019',
      title: 'Cold Chain Storage Expansion',
      desc: 'Installed pharmaceutical grade cold storage refrigerators for vaccines, insulin, and sensitive biologicals.',
    },
    {
      year: '2022',
      title: 'Digital Health Equipment Depot',
      desc: 'Added certified digital BP monitors, glucometers, oximeters, and home care devices to our inventory.',
    },
    {
      year: '2025',
      title: 'WhatsApp Express Delivery Launch',
      desc: 'Pioneered instant prescription order verification and WhatsApp delivery across Sigodi and Paliganj villages.',
    },
  ];

  return (
    <>
      <SEO
        title="About Us - Rizwan Medical Store"
        description="Learn about Rizwan Medical Store in Sigodi, Paliganj, Bihar. Our history, mission, vision, owner message, and commitment to genuine healthcare."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        {/* PAGE HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
            Our Legacy & Commitment
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Rizwan Medical Store
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Your trusted local retail pharmacy located at Chowk, Paliganj - Sigori Road, Sigodi, Bihar 801110.
          </p>
        </div>

        {/* OWNER MESSAGE & STORE OVERVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
            <img
              src="/src/assets/images/pharmacist_service_1785571301376.jpg"
              alt="Pharmacist Service at Rizwan Medical Store"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Owner & Chief Pharmacist</span>
              <h3 className="text-xl font-extrabold">Mr. Rizwan & Staff</h3>
              <p className="text-xs text-slate-300">Dedicated to healthcare excellence in Sigodi, Bihar</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="p-6 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 space-y-3">
              <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" /> Owner&apos;s Message
              </h3>
              <blockquote className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
                &quot;Health is the greatest wealth of every family. When someone in Sigodi or nearby Paliganj needs medicine, they deserve 100% original, unadulterated drugs stored properly under strict temperature control. At Rizwan Medical Store, we treat every customer like family.&quot;
              </blockquote>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Established as a community-first chemist, Rizwan Medical Store provides a complete range of ethical pharmaceutical products, surgical dressings, pediatric formulations, baby hygiene, and daily OTC remedies.
            </p>
          </div>
        </section>

        {/* MISSION, VISION, VALUES */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Our Mission</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              To make 100% genuine medicines, life-saving healthcare equipment, and professional pharmacy advice accessible and affordable to every family in Sigodi, Bihar.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 flex items-center justify-center font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Our Vision</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              To be the most trusted, dependable, and digitally empowered rural pharmacy network in Patna district, combining modern WhatsApp ordering with traditional human care.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Our Core Values</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Zero tolerance for fake drugs, absolute transparency in pricing, strict cold chain compliance, and compassionate support for elderly patients.
            </p>
          </div>
        </section>

        {/* STORE TIMELINE */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              Milestones
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Journey Over the Years
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timelineEvents.map((evt, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-2 relative"
              >
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                  {evt.year}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {evt.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {evt.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* STORE OVERVIEW HIGHLIGHTS */}
        <section className="p-8 md:p-12 rounded-3xl bg-slate-900 text-white space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Pharmacy Infrastructure
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              State-of-the-Art Local Medical Depot
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our store features climate-controlled shelving, pharmaceutical grade refrigeration, digital billing systems, and a dedicated prescription counseling counter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-slate-300">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-800/80 border border-slate-700">
              <Building2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <strong className="block text-white text-sm">Chowk Location</strong>
                Easily accessible on Paliganj - Sigori Road with convenient parking.
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-800/80 border border-slate-700">
              <Clock className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <strong className="block text-white text-sm">Extended Store Hours</strong>
                Open early morning 7:00 AM until late night 10:00 PM.
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-800/80 border border-slate-700">
              <Users className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <strong className="block text-white text-sm">Licensed Pharmacist</strong>
                Qualified staff ready to verify doctor prescriptions and explain dosage.
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};
