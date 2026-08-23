import React, { useState, useRef, useEffect, useCallback } from 'react';
import { TARGET_SECTORS } from '../data/agencyData';
import { 
  HardHat, 
  Home, 
  Utensils, 
  Wheat, 
  Store, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  LayoutGrid, 
  Columns, 
  Sparkles,
  MessageSquare
} from 'lucide-react';

import divisionTechImg from '../assets/images/division_banner_tech_1787485518185.jpg';
import divisionMiningImg from '../assets/images/division_mining_corp_1787485535868.jpg';
import divisionBrandImg from '../assets/images/division_brand_media_1787485551622.jpg';
import bgAgroImg from '../assets/images/bg_agro_farm_fresh_1787486068222.jpg';
import bgLodgeImg from '../assets/images/bg_lodge_hospitality_1787486084188.jpg';

interface SectorsSectionProps {
  onOpenBooking: (type?: string, packageId?: string) => void;
}

export const SectorsSection: React.FC<SectorsSectionProps> = ({ onOpenBooking }) => {
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);
  const [isLiveAutoplay, setIsLiveAutoplay] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const progressTimerRef = useRef<number | null>(null);

  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'contractors-mining': return <HardHat className="w-5 h-5" />;
      case 'property-accommodation': return <Home className="w-5 h-5" />;
      case 'restaurants-car-washes': return <Utensils className="w-5 h-5" />;
      case 'agriculture-poultry': return <Wheat className="w-5 h-5" />;
      case 'retail-hardware': return <Store className="w-5 h-5" />;
      default: return <HardHat className="w-5 h-5" />;
    }
  };

  const getSectorImage = (id: string) => {
    switch (id) {
      case 'contractors-mining': return divisionMiningImg;
      case 'property-accommodation': return bgLodgeImg;
      case 'restaurants-car-washes': return divisionBrandImg;
      case 'agriculture-poultry': return bgAgroImg;
      case 'retail-hardware': return divisionTechImg;
      default: return divisionTechImg;
    }
  };

  const updateScrollState = useCallback(() => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const cardWidth = sliderRef.current.firstElementChild 
      ? (sliderRef.current.firstElementChild as HTMLElement).offsetWidth + 24 
      : clientWidth;
    const index = Math.round(scrollLeft / cardWidth);
    setCurrentIndex(Math.min(Math.max(0, index), TARGET_SECTORS.length - 1));
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => slider.removeEventListener('scroll', updateScrollState);
  }, [viewMode, updateScrollState]);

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
    
    if (scrollLeft >= scrollWidth - clientWidth - 20) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      setCurrentIndex(0);
    } else {
      sliderRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
    setProgress(0);
  }, []);

  // Live Auto-Slider Effect for Sectors
  useEffect(() => {
    if (!isLiveAutoplay || isHovered || viewMode !== 'slider' || TARGET_SECTORS.length <= 1) {
      if (progressTimerRef.current) {
        window.clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
      }
      return;
    }

    const DURATION = 4000; // 4.0 seconds per slide
    const INTERVAL = 50;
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
  }, [isLiveAutoplay, isHovered, viewMode, handleNext]);

  return (
    <section id="sectors" className="relative py-16 md:py-24 bg-white border-b border-slate-100 overflow-hidden">
      {/* Subtle Divide Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#6366f1 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold flex items-center gap-1.5 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                LOCAL ECONOMIC FOCUS
              </span>

              {/* Live Status Badge */}
              {viewMode === 'slider' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {isLiveAutoplay ? (isHovered ? 'Paused (Hover)' : 'Live Slideshow') : 'Slides Paused'}
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Five Priority Sectors We Empower.
            </h2>
            <p className="mt-3 text-slate-500 text-base sm:text-lg">
              Tailored directly around the compliance standards, tender criteria, and customer dynamics of Mapela and Mokopane.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-auto">
            {/* View Mode Toggle */}
            <div className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200 shadow-2xs">
              <button
                onClick={() => setViewMode('slider')}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'slider'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Slideshow View"
              >
                <Columns className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Slideshow</span>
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
          </div>
        </div>

        {/* Controls Bar when in Slider Mode */}
        {viewMode === 'slider' && (
          <div className="flex items-center justify-between gap-4 mb-8 pb-3 border-b border-slate-100">
            {/* Sector Quick Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {TARGET_SECTORS.map((sector, idx) => (
                <button
                  key={sector.id}
                  onClick={() => scrollToCard(idx)}
                  className={`px-3.5 py-1.5 text-xs font-mono font-bold rounded-full border whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                    currentIndex === idx
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-[10px] opacity-75">0{idx + 1}</span>
                  <span>{sector.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-end gap-3 shrink-0">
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
                title={isLiveAutoplay ? "Pause Live Slideshow" : "Resume Live Slideshow"}
              >
                {isLiveAutoplay ? <Pause className="w-3.5 h-3.5 text-emerald-600" /> : <Play className="w-3.5 h-3.5 text-slate-600" />}
                <span>{isLiveAutoplay ? 'Live Active' : 'Paused'}</span>
              </button>

              {/* Counter Indicator */}
              <div className="text-xs font-mono text-slate-500 font-semibold hidden sm:block">
                <span className="text-slate-900 font-bold">{currentIndex + 1}</span> of {TARGET_SECTORS.length} sectors
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full border bg-white border-slate-300 text-slate-900 hover:bg-slate-50 shadow-xs transition-all cursor-pointer active:scale-95"
                  aria-label="Previous sector"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full border bg-slate-900 border-slate-900 text-white hover:bg-indigo-600 shadow-xs transition-all cursor-pointer active:scale-95"
                  aria-label="Next sector"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Live Progress Bar Indicator when in Slider Mode */}
        {viewMode === 'slider' && isLiveAutoplay && !isHovered && (
          <div className="w-full bg-slate-100 h-1.5 rounded-full mb-6 overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-75 ease-linear rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* SECTORS SLIDESHOW CONTAINER (Slider or Grid View) */}
        {viewMode === 'slider' ? (
          <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setTimeout(() => setIsHovered(false), 2500)}
          >
            {/* Horizontal Scroll Track */}
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto pb-8 pt-2 px-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {TARGET_SECTORS.map((sector) => (
                <div
                  key={sector.id}
                  className="w-[88vw] sm:w-[390px] md:w-[420px] lg:w-[440px] shrink-0 snap-start bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-indigo-600 hover:shadow-xl transition-all duration-300 group overflow-hidden"
                >
                  {/* Sector Thumbnail Banner */}
                  <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                    <img
                      src={getSectorImage(sector.id)}
                      alt={sector.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
                    
                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
                      <span className="p-2 rounded-xl bg-white/90 backdrop-blur-xs text-indigo-700 shadow-sm">
                        {getSectorIcon(sector.id)}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-white bg-indigo-600/90 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/20">
                        {sector.eyebrow}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-xs">
                        {sector.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                        {sector.description}
                      </p>

                      {/* Stat Highlight */}
                      <div className="bg-indigo-50/70 p-3.5 rounded-2xl border border-indigo-100 mb-4 text-xs font-mono text-indigo-900 font-bold flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{sector.stat}</span>
                      </div>

                      {/* Key Pain Points */}
                      <div className="space-y-2 mb-6">
                        <div className="font-mono text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                          Common Gaps We Solve:
                        </div>
                        {sector.painPoints.map((pain, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                            <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                            <span>{pain}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-2.5">
                      <div className="text-[11px] font-mono text-indigo-700 font-semibold">
                        Recommended: {sector.recommendedPackage}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenBooking(`Sector Consultation: ${sector.name}`)}
                          className="flex-1 py-3 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-xs rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                        >
                          <span>Book Consultation</span>
                          <ArrowRight className="w-3.5 h-3.5 text-indigo-200" />
                        </button>

                        <a
                          href={`https://wa.me/27725469625?text=${encodeURIComponent(`Hi Madimetja, I'd like to discuss Oxtailer's services for the ${sector.name} sector.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full transition-colors flex items-center justify-center shadow-2xs"
                          title="Enquire on WhatsApp"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Slider Dots Indicator */}
            <div className="flex items-center justify-center gap-2 pt-2">
              {TARGET_SECTORS.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => scrollToCard(dotIdx)}
                  className={`transition-all rounded-full cursor-pointer ${
                    currentIndex === dotIdx
                      ? 'w-7 h-2.5 bg-indigo-600'
                      : 'w-2.5 h-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Go to sector ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Grid View Fallback */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TARGET_SECTORS.map((sector) => (
              <div
                key={sector.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-indigo-600 hover:shadow-xl transition-all group overflow-hidden"
              >
                {/* Sector Thumbnail Banner */}
                <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                  <img
                    src={getSectorImage(sector.id)}
                    alt={sector.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
                  
                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
                    <span className="p-2 rounded-xl bg-white/90 backdrop-blur-xs text-indigo-700 shadow-sm">
                      {getSectorIcon(sector.id)}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-white bg-indigo-600/90 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/20">
                      {sector.eyebrow}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-xs">
                      {sector.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                      {sector.description}
                    </p>

                    {/* Stat Highlight */}
                    <div className="bg-indigo-50/70 p-3.5 rounded-2xl border border-indigo-100 mb-4 text-xs font-mono text-indigo-900 font-bold flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{sector.stat}</span>
                    </div>

                    {/* Key Pain Points */}
                    <div className="space-y-2 mb-6">
                      <div className="font-mono text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                        Common Gaps We Solve:
                      </div>
                      {sector.painPoints.map((pain, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>{pain}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-2.5">
                    <div className="text-[11px] font-mono text-indigo-700 font-semibold">
                      Recommended: {sector.recommendedPackage}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenBooking(`Sector Consultation: ${sector.name}`)}
                        className="flex-1 py-3 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-xs rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                      >
                        <span>Book Sector Consultation</span>
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-200" />
                      </button>

                      <a
                        href={`https://wa.me/27725469625?text=${encodeURIComponent(`Hi Madimetja, I'd like to discuss Oxtailer's services for the ${sector.name} sector.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full transition-colors flex items-center justify-center shadow-2xs"
                        title="Enquire on WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

