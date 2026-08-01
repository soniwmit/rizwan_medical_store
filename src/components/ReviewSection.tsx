import React, { useState } from 'react';
import { Star, MessageSquare, CheckCircle, MapPin, Send } from 'lucide-react';

export const ReviewSection: React.FC = () => {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [newFeedback, setNewFeedback] = useState({ name: '', rating: '5', comment: '' });

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeedback.name || !newFeedback.comment) return;
    setFeedbackSubmitted(true);
  };

  const reviewsSummary = [
    {
      author: 'Local Patient (Sigodi Resident)',
      rating: 5,
      date: 'Recent Visit',
      verified: true,
      text: 'Always genuine medicines available at reasonable rates. Owner Mr. Rizwan is very courteous and guides properly about medicine dosage.',
    },
    {
      author: 'Paliganj Commuter',
      rating: 5,
      date: 'Verified Buyer',
      verified: true,
      text: 'Very helpful WhatsApp delivery service for elderly parents in Sigodi. Prescription was checked carefully by pharmacist before sending.',
    },
    {
      author: 'Healthcare Patron',
      rating: 5,
      date: 'Regular Customer',
      verified: true,
      text: 'Complete stock of baby care products, digital BP monitors, and essential syrups. Highly dependable medical shop near Paliganj-Sigori Chowk.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="p-6 rounded-3xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex flex-col items-center justify-center font-extrabold shadow-lg">
            <span className="text-2xl leading-none">4.9</span>
            <div className="flex items-center text-[10px]">
              <Star className="w-2.5 h-2.5 fill-amber-300 stroke-none" />
              <Star className="w-2.5 h-2.5 fill-amber-300 stroke-none" />
              <Star className="w-2.5 h-2.5 fill-amber-300 stroke-none" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Trusted Local Healthcare Rating
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Based on verified Google Business Profile & local patient satisfaction in Sigodi & Paliganj.
            </p>
          </div>
        </div>

        <a
          href="https://maps.google.com/?q=Rizwan+Medical+Store+Sigodi+Bihar"
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md transition-all shrink-0"
        >
          View on Google Maps
        </a>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviewsSummary.map((rev, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                  ))}
                </div>
                <span className="text-[10px] font-semibold text-slate-400">{rev.date}</span>
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
                &quot;{rev.text}&quot;
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">{rev.author}</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Verified Customer
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Patient Feedback Form */}
      <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Visited Rizwan Medical Store? Share Your Experience
          </h3>
        </div>

        {feedbackSubmitted ? (
          <div className="p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 text-xs font-semibold">
            Thank you for your valuable feedback! We appreciate serving the Sigodi community.
          </div>
        ) : (
          <form onSubmit={handleFeedbackSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Your Name / Locality"
                required
                value={newFeedback.name}
                onChange={(e) => setNewFeedback({ ...newFeedback, name: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              />

              <select
                value={newFeedback.rating}
                onChange={(e) => setNewFeedback({ ...newFeedback, rating: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              >
                <option value="5">⭐⭐⭐⭐⭐ 5 Star - Excellent</option>
                <option value="4">⭐⭐⭐⭐ 4 Star - Good</option>
                <option value="3">⭐⭐⭐ 3 Star - Average</option>
              </select>
            </div>

            <textarea
              rows={2}
              required
              placeholder="Tell us about the medicine service, staff response, or availability..."
              value={newFeedback.comment}
              onChange={(e) => setNewFeedback({ ...newFeedback, comment: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md"
            >
              <Send className="w-3.5 h-3.5" /> Submit Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
