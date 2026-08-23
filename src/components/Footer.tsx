import React from 'react';
import { BrandLogo } from './BrandLogo';
import { AGENCY_INFO, SERVICE_DIVISIONS } from '../data/agencyData';
import { MapPin, Phone, Mail, MessageSquare, Clock, ShieldCheck, ArrowUp, Sparkles } from 'lucide-react';
import bgAerialImg from '../assets/images/bg_mogalakwena_aerial_1787486039451.jpg';

interface FooterProps {
  onOpenBooking: (type?: string) => void;
  onOpenAudit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenAudit }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-800 overflow-hidden">
      
      {/* Background Divide Image & Ambient Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgAerialImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-luminosity filter blur-[0.5px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-950/80" />
        <div 
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Local Business Digital Growth &amp; Compliance Agency. We combine company registration, SARS compliance, CIDB contractor grading, professional branding, high-speed websites, and n8n workflow automations into one unified partner.
            </p>
            <div className="pt-2 flex flex-col gap-2 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>Mapela • Ga-Sekhaolelo • Mokopane • Mahwelereng</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>{AGENCY_INFO.serviceHours}</span>
              </div>
            </div>
          </div>

          {/* Quick Links: Divisions */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold">
              SIX DIVISIONS
            </h4>
            <ul className="space-y-2.5 text-xs">
              {SERVICE_DIVISIONS.map(div => (
                <li key={div.id}>
                  <a href="#services" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="font-mono text-[10px] text-indigo-400">0{div.number}.</span>
                    <span>{div.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold">
              QUICK ACCESS
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#packages" className="hover:text-white transition-colors">14 Package Ladder</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Quote Builder</a></li>
              <li><a href="#sectors" className="hover:text-white transition-colors">Target Sectors</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#automation" className="hover:text-white transition-colors">n8n Automation</a></li>
              <li><button onClick={onOpenAudit} className="hover:text-white transition-colors text-left cursor-pointer">2-Min Audit Tool</button></li>
              <li><button onClick={() => onOpenBooking()} className="text-indigo-400 font-semibold hover:underline text-left cursor-pointer">Book Consultation</button></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold">
              MAIN CONTACT PERSONS
            </h4>
            <div className="space-y-2.5 text-xs">
              {/* Madimetja */}
              <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/60 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">Madimetja</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">WhatsApp Active</span>
                </div>
                <div className="flex items-center justify-between text-slate-300 font-mono text-xs">
                  <a href="tel:+27725469625" className="hover:text-white flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-indigo-400" />
                    <span>072 546 9625</span>
                  </a>
                  <a
                    href={`https://wa.me/27725469625?text=${encodeURIComponent("Hi Madimetja, I'd like a quick business consultation with Oxtailer.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Lionel */}
              <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/60 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">Lionel</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">WhatsApp Active</span>
                </div>
                <div className="flex items-center justify-between text-slate-300 font-mono text-xs">
                  <a href="tel:+27626430542" className="hover:text-white flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-indigo-400" />
                    <span>062 643 0542</span>
                  </a>
                  <a
                    href={`https://wa.me/27626430542?text=${encodeURIComponent("Hi Lionel, I'd like a quick business consultation with Oxtailer.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Refilwe */}
              <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/60 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">Refilwe</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">WhatsApp Active</span>
                </div>
                <div className="flex items-center justify-between text-slate-300 font-mono text-xs">
                  <a href="tel:+27787809677" className="hover:text-white flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-indigo-400" />
                    <span>078 780 9677</span>
                  </a>
                  <a
                    href={`https://wa.me/27787809677?text=${encodeURIComponent("Hi Refilwe, I'd like a quick business consultation with Oxtailer.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-400 pt-1">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>{AGENCY_INFO.email}</span>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking('Free 20-Min Growth & Compliance Audit')}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full text-xs transition-colors shadow-xs cursor-pointer"
                >
                  Schedule Appointment
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimers & Legal Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2 text-center md:text-left">
            <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              © 2026 {AGENCY_INFO.name}. All rights reserved. Registration &amp; compliance is administrative assistance, not regulated legal or tax advice.
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
