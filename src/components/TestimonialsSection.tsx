import React, { useState, useRef, useEffect, useCallback } from 'react';
import { TESTIMONIALS } from '../data/agencyData';
import { TestimonialCaseStudy } from '../types';
import { 
  Star, 
  CheckCircle, 
  Quote, 
  PlusCircle, 
  Sparkles, 
  Building2, 
  MapPin, 
  TrendingUp, 
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  LayoutGrid,
  Columns,
  Award,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';
import bgLodgeImg from '../assets/images/bg_lodge_hospitality_1787486084188.jpg';

interface TestimonialsSectionProps {
  onOpenBooking: (type?: string) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenBooking }) => {
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [allReviews, setAllReviews] = useState<TestimonialCaseStudy[]>(TESTIMONIALS);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);
  const [isLiveAutoplay, setIsLiveAutoplay] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const progressTimerRef = useRef<number | null>(null);

  // Form state for new review
  const [newClientName, setNewClientName] = useState('');
  const [newBusinessName, setNewBusinessName] = useState('');
  const [newSector, setNewSector] = useState<TestimonialCaseStudy['sector']>('Contractors & Mining');
  const [newLocation, setNewLocation] = useState('Mapela');
  const [newRating, setNewRating] = useState(5);
  const [newPackage, setNewPackage] = useState('Professional Business');
  const [newQuote, setNewQuote] = useState('');
  const [newResult, setNewResult] = useState('');

  const sectors = [
    'All',
    'Contractors & Mining',
    'Property & Accommodation',
    'Restaurants & Car Washes',
    'Agriculture & Poultry',
    'Retail & Hardware'
  ];

  const filteredReviews = selectedSector === 'All'
    ? allReviews
    : allReviews.filter(t => t.sector === selectedSector);

  const updateScrollState = useCallback(() => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const cardWidth = sliderRef.current.firstElementChild 
      ? (sliderRef.current.firstElementChild as HTMLElement).offsetWidth + 24 
      : clientWidth;
    const index = Math.round(scrollLeft / cardWidth);
    setCurrentIndex(Math.min(Math.max(0, index), filteredReviews.length - 1));
  }, [filteredReviews.length]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => slider.removeEventListener('scroll', updateScrollState);
  }, [filteredReviews, viewMode, updateScrollState]);

  // Reset scroll on sector change
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    setCurrentIndex(0);
    setProgress(0);
  }, [selectedSector]);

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

  // Live Auto-Slider Effect for Reviews
  useEffect(() => {
    if (!isLiveAutoplay || isHovered || viewMode !== 'slider' || filteredReviews.length <= 1) {
      if (progressTimerRef.current) {
        window.clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
      }
      return;
    }

    const DURATION = 4200; // 4.2 seconds per testimonial slide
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
  }, [isLiveAutoplay, isHovered, viewMode, filteredReviews.length, handleNext]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName || !newBusinessName || !newQuote) {
      alert('Please fill in your name, company name and review message.');
      return;
    }

    const created: TestimonialCaseStudy = {
      id: `test-${Date.now()}`,
      clientName: newClientName,
      businessName: newBusinessName,
      sector: newSector,
      location: newLocation,
      rating: newRating,
      packageUsed: newPackage,
      quote: newQuote,
      verifiedResult: newResult || 'Delivered on time with verified compliance.',
      metricLabel: 'Customer Rating',
      metricValue: '5.0 ★ Verified',
      date: 'Just Now',
      avatarSeed: newClientName.split(' ')[0] || 'Client'
    };

    setAllReviews([created, ...allReviews]);
    setIsSubmitModalOpen(false);
    // Reset
    setNewClientName('');
    setNewBusinessName('');
    setNewQuote('');
    setNewResult('');
  };

  return (
    <section id="testimonials" className="relative py-16 md:py-24 bg-slate-50 border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide Image & Ambient Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgLodgeImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -bottom-32 -right-32 w-1/2 h-2/3 object-cover opacity-[0.03] mix-blend-multiply filter blur-[1px]"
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
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                PROVEN LOCAL CASE STUDIES &amp; REVIEWS
              </span>

              {/* Live Status Badge */}
              {viewMode === 'slider' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {isLiveAutoplay ? (isHovered ? 'Paused (Hover)' : 'Live Slideshow') : 'Slides Paused'}
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Real Businesses. Real Revenue Results.
            </h2>
            <p className="mt-3 text-slate-500 text-base sm:text-lg">
              Live feedback from local entrepreneurs and contractors across Mapela, Ga-Sekhaolelo, Mokopane, and Mahwelereng who transformed their businesses with Oxtailer.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-auto">
            {/* View Mode Toggle */}
            <div className="inline-flex items-center bg-white p-1 rounded-full border border-slate-200 shadow-2xs">
              <button
                onClick={() => setViewMode('slider')}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'slider'
                    ? 'bg-slate-900 text-white shadow-xs'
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
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grid View</span>
              </button>
            </div>

            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
            >
              <PlusCircle className="w-4 h-4 text-indigo-600" />
              <span>Submit Review</span>
            </button>
          </div>
        </div>

        {/* Controls Bar: Sector Filter Tabs + Slideshow Nav Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-3 border-b border-slate-200">
          {/* Sector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {sectors.map((sec) => (
              <button
                key={sec}
                onClick={() => setSelectedSector(sec)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-full border whitespace-nowrap transition-all cursor-pointer ${
                  selectedSector === sec
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {sec}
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
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
                title={isLiveAutoplay ? "Pause Live Slideshow" : "Resume Live Slideshow"}
              >
                {isLiveAutoplay ? <Pause className="w-3.5 h-3.5 text-emerald-600" /> : <Play className="w-3.5 h-3.5 text-slate-600" />}
                <span>{isLiveAutoplay ? 'Live Active' : 'Paused'}</span>
              </button>

              {/* Counter Indicator */}
              <div className="text-xs font-mono text-slate-500 font-semibold">
                <span className="text-slate-900 font-bold">{currentIndex + 1}</span> of {filteredReviews.length} reviews
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full border bg-white border-slate-300 text-slate-900 hover:bg-slate-100 shadow-xs transition-all cursor-pointer active:scale-95"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full border bg-slate-900 border-slate-900 text-white hover:bg-indigo-600 shadow-xs transition-all cursor-pointer active:scale-95"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live Progress Bar Indicator when in Slider Mode */}
        {viewMode === 'slider' && isLiveAutoplay && !isHovered && (
          <div className="w-full bg-slate-200 h-1 rounded-full mb-6 overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-75 ease-linear rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* REVIEWS SLIDESHOW CONTAINER (Slider or Grid View) */}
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
              {filteredReviews.map((item) => (
                <div
                  key={item.id}
                  className="w-[85vw] sm:w-[380px] md:w-[410px] lg:w-[420px] shrink-0 snap-start bg-white rounded-3xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 hover:shadow-xl transition-all duration-300 relative"
                >
                  <div>
                    {/* Sector badge & Star Rating */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                        {item.sector}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        ))}
                      </div>
                    </div>

                    {/* Metric Callout Pill */}
                    <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 mb-4 flex items-center justify-between">
                      <div>
                        <span className="font-mono text-[10px] uppercase text-slate-400 block font-semibold">
                          {item.metricLabel}
                        </span>
                        <span className="font-mono text-base font-extrabold text-slate-900">
                          {item.metricValue}
                        </span>
                      </div>
                      <TrendingUp className="w-5 h-5 text-indigo-600" />
                    </div>

                    {/* Quote Text */}
                    <div className="relative mb-4">
                      <Quote className="w-6 h-6 text-indigo-100 absolute -top-2 -left-1 -z-0 opacity-80" />
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic relative z-10 pl-2">
                        "{item.quote}"
                      </p>
                    </div>

                    {/* Verified Deliverable */}
                    <div className="p-3 rounded-xl bg-indigo-50/50 border border-indigo-100 text-[11px] text-indigo-900 font-medium flex items-start gap-2 mb-4">
                      <CheckCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{item.verifiedResult}</span>
                    </div>
                  </div>

                  {/* Author Footer */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                        {item.clientName}
                      </h4>
                      <p className="text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                        <Building2 className="w-3 h-3 text-indigo-600" />
                        {item.businessName}
                      </p>
                      <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-indigo-500" />
                        {item.location} • {item.packageUsed}
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Slider Dots Indicator */}
            <div className="flex items-center justify-center gap-2 pt-2">
              {filteredReviews.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => scrollToCard(dotIdx)}
                  className={`transition-all rounded-full cursor-pointer ${
                    currentIndex === dotIdx
                      ? 'w-7 h-2.5 bg-indigo-600'
                      : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to review ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Grid View Fallback */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 hover:shadow-lg transition-all"
              >
                <div>
                  {/* Sector badge & Star Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                      {item.sector}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      ))}
                    </div>
                  </div>

                  {/* Metric Callout Pill */}
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 mb-4 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-slate-400 block font-semibold">
                        {item.metricLabel}
                      </span>
                      <span className="font-mono text-base font-extrabold text-slate-900">
                        {item.metricValue}
                      </span>
                    </div>
                    <TrendingUp className="w-5 h-5 text-indigo-600" />
                  </div>

                  {/* Quote Text */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-4">
                    "{item.quote}"
                  </p>

                  {/* Verified Deliverable */}
                  <div className="p-3 rounded-xl bg-indigo-50/50 border border-indigo-100 text-[11px] text-indigo-900 font-medium flex items-start gap-2 mb-4">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{item.verifiedResult}</span>
                  </div>
                </div>

                {/* Author Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                      {item.clientName}
                    </h4>
                    <p className="text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                      <Building2 className="w-3 h-3 text-indigo-600" />
                      {item.businessName}
                    </p>
                    <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-indigo-500" />
                      {item.location} • {item.packageUsed}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Submit Review Modal */}
        {isSubmitModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="font-mono text-xs text-indigo-700 uppercase font-bold">CLIENT SATISFACTION</span>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Submit Your Experience</h3>
                <p className="text-xs text-slate-500 mt-1">Share how Oxtailer Consulting &amp; Marketing assisted your business with registration, branding, web, SEO, or automation.</p>
              </div>

              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    placeholder="e.g. Kagiso Motsoaledi"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Business / Company Name *</label>
                  <input
                    type="text"
                    required
                    value={newBusinessName}
                    onChange={(e) => setNewBusinessName(e.target.value)}
                    placeholder="e.g. Motsoaledi Engineering &amp; Mining Supplies"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Sector</label>
                    <select
                      value={newSector}
                      onChange={(e) => setNewSector(e.target.value as any)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    >
                      <option>Contractors &amp; Mining</option>
                      <option>Property &amp; Accommodation</option>
                      <option>Restaurants &amp; Car Washes</option>
                      <option>Agriculture &amp; Poultry</option>
                      <option>Retail &amp; Hardware</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Town / Village</label>
                    <select
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    >
                      <option>Mapela</option>
                      <option>Ga-Sekhaolelo</option>
                      <option>Mokopane</option>
                      <option>Mahwelereng</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Package Utilised</label>
                  <input
                    type="text"
                    value={newPackage}
                    onChange={(e) => setNewPackage(e.target.value)}
                    placeholder="e.g. Contractor Ready (R9,500)"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Your Review / Feedback *</label>
                  <textarea
                    rows={3}
                    required
                    value={newQuote}
                    onChange={(e) => setNewQuote(e.target.value)}
                    placeholder="Describe how the service helped your company formalise, get found on Google, or win contracts..."
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Key Result Achieved</label>
                  <input
                    type="text"
                    value={newResult}
                    onChange={(e) => setNewResult(e.target.value)}
                    placeholder="e.g. Secured CIDB 2GB grading &amp; 30+ Google Reviews"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-xs rounded-full shadow cursor-pointer transition-colors"
                  >
                    Publish Testimonial
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
