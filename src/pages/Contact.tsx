import React, { useState } from 'react';
import { SEO } from '../components/SEO';
import { MapPin, PhoneCall, MessageCircle, Clock, Mail, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

interface ContactProps {
  onOpenOrderModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenOrderModal }) => {
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [formSent, setFormSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone || !contactForm.message) return;

    // Send via WhatsApp automatically
    const text = `*New Contact Message from Website*%0A%0A` +
      `👤 *Name:* ${encodeURIComponent(contactForm.name)}%0A` +
      `📞 *Phone:* ${encodeURIComponent(contactForm.phone)}%0A` +
      `✉️ *Email:* ${encodeURIComponent(contactForm.email || 'N/A')}%0A` +
      `📌 *Subject:* ${encodeURIComponent(contactForm.subject)}%0A` +
      `📝 *Message:* ${encodeURIComponent(contactForm.message)}`;

    window.open(`https://wa.me/916200908743?text=${text}`, '_blank');
    setFormSent(true);
  };

  return (
    <>
      <SEO
        title="Contact Us & Map - Rizwan Medical Store"
        description="Contact Rizwan Medical Store at Chowk, Paliganj - Sigori Rd, Sigodi, Bihar 801110. Phone: 6200908743. Get Google Maps directions and working hours."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        {/* PAGE HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
            We Are Here To Help
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact Rizwan Medical Store
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Have a question about medicine availability, doctor prescriptions, or home delivery? Reach out to our pharmacist team in Sigodi.
          </p>
        </div>

        {/* 3 QUICK ACTION CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 mx-auto flex items-center justify-center font-bold">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Call Us Directly</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Speak directly to pharmacist</p>
            <a
              href="tel:6200908743"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md"
            >
              <PhoneCall className="w-3.5 h-3.5" /> +91 6200908743
            </a>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 mx-auto flex items-center justify-center font-bold">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">WhatsApp Order</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Send prescription or order list</p>
            <button
              onClick={onOpenOrderModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp 6200908743
            </button>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 mx-auto flex items-center justify-center font-bold">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Visit Store</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Paliganj - Sigori Road Chowk</p>
            <a
              href="https://maps.google.com/?q=Rizwan+Medical+Store+Sigodi+Bihar"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white font-bold text-xs shadow-md"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Get Directions
            </a>
          </div>
        </div>

        {/* MAIN SECTION: FORM & STORE DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Send Us a Quick Message
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Fill in your query below. Clicking submit opens WhatsApp with your prefilled message.
              </p>
            </div>

            {formSent ? (
              <div className="p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Message opened in WhatsApp! Our pharmacist will reply shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Singh"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 6200908743"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Inquiry Subject
                    </label>
                    <select
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                    >
                      <option value="General Medicine Inquiry">General Medicine Inquiry</option>
                      <option value="Prescription Verification">Prescription Verification</option>
                      <option value="Home Delivery Request">Home Delivery Request</option>
                      <option value="Health Equipment Order">Health Equipment Order</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Message / Requirement <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe the medicines or health items you need..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20"
                >
                  <Send className="w-4 h-4" /> Send Message via WhatsApp
                </button>
              </form>
            )}
          </div>

          {/* Business Details & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-400" /> Working Hours & Operations
              </h3>

              <div className="space-y-3 text-xs text-slate-300 divide-y divide-slate-800">
                <div className="pt-2 flex justify-between">
                  <span className="font-semibold text-slate-100">Monday - Saturday:</span>
                  <span className="text-emerald-400 font-bold">7:00 AM - 10:00 PM</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span className="font-semibold text-slate-100">Sunday:</span>
                  <span className="text-emerald-400 font-bold">8:00 AM - 9:00 PM</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span className="font-semibold text-slate-100">Emergency Support:</span>
                  <span className="text-emerald-400 font-bold">24/7 Phone Dispatch</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center gap-2 text-xs text-amber-400">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>For critical night emergencies, call +91 6200908743 directly.</span>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 text-xs text-slate-700 dark:text-slate-300">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">Store Address Details</h4>
              <p>
                <strong>Business Name:</strong> Rizwan Medical Store
              </p>
              <p>
                <strong>Complete Address:</strong> Chowk, Paliganj - Sigori Rd, Sigodi, Bihar 801110
              </p>
              <p>
                <strong>Primary Contact:</strong> +91 6200908743
              </p>
              <p>
                <strong>WhatsApp Order:</strong> 6200908743
              </p>
            </div>
          </div>

        </div>

        {/* FULL INTERACTIVE GOOGLE MAP */}
        <section className="p-4 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" /> Interactive Store Map (Sigodi, Bihar)
            </h3>
            <a
              href="https://maps.google.com/?q=Rizwan+Medical+Store+Sigodi+Bihar"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Open in Google Maps App →
            </a>
          </div>

          <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
            <iframe
              title="Full Google Map Location Rizwan Medical Store"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.311545620857!2d84.8800201!3d25.3283105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d28a3f859a8ed%3A0x8e833481df72fbc!2sSigodi%2C%20Bihar%20801110!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

      </div>
    </>
  );
};
