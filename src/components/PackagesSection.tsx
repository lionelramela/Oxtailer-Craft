import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PACKAGE_TIERS } from '../data/agencyData';
import { PackageTier } from '../types';
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  Shield, 
  Calculator, 
  ChevronLeft, 
  ChevronRight, 
  SlidersHorizontal,
  LayoutGrid,
  Columns,
  Play,
  Pause,
  Radio,
  MessageSquare,
  Package,
  Layers,
  Zap,
  Award
} from 'lucide-react';
import bgOfficeImg from '../assets/images/bg_office_planning_1787486053417.jpg';

interface PackagesSectionProps {
  onOpenBooking: (type?: string, packageId?: string) => void;
  onOpenQuoteBuilder: (packageId?: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onOpenBooking,
  onOpenQuoteBuilder,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);
  const [isLiveAutoplay, setIsLiveAutoplay] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const progressTimerRef = useRef<number | null>(null);

  const categories = [
    'All',
    'Registration & Setup',
    'Tender & Sector Ready',
    'Growth & Retainer',
    'Workflow Automation'
  ];

  const filteredPackages = selectedCategory === 'All'
    ? PACKAGE_TIERS
    : PACKAGE_TIERS.filter(p => p.category === selectedCategory);

  const updateScrollState = useCallback(() => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    // Calculate approximate active card index
    const cardWidth = sliderRef.current.firstElementChild 
      ? (sliderRef.current.firstElementChild as HTMLElement).offsetWidth + 24 
      : clientWidth;
    const index = Math.round(scrollLeft / cardWidth);
    setCurrentIndex(Math.min(Math.max(0, index), filteredPackages.length - 1));
  }, [filteredPackages.length]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => slider.removeEventListener('scroll', updateScrollState);
  }, [filteredPackages, viewMode, updateScrollState]);

  // Reset scroll on category change
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    setCurrentIndex(0);
    setProgress(0);
  }, [selectedCategory]);

  const scrollToCard = (index: number) => {
    if (!sliderRef.current) return;
    const cards = sliderRef.current.children;
    if (cards[index]) {
      (cards[index] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start'
      });
      setProgress(0);
    }
  };

  const handlePrev = () => {
    if (!sliderRef.current) return;
    const cardWidth = sliderRef.current.firstElementChild 
      ? (sliderRef.current.firstElementChild as HTMLElement).offsetWidth + 24 
      : 360;
    
    if (sliderRef.current.scrollLeft <= 10) {
      // Loop to end
      sliderRef.current.scrollTo({ left: sliderRef.current.scrollWidth, behavior: 'smooth' });
    } else {
      sliderRef.current.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    }
    setProgress(0);
  };

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    const cardWidth = sliderRef.current.firstElementChild 
      ? (sliderRef.current.firstElementChild as HTMLElement).offsetWidth + 24 
      : 360;
    
    // If at the end, smoothly loop back to start
    if (scrollLeft >= scrollWidth - clientWidth - 20) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      setCurrentIndex(0);
    } else {
      sliderRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
    setProgress(0);
  }, []);

  // Live Auto-Slider Effect
  useEffect(() => {
    if (!isLiveAutoplay || isHovered || viewMode !== 'slider' || filteredPackages.length <= 1) {
      if (progressTimerRef.current) {
        window.clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
      }
      return;
    }

    const DURATION = 3800; // 3.8 seconds per slide
    const INTERVAL = 50; // update progress every 50ms
    const step = (INTERVAL / DURATION) * 100;

    progressTimerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + step;
      });
    }, INTERVAL);

    return () => {
      if (progressTimerRef.current) {
        window.clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
      }
    };
  }, [isLiveAutoplay, isHovered, viewMode, filteredPackages.length, handleNext]);

  return (
    <section id="packages" className="relative py-16 md:py-24 bg-white border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide Image & Ambient Dot Matrix */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgOfficeImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -top-32 -right-32 w-1/2 h-2/3 object-cover opacity-[0.035] mix-blend-multiply filter blur-[1px]"
        />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                PRICING &amp; PACKAGES LADDER
              </span>
              
              {/* Live Badge */}
              {viewMode === 'slider' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {isLiveAutoplay ? (isHovered ? 'Paused (Hover)' : 'Live Slides') : 'Slide Paused'}
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              A Transparent Ladder, Not One-Size-Fits-All.
            </h2>
            <p className="mt-3 text-slate-500 text-base sm:text-lg">
              Start exactly where your business is today. Experience live automatic walkthroughs, swipe cards manually, or open the interactive quote calculator.
            </p>
          </div>

          {/* Action & View Mode Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-auto">
            {/* View Mode Toggle */}
            <div className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200">
              <button
                onClick={() => setViewMode('slider')}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'slider'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Slider View"
              >
                <Columns className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Slider View</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grid View</span>
              </button>
            </div>

            {/* Quick Quote Calculator Trigger */}
            <button
              onClick={() => onOpenQuoteBuilder()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-xs font-mono uppercase tracking-wider rounded-full shadow-xs transition-colors cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-indigo-300" />
              <span>Quote Calculator</span>
            </button>
          </div>
        </div>

        {/* Controls Bar: Category Tabs + Slider Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-3 border-b border-slate-100">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-full border whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Slider Controls (When in Slider Mode) */}
          {viewMode === 'slider' && (
            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              {/* Play / Pause Autoplay Button */}
              <button
                onClick={() => {
                  setIsLiveAutoplay(!isLiveAutoplay);
                  setProgress(0);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  isLiveAutoplay 
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100' 
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
                title={isLiveAutoplay ? "Pause Live Slides" : "Resume Live Slides"}
              >
                {isLiveAutoplay ? <Pause className="w-3.5 h-3.5 text-emerald-600" /> : <Play className="w-3.5 h-3.5 text-slate-600" />}
                <span>{isLiveAutoplay ? 'Live Active' : 'Paused'}</span>
              </button>

              {/* Counter Indicator */}
              <div className="text-xs font-mono text-slate-500 font-semibold">
                <span className="text-slate-900 font-bold">{currentIndex + 1}</span> of {filteredPackages.length} packages
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full border bg-white border-slate-300 text-slate-900 hover:bg-slate-50 shadow-xs transition-all cursor-pointer active:scale-95"
                  aria-label="Previous package"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full border bg-slate-900 border-slate-900 text-white hover:bg-indigo-600 shadow-xs transition-all cursor-pointer active:scale-95"
                  aria-label="Next package"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live Progress Bar Indicator when in Slider Mode */}
        {viewMode === 'slider' && isLiveAutoplay && !isHovered && (
          <div className="w-full bg-slate-100 h-1 rounded-full mb-6 overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-75 ease-linear rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* PACKAGE CARDS CONTAINER (Slider or Grid View) */}
        {viewMode === 'slider' ? (
          <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setTimeout(() => setIsHovered(false), 2000)}
          >
            {/* Horizontal Scroll Track */}
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto pb-8 pt-4 px-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredPackages.map((pkg, idx) => {
                const isFeatured = pkg.highlight;
                return (
                  <div
                    key={pkg.id}
                    className={`w-[85vw] sm:w-[380px] md:w-[410px] lg:w-[420px] shrink-0 snap-start bg-white rounded-3xl p-7 flex flex-col justify-between relative transition-all duration-300 border ${
                      isFeatured
                        ? 'border-indigo-600 shadow-2xl shadow-indigo-100 ring-4 ring-indigo-50 -translate-y-1'
                        : 'border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-lg'
                    }`}
                  >
                    {/* Badge if present */}
                    {pkg.badge && (
                      <div className="absolute -top-3.5 left-7 bg-indigo-600 text-white text-[10px] font-mono uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-xs">
                        ★ {pkg.badge}
                      </div>
                    )}

                    <div>
                      {/* Category Pill & ID */}
                      <div className="flex items-center justify-between mb-3 text-xs font-mono">
                        <span className="text-slate-400 uppercase tracking-wider font-semibold">
                          {pkg.category}
                        </span>
                        {pkg.isMonthly && (
                          <span className="bg-indigo-50 text-indigo-700 font-bold px-2.5 py-0.5 rounded-full border border-indigo-100">
                            Monthly Retainer
                          </span>
                        )}
                      </div>

                      {/* Package Name */}
                      <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                        {pkg.name}
                      </h3>

                      {/* Price */}
                      <div className="flex items-baseline gap-1.5 mb-3">
                        <span className="font-mono text-3xl font-extrabold text-slate-900">
                          {pkg.price}
                        </span>
                        {pkg.priceSubtext && (
                          <span className="text-xs font-mono font-bold text-slate-500">
                            {pkg.priceSubtext}
                          </span>
                        )}
                      </div>

                      {/* Setup Fee if applicable */}
                      {pkg.setupFee && (
                        <div className="font-mono text-[11px] text-slate-500 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100 mb-3">
                          {pkg.setupFee}
                        </div>
                      )}

                      {/* Best For description */}
                      <p className="text-xs sm:text-sm text-slate-600 mb-6 italic border-l-2 border-indigo-600 pl-2.5 bg-indigo-50/40 py-1 rounded-r-lg">
                        {pkg.bestFor}
                      </p>

                      {/* Features List */}
                      <div className="space-y-2.5 mb-6">
                        <div className="font-mono text-[11px] uppercase font-bold text-slate-900 tracking-wider">
                          Included in Scope:
                        </div>
                        {pkg.features.map((feature, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                            <span className="p-0.5 rounded-full bg-indigo-50 text-indigo-600 shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <span className="leading-snug">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="pt-4 border-t border-slate-100 space-y-2.5">
                      <button
                        onClick={() => onOpenBooking(`Package Consultation: ${pkg.name} (${pkg.price})`, pkg.id)}
                        className={`w-full py-3.5 font-semibold text-xs sm:text-sm rounded-full shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          isFeatured
                            ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-200'
                            : 'bg-slate-900 hover:bg-indigo-600 text-white'
                        }`}
                      >
                        <span>Book Strategy Call for {pkg.name}</span>
                        <ArrowRight className="w-4 h-4 text-indigo-200" />
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenQuoteBuilder(pkg.id)}
                          className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-mono text-[11px] font-semibold rounded-full border border-slate-200 transition-colors cursor-pointer text-center"
                        >
                          Customize in Calculator
                        </button>
                        
                        <a
                          href={`https://wa.me/27725469625?text=${encodeURIComponent(`Hi Madimetja, I'm interested in the ${pkg.name} package (${pkg.price}) at Oxtailer.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full transition-colors flex items-center justify-center"
                          title="Ask about this package on WhatsApp"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        </a>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Slider Dots Indicator */}
            <div className="flex items-center justify-center gap-2 pt-2">
              {filteredPackages.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => scrollToCard(dotIdx)}
                  className={`transition-all rounded-full cursor-pointer ${
                    currentIndex === dotIdx
                      ? 'w-7 h-2.5 bg-indigo-600'
                      : 'w-2.5 h-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Grid View Fallback */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => {
              const isFeatured = pkg.highlight;
              return (
                <div
                  key={pkg.id}
                  className={`bg-white rounded-3xl p-7 flex flex-col justify-between relative transition-all duration-200 border ${
                    isFeatured
                      ? 'border-indigo-600 shadow-2xl shadow-indigo-100 ring-4 ring-indigo-50 -translate-y-1'
                      : 'border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-lg'
                  }`}
                >
                  {/* Badge if present */}
                  {pkg.badge && (
                    <div className="absolute -top-3.5 left-7 bg-indigo-600 text-white text-[10px] font-mono uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-xs">
                      ★ {pkg.badge}
                    </div>
                  )}

                  <div>
                    {/* Category Pill & ID */}
                    <div className="flex items-center justify-between mb-3 text-xs font-mono">
                      <span className="text-slate-400 uppercase tracking-wider font-semibold">
                        {pkg.category}
                      </span>
                      {pkg.isMonthly && (
                        <span className="bg-indigo-50 text-indigo-700 font-bold px-2.5 py-0.5 rounded-full border border-indigo-100">
                          Monthly Retainer
                        </span>
                      )}
                    </div>

                    {/* Package Name */}
                    <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                      {pkg.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span className="font-mono text-3xl font-extrabold text-slate-900">
                        {pkg.price}
                      </span>
                      {pkg.priceSubtext && (
                        <span className="text-xs font-mono font-bold text-slate-500">
                          {pkg.priceSubtext}
                        </span>
                      )}
                    </div>

                    {/* Setup Fee if applicable */}
                    {pkg.setupFee && (
                      <div className="font-mono text-[11px] text-slate-500 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100 mb-3">
                        {pkg.setupFee}
                      </div>
                    )}

                    {/* Best For description */}
                    <p className="text-xs sm:text-sm text-slate-600 mb-6 italic border-l-2 border-indigo-600 pl-2.5 bg-indigo-50/40 py-1 rounded-r-lg">
                      {pkg.bestFor}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2.5 mb-6">
                      <div className="font-mono text-[11px] uppercase font-bold text-slate-900 tracking-wider">
                        Included in Scope:
                      </div>
                      {pkg.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <span className="p-0.5 rounded-full bg-indigo-50 text-indigo-600 shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span className="leading-snug">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="pt-4 border-t border-slate-100 space-y-2.5">
                    <button
                      onClick={() => onOpenBooking(`Package Consultation: ${pkg.name} (${pkg.price})`, pkg.id)}
                      className={`w-full py-3.5 font-semibold text-xs sm:text-sm rounded-full shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isFeatured
                          ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-200'
                          : 'bg-slate-900 hover:bg-indigo-600 text-white'
                      }`}
                    >
                      <span>Book Strategy Call for {pkg.name}</span>
                      <ArrowRight className="w-4 h-4 text-indigo-200" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenQuoteBuilder(pkg.id)}
                        className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-mono text-[11px] font-semibold rounded-full border border-slate-200 transition-colors cursor-pointer text-center"
                      >
                        Customize in Calculator
                      </button>
                      
                      <a
                        href={`https://wa.me/27725469625?text=${encodeURIComponent(`Hi Madimetja, I'm interested in the ${pkg.name} package (${pkg.price}) at Oxtailer.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full transition-colors flex items-center justify-center"
                        title="Ask about this package on WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      </a>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Note on Disbursements */}
        <div className="mt-12 p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3 text-xs text-slate-500 font-mono">
          <Shield className="w-5 h-5 text-indigo-600 shrink-0" />
          <span>
            <strong className="text-slate-700">Transparency Guarantee:</strong> CIPC name reservations, SARS returns, CIDB statutory fees, official web hosting renewals, and Meta/Google ad spend are billed at direct cost with no hidden surcharges.
          </span>
        </div>

      </div>
    </section>
  );
};

