import React from 'react';
import { EIGHT_STOP_ROUTE } from '../data/agencyData';
import { 
  ArrowRight, 
  CheckCircle, 
  Building2, 
  ShieldCheck, 
  FileText, 
  Globe, 
  Megaphone, 
  Camera, 
  Cpu, 
  TrendingUp,
  Route,
  Sparkles
} from 'lucide-react';
import divisionTechImg from '../assets/images/division_banner_tech_1787485518185.jpg';
import bgAerialImg from '../assets/images/bg_mogalakwena_aerial_1787486039451.jpg';

interface RouteExplainerProps {
  onOpenBooking: (type?: string) => void;
}

export const RouteExplainer: React.FC<RouteExplainerProps> = ({ onOpenBooking }) => {
  const getStageIcon = (step: string | number) => {
    const num = typeof step === 'string' ? parseInt(step, 10) : step;
    switch (num) {
      case 1: return <Building2 className="w-5 h-5" />;
      case 2: return <ShieldCheck className="w-5 h-5" />;
      case 3: return <FileText className="w-5 h-5" />;
      case 4: return <Globe className="w-5 h-5" />;
      case 5: return <Megaphone className="w-5 h-5" />;
      case 6: return <Camera className="w-5 h-5" />;
      case 7: return <Cpu className="w-5 h-5" />;
      case 8: return <TrendingUp className="w-5 h-5" />;
      default: return <Route className="w-5 h-5" />;
    }
  };

  return (
    <section id="how" className="relative py-16 md:py-24 bg-white border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide Image & Ambient Texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgAerialImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -top-40 -left-40 w-1/2 h-full object-cover opacity-[0.035] mix-blend-multiply filter blur-[1px]"
        />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold flex items-center gap-1.5 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
              <Route className="w-3.5 h-3.5 text-indigo-600" />
              THE METHODOLOGY
            </span>
            <span className="text-xs font-mono text-slate-400">8 Progressive Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            One continuous pipeline. Eight structured stages.
          </h2>
          <p className="mt-3 text-slate-500 text-base sm:text-lg">
            Instead of hiring five different freelancers who don’t talk to each other, our unified pipeline takes your enterprise from initial CIPC registration all the way to recurring monthly revenue.
          </p>
        </div>

        {/* 8-Stop Grid with Stage Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {EIGHT_STOP_ROUTE.map((stepItem, index) => (
            <div
              key={stepItem.step}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm relative flex flex-col justify-between hover:border-indigo-600 hover:shadow-xl hover:shadow-indigo-50/60 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-2xs">
                    {getStageIcon(stepItem.step)}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-indigo-700 bg-indigo-50/70 px-2.5 py-0.5 rounded-md border border-indigo-100">
                    STAGE 0{stepItem.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {stepItem.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {stepItem.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400">
                <span className="flex items-center text-emerald-600">
                  <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                  <span>Verified Output</span>
                </span>
                <span className="font-mono text-[10px] text-slate-300">0{index + 1}/08</span>
              </div>
            </div>
          ))}
        </div>

        {/* Banner CTA with Background Image Divide Overlay */}
        <div className="relative bg-slate-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800 shadow-2xl overflow-hidden">
          {/* Background Image Texture */}
          <img
            src={divisionTechImg}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-indigo-950/70 pointer-events-none" />

          <div className="space-y-2 text-left relative z-10">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-300 uppercase font-bold tracking-widest bg-indigo-950/80 px-2.5 py-1 rounded border border-indigo-700/50">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              ENTER AT ANY STAGE
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Already registered? Jump straight to Marketing or Automation.
            </h3>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              You don’t need to start from Stop 01 if your company is already active. We diagnose where your biggest bottleneck is and build from there.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking('Custom Growth Route Consultation')}
            className="relative z-10 shrink-0 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-full shadow-lg shadow-indigo-900/50 flex items-center gap-2 transition-all cursor-pointer group"
          >
            <span>Scope Your Custom Route</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
