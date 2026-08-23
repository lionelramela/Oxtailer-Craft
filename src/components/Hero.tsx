import React, { useState } from 'react';
import { AGENCY_INFO } from '../data/agencyData';
import { Shield, Sparkles, ArrowRight, CheckCircle2, MessageSquare, MapPin, TrendingUp, Zap, Compass, Building, Layers } from 'lucide-react';
import bgAerialImg from '../assets/images/bg_mogalakwena_aerial_1787486039451.jpg';

interface HeroProps {
  onOpenBooking: (type?: string) => void;
  onOpenAudit: () => void;
  onScrollToPackages: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onOpenAudit,
  onScrollToPackages,
}) => {
  const [activeNode, setActiveNode] = useState<string>('Mapela');

  const nodes = [
    {
      name: 'Mapela',
      x: 18,
      y: 72,
      subtitle: 'Mining Contractors & Supply Hub',
      stat: 'Mogalakwena Platinum corridor'
    },
    {
      name: 'Ga-Sekhaolelo',
      x: 42,
      y: 48,
      subtitle: 'Agri, Poultry & Trades',
      stat: 'Direct farm-to-consumer pipelines'
    },
    {
      name: 'Mokopane',
      x: 68,
      y: 28,
      subtitle: 'Commercial Centre & Lodges',
      stat: 'Hospitality, Retail & Industrial'
    },
    {
      name: 'Mahwelereng',
      x: 88,
      y: 65,
      subtitle: 'Township SMEs & Car Detailing',
      stat: 'High-density retail & services'
    }
  ];

  return (
    <section id="top" className="relative pt-8 pb-16 md:pt-16 md:pb-24 overflow-hidden bg-white border-b border-slate-100">
      
      {/* Background Divide Image & Ambient Texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgAerialImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -top-12 right-0 w-3/4 md:w-1/2 h-full object-cover opacity-[0.06] mix-blend-multiply filter blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent" />
        <div 
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-50/70 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-slate-50 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Tagline Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 border border-indigo-100/80">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest font-bold text-indigo-700">
                MAPELA • GA-SEKHAOLELO • MOKOPANE • MAHWELERENG
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
              From <span className="text-indigo-600">Registration</span> <br />
              to Sustainable <span className="text-slate-900">Revenue.</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-500 max-w-2xl leading-relaxed">
              We help local entrepreneurs and contractors get <strong className="text-slate-800 font-semibold">formally registered and tender-compliant</strong> (CIPC, SARS, B-BBEE, CSD, CIDB, NHBRC) and <strong className="text-slate-800 font-semibold">found, contacted, and chosen by paying clients</strong> (Websites, Google Maps SEO, WhatsApp lead capture &amp; n8n workflow automation).
            </p>

            {/* Key Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm font-medium text-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>One connected partner, not 5 separate agencies</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Specialised in Mogalakwena mining &amp; civil tenders</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>24/7 automated WhatsApp lead responders</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Transparent pricing: agency vs statutory fees</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenBooking('Free 20-Min Growth & Compliance Audit')}
                className="px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-slate-900 hover:bg-indigo-600 rounded-full shadow-lg shadow-slate-200 transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>Book Free 20-Min Growth Audit</span>
                <ArrowRight className="w-4 h-4 text-indigo-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenAudit}
                className="px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-full transition-all flex items-center gap-2 shadow-xs cursor-pointer hover:border-slate-300"
              >
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Take 2-Min Business Check</span>
              </button>

              {/* Direct WhatsApp Quick Reach */}
              <div className="inline-flex flex-wrap items-center bg-emerald-50 border border-emerald-200/80 rounded-2xl sm:rounded-full p-1 shadow-xs gap-1 sm:gap-0">
                <span className="text-[11px] font-mono font-bold text-emerald-800 px-2.5 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp:</span>
                </span>
                <a
                  href={`https://wa.me/27725469625?text=${encodeURIComponent("Hi Madimetja, I'd like a quick business consultation with Oxtailer.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-white hover:bg-emerald-100 rounded-full transition-colors border border-emerald-100 shadow-2xs"
                  title="WhatsApp Madimetja (072 546 9625)"
                >
                  Madimetja
                </a>
                <span className="text-emerald-300 px-1 hidden sm:inline">•</span>
                <a
                  href={`https://wa.me/27626430542?text=${encodeURIComponent("Hi Lionel, I'd like a quick business consultation with Oxtailer.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-white hover:bg-emerald-100 rounded-full transition-colors border border-emerald-100 shadow-2xs"
                  title="WhatsApp Lionel (062 643 0542)"
                >
                  Lionel
                </a>
                <span className="text-emerald-300 px-1 hidden sm:inline">•</span>
                <a
                  href={`https://wa.me/27787809677?text=${encodeURIComponent("Hi Refilwe, I'd like a quick business consultation with Oxtailer.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-white hover:bg-emerald-100 rounded-full transition-colors border border-emerald-100 shadow-2xs"
                  title="WhatsApp Refilwe (078 780 9677)"
                >
                  Refilwe (078 780 9677)
                </a>
              </div>
            </div>

            {/* Disclaimer pill */}
            <p className="font-mono text-[11px] text-slate-400 pt-1">
              * Note: Registration &amp; compliance is professional administrative assistance, not a legal guarantee of government tender award.
            </p>
          </div>

          {/* Right Column: Interactive Regional Route & Visual Map */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-indigo-100/60 p-6 sm:p-7 space-y-5 relative overflow-hidden">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                  <span className="font-bold text-sm text-slate-900 tracking-tight">
                    Mogalakwena Growth Corridor
                  </span>
                </div>
                <span className="font-mono text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                  Regional Field Presence
                </span>
              </div>

              {/* Interactive SVG Road Map */}
              <div className="relative w-full h-56 bg-slate-50 rounded-2xl border border-slate-100 p-3 flex flex-col justify-between overflow-hidden">
                
                {/* SVG Route Line */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 240" fill="none" preserveAspectRatio="none">
                  <path
                    d="M 60 170 C 120 160, 140 120, 180 110 C 220 100, 250 60, 290 65 C 330 70, 340 150, 360 160"
                    stroke="#E2E8F0"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 60 170 C 120 160, 140 120, 180 110 C 220 100, 250 60, 290 65 C 330 70, 340 150, 360 160"
                    stroke="#4F46E5"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Nodes on Map */}
                <div className="relative w-full h-full">
                  {nodes.map((node) => {
                    const isSelected = activeNode === node.name;
                    return (
                      <button
                        key={node.name}
                        onClick={() => setActiveNode(node.name)}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-all duration-200 ${
                          isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
                        }`}
                      >
                        <div className="flex flex-col items-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all shadow-md ${
                            isSelected 
                              ? 'bg-indigo-600 border-white ring-4 ring-indigo-100' 
                              : 'bg-white border-slate-300 hover:border-indigo-600'
                          }`}>
                            <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-slate-400'}`} />
                          </div>
                          <span className={`font-medium text-[11px] mt-1 px-2 py-0.5 rounded-full shadow-xs whitespace-nowrap ${
                            isSelected 
                              ? 'bg-slate-900 text-white font-semibold' 
                              : 'bg-white text-slate-700 border border-slate-200'
                          }`}>
                            {node.name}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Node Info Panel */}
              {(() => {
                const current = nodes.find(n => n.name === activeNode) || nodes[0];
                return (
                  <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 text-xs space-y-1">
                    <div className="flex items-center justify-between font-semibold text-slate-900">
                      <span className="font-bold flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                        {current.name} Hub
                      </span>
                      <span className="font-mono text-[10px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                        Active Field Coverage
                      </span>
                    </div>
                    <p className="text-slate-500">{current.subtitle}</p>
                    <p className="font-mono text-[10px] text-indigo-600 font-semibold">{current.stat}</p>
                  </div>
                );
              })()}

              {/* Quick Stat Pill */}
              <div className="grid grid-cols-3 gap-2 pt-1 text-center font-mono">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="font-extrabold text-xl text-slate-900">82</div>
                  <div className="text-[9px] text-slate-400 uppercase tracking-wider">Scanned Firms</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="font-extrabold text-xl text-indigo-600">6</div>
                  <div className="text-[9px] text-slate-400 uppercase tracking-wider">Divisions</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="font-extrabold text-xl text-slate-900">14</div>
                  <div className="text-[9px] text-slate-400 uppercase tracking-wider">Packages</div>
                </div>
              </div>

              {/* Bottom Card Action */}
              <button
                onClick={onScrollToPackages}
                className="w-full py-3 bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <span>View Full Package Ladder (R1,499 – R15k)</span>
                <ArrowRight className="w-3.5 h-3.5 text-indigo-300" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
