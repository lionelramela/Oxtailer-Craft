import React, { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { AGENCY_INFO } from '../data/agencyData';
import { Phone, MessageSquare, Calendar, Menu, X, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import bgAerialImg from '../assets/images/bg_mogalakwena_aerial_1787486039451.jpg';

interface HeaderProps {
  onOpenBooking: (consultationType?: string, packageId?: string) => void;
  onOpenAudit: () => void;
  onOpenQuoteBuilder: (packageId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenAudit,
  onOpenQuoteBuilder
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Packages & Pricing', href: '#packages' },
    { label: 'Quote Builder', href: '#calculator', onClick: () => onOpenQuoteBuilder() },
    { label: 'Sectors', href: '#sectors' },
    { label: 'Case Studies', href: '#testimonials' },
    { label: 'Automation', href: '#automation' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-xs">
      {/* Top Regional Announcement Bar */}
      <div className="relative bg-slate-950 text-slate-300 text-xs py-1.5 px-4 border-b border-slate-800/80 overflow-hidden">
        {/* Ambient Top Bar Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <img
            src={bgAerialImg}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover mix-blend-luminosity"
          />
        </div>
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />

        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 relative z-10">
          <div className="flex items-center gap-2 font-mono">
            <span className="inline-flex items-center gap-1 text-indigo-400 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              REGIONAL SERVICE:
            </span>
            <span className="text-slate-300">Mapela • Ga-Sekhaolelo • Mokopane • Mahwelereng (Limpopo)</span>
          </div>
          <div className="hidden md:flex items-center gap-2.5 text-[11px] font-mono text-slate-300">
            <span className="text-slate-400 font-semibold">WhatsApp:</span>
            <a 
              href={`https://wa.me/27725469625?text=${encodeURIComponent("Hi Madimetja, I'd like a quick business consultation with Oxtailer.")}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1 font-semibold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60"
            >
              <MessageSquare className="w-3 h-3 text-emerald-400" /> Madimetja: 072 546 9625
            </a>
            <a 
              href={`https://wa.me/27626430542?text=${encodeURIComponent("Hi Lionel, I'd like a quick business consultation with Oxtailer.")}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1 font-semibold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60"
            >
              <MessageSquare className="w-3 h-3 text-emerald-400" /> Lionel: 062 643 0542
            </a>
            <a 
              href={`https://wa.me/27787809677?text=${encodeURIComponent("Hi Refilwe, I'd like a quick business consultation with Oxtailer.")}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1 font-semibold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60"
            >
              <MessageSquare className="w-3 h-3 text-emerald-400" /> Refilwe: 078 780 9677
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar with Background Layers */}
      <div className={`relative w-full transition-all duration-300 overflow-hidden ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm shadow-slate-200/50 py-3 border-b border-slate-200/80' 
          : 'bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100'
      }`}>
        
        {/* Subtle Ambient Background Watermark & Dot Grid */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src={bgAerialImg}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute -top-10 right-0 w-1/3 h-32 object-cover opacity-[0.03] mix-blend-multiply filter blur-[1px]"
          />
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 relative z-10">
          <a href="#top" className="focus:outline-none">
            <BrandLogo />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                className="transition-colors hover:text-indigo-600 font-semibold text-slate-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenAudit}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold tracking-wider text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-full border border-indigo-100 transition-all cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              FREE AUDIT
            </button>

            <button
              onClick={() => onOpenBooking('Free 20-Min Growth & Compliance Audit')}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-indigo-600 rounded-full shadow-sm transition-all transform active:scale-95 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-indigo-300" />
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenBooking('Free 20-Min Growth & Compliance Audit')}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-slate-900 rounded-full sm:hidden"
            >
              <Calendar className="w-3.5 h-3.5 text-indigo-300" />
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="relative lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 py-6 space-y-4 overflow-hidden">
          {/* Mobile Drawer Background Texture */}
          <div className="absolute inset-0 pointer-events-none">
            <div 
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
                backgroundSize: '20px 20px'
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col space-y-3 font-medium text-base">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                className="py-2 border-b border-slate-50 text-slate-800 hover:text-indigo-600 font-semibold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="relative z-10 pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAudit();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-indigo-700 bg-indigo-50 rounded-full border border-indigo-100 shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Run Free 2-Min Visibility Audit
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking('Free 20-Min Growth & Compliance Audit');
              }}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-slate-900 rounded-full shadow hover:bg-indigo-600 transition-colors"
            >
              <Calendar className="w-4 h-4 text-indigo-300" />
              Book Growth Consultation
            </button>

            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">Direct WhatsApp Contacts</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <a
                  href={`https://wa.me/27725469625?text=${encodeURIComponent("Hi Madimetja, I would like to enquire about your services with Oxtailer.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-slate-800 bg-emerald-50 hover:bg-emerald-100 rounded-2xl border border-emerald-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Madimetja</span>
                  </span>
                  <span className="font-mono text-xs text-emerald-700">072 546 9625</span>
                </a>
                <a
                  href={`https://wa.me/27626430542?text=${encodeURIComponent("Hi Lionel, I would like to enquire about your services with Oxtailer.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-slate-800 bg-emerald-50 hover:bg-emerald-100 rounded-2xl border border-emerald-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Lionel</span>
                  </span>
                  <span className="font-mono text-xs text-emerald-700">062 643 0542</span>
                </a>
                <a
                  href={`https://wa.me/27787809677?text=${encodeURIComponent("Hi Refilwe, I would like to enquire about your services with Oxtailer.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-slate-800 bg-emerald-50 hover:bg-emerald-100 rounded-2xl border border-emerald-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Refilwe</span>
                  </span>
                  <span className="font-mono text-xs text-emerald-700">078 780 9677</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
