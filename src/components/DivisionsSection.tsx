import React, { useState } from 'react';
import { SERVICE_DIVISIONS, AGENCY_INFO } from '../data/agencyData';
import { ServiceDivision } from '../types';
import { 
  FileCheck, 
  Palette, 
  Globe, 
  Megaphone, 
  Camera, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight,
  Sparkles,
  Info,
  MessageSquare,
  Layers,
  ShieldCheck,
  Cpu,
  Eye
} from 'lucide-react';

import divisionTechImg from '../assets/images/division_banner_tech_1787485518185.jpg';
import divisionMiningImg from '../assets/images/division_mining_corp_1787485535868.jpg';
import divisionBrandImg from '../assets/images/division_brand_media_1787485551622.jpg';
import bgOfficeImg from '../assets/images/bg_office_planning_1787486053417.jpg';
import bgAgroImg from '../assets/images/bg_agro_farm_fresh_1787486068222.jpg';
import bgLodgeImg from '../assets/images/bg_lodge_hospitality_1787486084188.jpg';

interface DivisionsSectionProps {
  onOpenBooking: (type?: string, packageId?: string) => void;
  onOpenQuoteBuilder: (packageId?: string) => void;
}

export const DivisionsSection: React.FC<DivisionsSectionProps> = ({
  onOpenBooking,
  onOpenQuoteBuilder,
}) => {
  const [activeDivisionId, setActiveDivisionId] = useState<string>('div-1');
  const [filterTag, setFilterTag] = useState<'All' | 'Consulting' | 'Technical'>('All');

  const getIcon = (name: string) => {
    switch (name) {
      case 'FileCheck': return <FileCheck className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'Megaphone': return <Megaphone className="w-5 h-5" />;
      case 'Camera': return <Camera className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      default: return <FileCheck className="w-5 h-5" />;
    }
  };

  const getDivisionImage = (id: string) => {
    switch (id) {
      case 'div-1': return bgOfficeImg; // Division 1: Company Registration & Statutory Compliance
      case 'div-2': return divisionBrandImg; // Division 2: Brand Identity & Graphic Design
      case 'div-3': return divisionTechImg; // Division 3: Web Presence & Digital Marketing
      case 'div-4': return divisionMiningImg; // Division 4: Tender Readiness & Growth Strategy
      case 'div-5': return bgLodgeImg; // Division 5: Media, Photography & Creative Production
      case 'div-6': return divisionTechImg; // Division 6: Workflow Automation & CRM Setup
      default: return divisionTechImg;
    }
  };

  const filteredDivisions = SERVICE_DIVISIONS.filter(div => {
    if (filterTag === 'All') return true;
    if (filterTag === 'Consulting') return div.tag.includes('Consulting');
    if (filterTag === 'Technical') return div.tag.includes('Technical');
    return true;
  });

  const activeDivision = SERVICE_DIVISIONS.find(d => d.id === activeDivisionId) || SERVICE_DIVISIONS[0];

  return (
    <section id="services" className="relative py-16 md:py-24 bg-slate-50 border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide Image & Ambient Texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgOfficeImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -top-32 -left-32 w-1/2 h-full object-cover opacity-[0.035] mix-blend-multiply filter blur-[1px]"
        />
        <div 
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-slate-200/50 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold flex items-center gap-1.5 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                COMPREHENSIVE SERVICE CATALOGUE
              </span>
              <span className="text-xs font-mono text-slate-400">6 Connected Divisions</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Six Specialized Divisions.
            </h2>
            <p className="mt-3 text-slate-500 text-base sm:text-lg">
              Structured to clearly differentiate <strong className="text-slate-900 font-semibold">Consulting Services</strong> (expert statutory and technical guidance) from <strong className="text-slate-900 font-semibold">Technical Services</strong> (digital assets, code, photography &amp; automations built).
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-slate-200 shrink-0 self-start md:self-auto shadow-xs">
            {(['All', 'Consulting', 'Technical'] as const).map((tag) => (
              <button
                key={tag}
                onClick={() => setFilterTag(tag)}
                className={`px-3.5 py-1.5 text-xs font-mono font-bold rounded-full transition-colors cursor-pointer ${
                  filterTag === tag
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tag === 'All' ? 'All Divisions' : `${tag} Work`}
              </button>
            ))}
          </div>
        </div>

        {/* Division Selector Grid / Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {SERVICE_DIVISIONS.map((div) => {
            const isSelected = div.id === activeDivisionId;
            return (
              <button
                key={div.id}
                onClick={() => setActiveDivisionId(div.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer group relative overflow-hidden ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-indigo-950/20 -translate-y-1'
                    : 'bg-white text-slate-700 border-slate-200/80 hover:border-indigo-300 hover:bg-white shadow-xs'
                }`}
              >
                {/* Background image preview hover watermark */}
                <img
                  src={getDivisionImage(div.id)}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${
                    isSelected ? 'opacity-15 mix-blend-luminosity' : 'opacity-0 group-hover:opacity-10'
                  }`}
                />

                <div className="relative z-10 flex items-center justify-between w-full mb-3">
                  <span className={`p-2 rounded-xl transition-colors ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-indigo-600 group-hover:bg-indigo-50'
                  }`}>
                    {getIcon(div.iconName)}
                  </span>
                  <span className={`font-mono text-xs font-bold ${
                    isSelected ? 'text-indigo-300' : 'text-slate-400'
                  }`}>
                    0{div.number}
                  </span>
                </div>
                
                <div className="relative z-10">
                  <h4 className="font-bold text-sm tracking-tight line-clamp-1">
                    {div.title}
                  </h4>
                  <p className={`text-[11px] font-mono mt-1 ${
                    isSelected ? 'text-indigo-200' : 'text-slate-400'
                  }`}>
                    {div.startingPrice}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Division In-Depth Card with Visual Divide Background */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-indigo-100/60 overflow-hidden relative">
          
          {/* Top Visual Hero Banner for the Active Division */}
          <div className="relative h-44 sm:h-56 md:h-64 w-full overflow-hidden bg-slate-900">
            <img
              src={getDivisionImage(activeDivision.id)}
              alt={activeDivision.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 opacity-70"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

            {/* Floating Banner Details */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-white bg-indigo-600 px-3 py-1 rounded-md shadow-xs">
                    DIVISION 0{activeDivision.number}
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-3 py-1 rounded-md backdrop-blur-xs">
                    {activeDivision.tag}
                  </span>
                  <span className="font-mono text-xs text-slate-200 bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-md backdrop-blur-xs">
                    Starting {activeDivision.startingPrice}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-xs">
                  {activeDivision.title}
                </h3>
              </div>

              <div className="hidden sm:flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-mono text-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                <span>Limpopo Business Ready</span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left side: Overview & Deliverables */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="font-medium text-base sm:text-lg text-indigo-600">
                    {activeDivision.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                    {activeDivision.description}
                  </p>
                </div>

                {/* Deliverable Items Checklist */}
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    What is Included in This Division:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeDivision.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-slate-50 hover:bg-indigo-50/40 p-3.5 rounded-xl border border-slate-200/80 transition-colors">
                        <span className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right side: Best Suited For & Fast Actions */}
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">
                    WHO THIS IS BEST SUITED FOR
                  </span>
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    {activeDivision.bestSuitedFor}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-xs uppercase tracking-wider font-bold text-slate-400 block mb-2">
                    PRIMARY PACKAGES USING THIS DIVISION
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeDivision.targetPackages.map((pkg, idx) => (
                      <span key={idx} className="font-mono text-[11px] font-medium bg-white text-slate-700 px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
                        {pkg}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    onClick={() => onOpenBooking(`Division 0${activeDivision.number}: ${activeDivision.title}`)}
                    className="w-full py-3.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm rounded-full shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Book Consultation for Division 0{activeDivision.number}</span>
                    <ArrowRight className="w-4 h-4 text-indigo-300" />
                  </button>

                  <button
                    onClick={() => onOpenQuoteBuilder()}
                    className="w-full py-3 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold text-xs rounded-full transition-colors cursor-pointer shadow-xs"
                  >
                    Customize in Interactive Quote Calculator
                  </button>

                  <div className="pt-1 text-center">
                    <p className="text-[11px] font-mono text-slate-400 mb-1.5">Enquire via WhatsApp directly:</p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <a
                        href={`https://wa.me/27725469625?text=${encodeURIComponent(`Hi Madimetja, I'd like to enquire about Division 0${activeDivision.number} (${activeDivision.title}).`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold rounded-full transition-colors flex items-center gap-1.5 shadow-2xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Madimetja</span>
                      </a>
                      <a
                        href={`https://wa.me/27626430542?text=${encodeURIComponent(`Hi Lionel, I'd like to enquire about Division 0${activeDivision.number} (${activeDivision.title}).`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold rounded-full transition-colors flex items-center gap-1.5 shadow-2xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Lionel</span>
                      </a>
                      <a
                        href={`https://wa.me/27787809677?text=${encodeURIComponent(`Hi Refilwe, I'd like to enquire about Division 0${activeDivision.number} (${activeDivision.title}).`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold rounded-full transition-colors flex items-center gap-1.5 shadow-2xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Refilwe</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
