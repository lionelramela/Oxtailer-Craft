import React, { useState } from 'react';
import { FAQS } from '../data/agencyData';
import { ChevronDown, HelpCircle, MessageSquare, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import bgOfficeImg from '../assets/images/bg_office_planning_1787486053417.jpg';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-16 md:py-24 bg-slate-50 border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide Image & Ambient Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgOfficeImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -bottom-24 -right-24 w-1/2 h-2/3 object-cover opacity-[0.025] mix-blend-multiply filter blur-[1px]"
        />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold mb-2 flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-indigo-600" />
            CLEAR &amp; TRANSPARENT POLICIES
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Frequently Asked Questions.
          </h2>
          <p className="mt-3 text-slate-500 text-sm sm:text-base">
            Everything you need to know about our service models, statutory fees, n8n automations, and local turnaround times.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl border transition-all duration-200 ${
                  isOpen ? 'border-indigo-300 shadow-md ring-1 ring-indigo-500/10' : 'border-slate-200/80 shadow-xs hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 rounded-2xl transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-indigo-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Help Note */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-slate-500 mb-3">
            Have a custom compliance or technical question not covered here? Reach our lead consultants directly:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/27725469625?text=${encodeURIComponent("Hi Madimetja, I have a question about Oxtailer's services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-xs rounded-full transition-colors shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Madimetja (072 546 9625)</span>
            </a>
            <a
              href={`https://wa.me/27626430542?text=${encodeURIComponent("Hi Lionel, I have a question about Oxtailer's services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-xs rounded-full transition-colors shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Lionel (062 643 0542)</span>
            </a>
            <a
              href={`https://wa.me/27787809677?text=${encodeURIComponent("Hi Refilwe, I have a question about Oxtailer's services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-xs rounded-full transition-colors shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Refilwe (078 780 9677)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
