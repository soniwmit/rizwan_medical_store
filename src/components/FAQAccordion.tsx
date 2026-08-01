import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import faqsData from '../data/faqs.json';

interface FAQAccordionProps {
  limit?: number;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ limit }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const displayFaqs = limit ? faqsData.slice(0, limit) : faqsData;

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="w-full space-y-3">
      {displayFaqs.map((faq, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div
            key={faq.question}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 overflow-hidden transition-all shadow-sm"
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-4 focus:outline-none"
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-sm md:text-base font-bold text-slate-900 dark:text-white">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-emerald-600' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
