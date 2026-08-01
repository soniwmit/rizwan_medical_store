import React, { useState } from 'react';
import { X, Send, PhoneCall, Upload, FileCheck, Clock, MapPin, AlertCircle } from 'lucide-react';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledMedicine?: string;
}

export const WhatsAppOrderModal: React.FC<WhatsAppOrderModalProps> = ({
  isOpen,
  onClose,
  prefilledMedicine = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: 'Sigodi, Paliganj - Sigori Rd',
    medicines: prefilledMedicine || '',
    hasPrescription: 'Yes',
    prescriptionFileName: '',
    deliveryTime: 'As soon as possible',
    message: '',
  });

  const [prescriptionAlert, setPrescriptionAlert] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        prescriptionFileName: e.target.files![0].name,
        hasPrescription: 'Yes',
      }));
      setPrescriptionAlert(true);
    }
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.medicines.trim()) {
      alert('Please fill in your Name, Phone Number, and Medicine Required.');
      return;
    }

    const text = `*Hello Rizwan Medical Store*%0A%0A` +
      `*NEW MEDICINE ORDER REQUEST*%0A` +
      `----------------------------------%0A` +
      `👤 *Customer Name:* ${encodeURIComponent(formData.name)}%0A` +
      `📞 *Phone:* ${encodeURIComponent(formData.phone)}%0A` +
      `${formData.email ? `✉️ *Email:* ${encodeURIComponent(formData.email)}%0A` : ''}` +
      `📍 *Delivery Address:* ${encodeURIComponent(formData.address)}%0A` +
      `💊 *Medicine Required:* ${encodeURIComponent(formData.medicines)}%0A` +
      `📄 *Prescription Available:* ${formData.hasPrescription} ${formData.prescriptionFileName ? `(${formData.prescriptionFileName})` : ''}%0A` +
      `⏰ *Preferred Time:* ${encodeURIComponent(formData.deliveryTime)}%0A` +
      `${formData.message ? `📝 *Notes:* ${encodeURIComponent(formData.message)}%0A` : ''}` +
      `----------------------------------%0A` +
      `_Sent from Rizwan Medical Store Website_`;

    const whatsappUrl = `https://wa.me/916200908743?text=${text}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                WhatsApp Express Order
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Order medicines directly from Rizwan Medical Store
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmitWhatsApp} className="space-y-4 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Customer Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Kumar"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Preferred Delivery Time
              </label>
              <select
                name="deliveryTime"
                value={formData.deliveryTime}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                <option value="As soon as possible">Immediate / Express</option>
                <option value="Today Morning (8 AM - 12 PM)">Today Morning (8 AM - 12 PM)</option>
                <option value="Today Evening (4 PM - 8 PM)">Today Evening (4 PM - 8 PM)</option>
                <option value="Tomorrow Morning">Tomorrow Morning</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Delivery Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                placeholder="Village / Ward, Sigodi, Paliganj Road, Bihar 801110"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Medicine Required / Quantity <span className="text-red-500">*</span>
            </label>
            <textarea
              name="medicines"
              required
              rows={3}
              value={formData.medicines}
              onChange={handleChange}
              placeholder="e.g. Dolo 650 - 1 strip, Pan 40 - 2 strips, ORS Electral - 5 packets..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* Upload Prescription */}
          <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                <Upload className="w-4 h-4 text-emerald-600" /> Attach Doctor's Prescription (Optional)
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-emerald-200/70 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200">
                Rx Required
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors">
                <Upload className="w-3.5 h-3.5" />
                Select Photo
                <input type="file" accept="image/*,.pdf" onChange={handleFileChange} className="hidden" />
              </label>
              <span className="text-xs text-slate-600 dark:text-slate-400 truncate max-w-[200px]">
                {formData.prescriptionFileName ? formData.prescriptionFileName : 'No file chosen (You can also send photo in WhatsApp)'}
              </span>
            </div>

            {prescriptionAlert && (
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-2 flex items-center gap-1">
                <FileCheck className="w-3.5 h-3.5" /> Prescription attached! You can also send the photo directly in the WhatsApp chat.
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Special Instructions / Notes
            </label>
            <input
              type="text"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="e.g. Please call before coming or leave with neighbor"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#0A8F6A] hover:bg-[#087557] text-white font-bold text-sm shadow-lg shadow-[#0A8F6A]/20 transition-all transform active:scale-95"
            >
              <Send className="w-4 h-4" /> Send Order via WhatsApp
            </button>

            <a
              href="tel:6200908743"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all"
            >
              <PhoneCall className="w-4 h-4" /> Call Now
            </a>
          </div>

          <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 pt-1">
            ⚡ Quick Response Guaranteed • Rizwan Medical Store Sigodi (6200908743)
          </p>
        </form>
      </div>
    </div>
  );
};
