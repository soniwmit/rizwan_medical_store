import React from 'react';
import { X, Heart, Calendar, ArrowRight } from 'lucide-react';

interface HealthTip {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  fullText: string;
}

interface HealthTipsModalProps {
  tip: HealthTip | null;
  onClose: () => void;
}

export const HealthTipsModal: React.FC<HealthTipsModalProps> = ({ tip, onClose }) => {
  if (!tip) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 space-y-4">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
              {tip.category}
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2 leading-snug">
              {tip.title}
            </h3>
            <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
              <Calendar className="w-3.5 h-3.5" /> Published {tip.date} • Health Advisory
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p className="font-semibold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
            {tip.summary}
          </p>
          <p>{tip.fullText}</p>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <Heart className="w-4 h-4 fill-emerald-600" /> Rizwan Medical Store Health Care Guide
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-slate-800 font-semibold text-xs hover:bg-slate-800"
          >
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
};
