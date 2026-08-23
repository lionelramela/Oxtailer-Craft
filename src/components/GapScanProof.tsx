import React, { useState } from 'react';
import { AUDIT_QUESTIONS, AGENCY_INFO } from '../data/agencyData';
import { ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight, Sparkles, HelpCircle, BarChart3, RotateCcw, MessageSquare, Search, FileText, Smartphone, TrendingDown, Target, Building2 } from 'lucide-react';
import bgOfficeImg from '../assets/images/bg_office_planning_1787486053417.jpg';

interface GapScanProofProps {
  onOpenBooking: (type?: string, packageId?: string) => void;
}

export const GapScanProof: React.FC<GapScanProofProps> = ({ onOpenBooking }) => {
  const [answers, setAnswers] = useState<Record<string, boolean>>({
    hasCipc: true,
    hasTaxClearance: false,
    hasCsd: true,
    hasCidbOrNhbrc: false,
    hasGoogleMapsWithReviews: false,
    hasWebsite: false,
    hasWhatsAppAutomatedReplies: false,
    hasSocialContentActive: false,
  });

  const [showResults, setShowResults] = useState(false);

  const toggleAnswer = (id: string) => {
    setAnswers(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const totalPoints = Object.values(answers).filter(Boolean).length;
  const scorePercent = Math.round((totalPoints / AUDIT_QUESTIONS.length) * 100);

  const getRecommendation = () => {
    if (scorePercent < 40) {
      return {
        title: 'Priority 1: Urgent Legal & Digital Foundation Needed',
        package: 'Professional Business (R4,999) or Starter Plus (R2,499)',
        packageId: 'professional-business',
        summary: 'Your business is currently invisible to modern corporate procurement and walk-in digital shoppers. You are losing tenders to compliant competitors and losing local walk-ins to Google Maps competitors.',
        color: 'text-[#A8462F]'
      };
    } else if (scorePercent < 75) {
      return {
        title: 'Priority 2: Tender-Readiness & Automation Upgrades',
        package: 'Government & Tender Ready (R7,500) or Contractor Ready (R9,500)',
        packageId: 'contractor-ready',
        summary: 'You have basic compliance in place, but lack high-conversion tender capability dossiers, local search dominance, or automated lead capture. Upgrading your grading and digital presence will unlock higher tier contracts.',
        color: 'text-[#C08A28]'
      };
    } else {
      return {
        title: 'Priority 3: Growth Scale & Pipeline Automation',
        package: 'Lead Generation Pro (R4,500/mo) or Complete Business Partner',
        packageId: 'lead-generation-pro',
        summary: 'Your formal foundations are established! Your highest return on investment will come from targeted Meta/Google Ads and n8n workflow automations that systematically convert enquiries into paying sales.',
        color: 'text-[#254A2B]'
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <section id="proof" className="relative py-16 md:py-24 bg-slate-50 border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide & Ambient Texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgOfficeImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -bottom-20 -left-20 w-1/2 h-2/3 object-cover opacity-[0.04] mix-blend-multiply filter blur-[1px]"
        />
        <div 
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold mb-2 flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-indigo-600" />
            FIELD AUDIT FINDINGS • MOGALAKWENA REGION
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Most local businesses are quietly losing customers every single day.
          </h2>
          <p className="mt-3 text-slate-500 text-base sm:text-lg">
            Before drafting this service plan, our team conducted a live structured audit of <strong className="text-slate-900 font-semibold">82 operating businesses</strong> across Mapela, Mokopane, Ga-Sekhaolelo, and Mahwelereng.
          </p>
        </div>

        {/* 3 Proof Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-4xl text-slate-900">78%</span>
              <span className="p-2.5 bg-rose-50 rounded-xl text-rose-600">
                <ShieldAlert className="w-5 h-5" />
              </span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Thin or Incomplete Google Presence</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Over 60+ businesses had fewer than 3 reviews, zero photos of premises or equipment, or incorrect contact numbers on Google Maps.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-4xl text-indigo-600">84%</span>
              <span className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
                <AlertTriangle className="w-5 h-5" />
              </span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Unprepared for Mine/Gov Tenders</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Contractors had registered CIPC entities but lacked structured capability statements, organograms, valid TCS PINs, or CIDB class-of-works.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-4xl text-slate-900">91%</span>
              <span className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                <Sparkles className="w-5 h-5" />
              </span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Zero Automated Follow-Up</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              When customer enquiries landed after 5 PM or over weekends, leads sat unanswered for up to 48 hours without automated WhatsApp replies.
            </p>
          </div>
        </div>

        {/* Interactive Self-Assessment Tool */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-indigo-100/50 p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-700 font-bold uppercase mb-1">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                Interactive Diagnostic
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Free 2-Minute Business Health &amp; Compliance Scorecard
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Check all statements that currently apply to your business to calculate your readiness score:
              </p>
            </div>

            {/* Live Score Dial */}
            <div className="flex items-center gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-100 shrink-0 self-start md:self-auto">
              <div className="text-right">
                <div className="font-mono text-xs text-slate-400 uppercase">Readiness Score</div>
                <div className="font-extrabold text-3xl text-slate-900 leading-none">{scorePercent}%</div>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-indigo-100 flex items-center justify-center font-bold text-xs bg-white text-indigo-600">
                {totalPoints}/{AUDIT_QUESTIONS.length}
              </div>
            </div>
          </div>

          {/* Questions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {AUDIT_QUESTIONS.map((q, idx) => {
              const isChecked = !!answers[q.id];
              return (
                <div
                  key={q.id}
                  onClick={() => toggleAnswer(q.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 select-none ${
                    isChecked
                      ? 'bg-indigo-50/60 border-indigo-200 text-slate-900'
                      : 'bg-slate-50/70 border-slate-100 text-slate-600 hover:bg-slate-100/70'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-lg mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                    isChecked ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="text-sm leading-snug">
                    <span className="font-mono text-xs font-bold text-indigo-600 mr-2">Q0{idx + 1}.</span>
                    {q.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dynamic Scorecard Result & Recommendation Box */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                Recommended Action Plan
              </span>
              <span className="font-mono text-xs font-semibold text-indigo-700 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-xs">
                Target Package: {recommendation.package}
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {recommendation.title}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                {recommendation.summary}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenBooking(`Audit Follow-up (${scorePercent}% Score)`, recommendation.packageId)}
                className="px-6 py-3.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm rounded-full shadow flex items-center gap-2 cursor-pointer transition-all"
              >
                <span>Book Strategy Call to Fix These Gaps</span>
                <ArrowRight className="w-4 h-4 text-indigo-300" />
              </button>

              <div className="inline-flex flex-wrap items-center gap-1 bg-emerald-50 border border-emerald-200 rounded-2xl sm:rounded-full px-2 py-1">
                <span className="text-xs font-mono font-bold text-emerald-800 flex items-center gap-1 pl-1">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Share with:</span>
                </span>
                <a
                  href={`https://wa.me/27725469625?text=${encodeURIComponent(`Hi Madimetja, I completed the Oxtailer Business Health Scorecard and scored ${scorePercent}%. I'd like to discuss the ${recommendation.package} plan.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 rounded-full transition-colors"
                >
                  Madimetja
                </a>
                <span className="text-emerald-300">•</span>
                <a
                  href={`https://wa.me/27626430542?text=${encodeURIComponent(`Hi Lionel, I completed the Oxtailer Business Health Scorecard and scored ${scorePercent}%. I'd like to discuss the ${recommendation.package} plan.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 rounded-full transition-colors"
                >
                  Lionel
                </a>
                <span className="text-emerald-300">•</span>
                <a
                  href={`https://wa.me/27787809677?text=${encodeURIComponent(`Hi Refilwe, I completed the Oxtailer Business Health Scorecard and scored ${scorePercent}%. I'd like to discuss the ${recommendation.package} plan.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 rounded-full transition-colors"
                >
                  Refilwe
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
