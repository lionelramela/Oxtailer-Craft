import React, { useState, useEffect } from 'react';
import { AGENCY_INFO } from '../data/agencyData';
import { BookingAppointment } from '../types';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  User, 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  Video, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  Download, 
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Briefcase,
  BookmarkCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import bgOfficeImg from '../assets/images/bg_office_planning_1787486053417.jpg';

interface BookingSystemProps {
  initialType?: string;
  initialPackageId?: string;
  onClose?: () => void;
}

export const BookingSystem: React.FC<BookingSystemProps> = ({
  initialType,
  initialPackageId,
  onClose,
}) => {
  const [step, setStep] = useState<number>(1);
  const [consultationType, setConsultationType] = useState<string>(
    initialType || 'Free 20-Min Growth & Compliance Audit'
  );
  
  // Date selection (generate next 14 business days)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      // Skip Sundays
      if (d.getDay() !== 0) {
        dates.push(d);
      }
    }
    return dates;
  };

  const availableDates = getAvailableDates();
  const [selectedDate, setSelectedDate] = useState<Date>(availableDates[0] || new Date());
  const [selectedTime, setSelectedTime] = useState<string>('10:30 AM');

  const timeSlots = [
    '08:30 AM',
    '10:00 AM',
    '11:30 AM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM'
  ];

  // Form State
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [locationArea, setLocationArea] = useState('Mapela');
  const [meetingMode, setMeetingMode] = useState<'WhatsApp Video' | 'Phone Call' | 'In-Person (Mapela / Mokopane)' | 'Google Meet'>('WhatsApp Video');
  const [notes, setNotes] = useState('');

  // Confirmed State
  const [confirmedBooking, setConfirmedBooking] = useState<BookingAppointment | null>(null);

  // Load existing bookings from localStorage
  const [savedBookings, setSavedBookings] = useState<BookingAppointment[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('oxtailer_bookings');
      if (stored) {
        setSavedBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const consultationOptions = [
    {
      title: 'Free 20-Min Growth & Compliance Audit',
      desc: 'Quick diagnostic of your CIPC status, Google Maps visibility, and marketing gaps.',
      duration: '20 Mins • Zero Cost',
      badge: 'Most Popular'
    },
    {
      title: 'Tender & CIDB Procurement Review',
      desc: 'Structured assessment of CIDB grades, TCS PINs, B-BBEE affidavits and capability profiles.',
      duration: '45 Mins • Technical'
    },
    {
      title: 'Package Kickoff & Strategy Session',
      desc: 'In-depth consultation to map out a complete package (Starter, Professional, Mining Tier).',
      duration: '45 Mins • Executive'
    },
    {
      title: 'n8n Workflow Automation & CRM Demo',
      desc: 'Live screen walkthrough showing instant WhatsApp lead capture and appointment reminders.',
      duration: '30 Mins • Tech Demo'
    },
    {
      title: 'In-Person Field Visit (Mapela / Mokopane)',
      desc: 'Face-to-face consultation at your business premises or project site.',
      duration: '60 Mins • On-Site'
    }
  ];

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert('Please provide your name and contact phone number.');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `OX-2026-${randomNum}`;

    const newBooking: BookingAppointment = {
      id: `book-${Date.now()}`,
      bookingCode: code,
      consultationType,
      selectedPackage: initialPackageId,
      date: selectedDate.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
      timeSlot: selectedTime,
      fullName,
      businessName: businessName || 'Proprietorship',
      phone,
      email: email || 'Not specified',
      locationArea,
      meetingMode,
      notes,
      createdAt: new Date().toISOString(),
      status: 'Confirmed'
    };

    const updated = [newBooking, ...savedBookings];
    setSavedBookings(updated);
    try {
      localStorage.setItem('oxtailer_bookings', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    setConfirmedBooking(newBooking);
    setStep(4);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // safe fallback
    }
  };

  // Download .ics Calendar File
  const downloadIcsFile = () => {
    if (!confirmedBooking) return;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Oxtailer Crafts Pty Ltd//Consultation Scheduler//EN
CALSCALE:GREGORIAN
BEGIN:VEVENT
SUMMARY:Oxtailer Crafts Consultation - ${confirmedBooking.consultationType}
DESCRIPTION:Session with ${confirmedBooking.fullName} (${confirmedBooking.businessName}). Mode: ${confirmedBooking.meetingMode}. Ref: ${confirmedBooking.bookingCode}
LOCATION:${confirmedBooking.locationArea}, Limpopo
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Oxtailer-Booking-${confirmedBooking.bookingCode}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getWhatsAppConfirmationUrl = (targetRawPhone: string = '27725469625') => {
    if (!confirmedBooking) return '#';
    const message = `*CONFIRMED BOOKING — OXTAILER CONSULTING & MARKETING*
-----------------------------------------
• *Ref Code:* ${confirmedBooking.bookingCode}
• *Client Name:* ${confirmedBooking.fullName}
• *Business:* ${confirmedBooking.businessName}
• *Topic:* ${confirmedBooking.consultationType}
• *Date:* ${confirmedBooking.date} @ ${confirmedBooking.timeSlot}
• *Location / Area:* ${confirmedBooking.locationArea}
• *Mode:* ${confirmedBooking.meetingMode}
• *Notes:* ${confirmedBooking.notes || 'None'}
-----------------------------------------
Looking forward to our session!`;
    return `https://wa.me/${targetRawPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="booking" className="relative py-16 md:py-24 bg-white border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide Image & Ambient Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={bgOfficeImg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute -top-24 -left-24 w-1/2 h-2/3 object-cover opacity-[0.035] mix-blend-multiply filter blur-[1px]"
        />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(#4338ca 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold mb-2 flex items-center justify-center gap-1.5">
            <CalendarIcon className="w-4 h-4 text-indigo-600" />
            DIRECT APPOINTMENT SCHEDULER
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Book Your Growth Consultation.
          </h2>
          <p className="mt-2 text-slate-500 text-sm sm:text-base">
            Select your preferred consultation topic, pick an available calendar slot, and connect directly with our local agency team in Limpopo.
          </p>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 mb-10 max-w-xl mx-auto font-mono text-xs">
          {[
            { s: 1, label: 'Purpose' },
            { s: 2, label: 'Date & Time' },
            { s: 3, label: 'Your Details' },
            { s: 4, label: 'Confirmed' }
          ].map((item) => (
            <div key={item.s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                step === item.s 
                  ? 'bg-slate-900 text-white ring-4 ring-indigo-50' 
                  : step > item.s 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-slate-100 text-slate-400'
              }`}>
                {step > item.s ? '✓' : item.s}
              </div>
              <span className={`hidden sm:inline font-bold ${step >= item.s ? 'text-slate-900' : 'text-slate-400'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Booking Card Frame */}
        <div className="bg-slate-50 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/60 p-6 sm:p-10 relative">
          
          {/* STEP 1: Purpose Selection */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Step 1: Choose Consultation Focus
                </h3>
                <span className="font-mono text-xs text-slate-400">1 of 3</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {consultationOptions.map((opt) => {
                  const isSelected = consultationType === opt.title;
                  return (
                    <div
                      key={opt.title}
                      onClick={() => setConsultationType(opt.title)}
                      className={`p-6 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between select-none ${
                        isSelected
                          ? 'bg-white border-indigo-600 shadow-md ring-4 ring-indigo-50'
                          : 'bg-white/80 border-slate-200 hover:bg-white hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                            {opt.duration}
                          </span>
                          {opt.badge && (
                            <span className="font-mono text-[10px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full">
                              ★ {opt.badge}
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-base text-slate-900 mb-1">
                          {opt.title}
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {opt.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end">
                        <span className={`text-xs font-mono font-bold flex items-center gap-1 ${
                          isSelected ? 'text-indigo-600' : 'text-slate-400'
                        }`}>
                          {isSelected ? 'Selected ✓' : 'Select →'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm rounded-full shadow flex items-center gap-2 cursor-pointer transition-all"
                >
                  <span>Continue to Date &amp; Time</span>
                  <ArrowRight className="w-4 h-4 text-indigo-300" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Date & Time Slot Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Step 2: Select Date &amp; Available Slot
                  </h3>
                  <p className="text-xs font-mono text-indigo-600 font-semibold mt-0.5">
                    Topic: {consultationType}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-400">2 of 3</span>
              </div>

              {/* Date Horizontal Picker */}
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                  <CalendarIcon className="w-3.5 h-3.5 text-indigo-600" />
                  Pick a Day:
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                  {availableDates.map((dateObj, idx) => {
                    const isSelected = selectedDate.toDateString() === dateObj.toDateString();
                    const dayName = dateObj.toLocaleDateString('en-ZA', { weekday: 'short' });
                    const dayNumber = dateObj.getDate();
                    const monthName = dateObj.toLocaleDateString('en-ZA', { month: 'short' });

                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedDate(dateObj)}
                        className={`p-3 rounded-2xl border text-center min-w-[76px] cursor-pointer transition-all flex flex-col items-center shrink-0 ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-900/10'
                            : 'bg-white text-slate-900 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase font-bold tracking-wider opacity-80">
                          {dayName}
                        </span>
                        <span className="font-mono text-2xl font-extrabold my-0.5 leading-none">
                          {dayNumber}
                        </span>
                        <span className="font-mono text-[10px] opacity-80">
                          {monthName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Picker */}
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-600" />
                  Available Appointment Times for {selectedDate.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'short' })}:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {timeSlots.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3.5 rounded-xl border font-mono text-xs font-bold text-center cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-3 bg-white text-slate-800 border border-slate-200 rounded-full font-semibold text-xs cursor-pointer hover:bg-slate-100"
                >
                  ← Back to Topics
                </button>

                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm rounded-full shadow flex items-center gap-2 cursor-pointer transition-all"
                >
                  <span>Continue to Your Details</span>
                  <ArrowRight className="w-4 h-4 text-indigo-300" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Contact Details & Meeting Mode */}
          {step === 3 && (
            <form onSubmit={handleCompleteBooking} className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Step 3: Client &amp; Business Information
                  </h3>
                  <p className="text-xs font-mono text-indigo-600 font-semibold mt-0.5">
                    {selectedDate.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short' })} @ {selectedTime}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-400">3 of 3</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Your Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Lionel Ramela"
                      className="w-full pl-9 p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Business / Trading Name</label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Mapela Civils &amp; Logistics"
                      className="w-full pl-9 p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">WhatsApp / Contact Phone *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 076 123 4567"
                      className="w-full pl-9 p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. lionel@example.co.za"
                      className="w-full pl-9 p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Primary Business Location</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <select
                      value={locationArea}
                      onChange={(e) => setLocationArea(e.target.value)}
                      className="w-full pl-9 p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    >
                      <option>Mapela</option>
                      <option>Ga-Sekhaolelo</option>
                      <option>Mokopane Town</option>
                      <option>Mahwelereng</option>
                      <option>Wider Limpopo / Polokwane</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Preferred Meeting Mode</label>
                  <div className="relative">
                    <Video className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <select
                      value={meetingMode}
                      onChange={(e) => setMeetingMode(e.target.value as any)}
                      className="w-full pl-9 p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    >
                      <option>WhatsApp Video</option>
                      <option>Phone Call</option>
                      <option>In-Person (Mapela / Mokopane)</option>
                      <option>Google Meet</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">Special Notes or Questions (Optional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Looking for CIDB 2CE grading assistance and tender company profile before end of month."
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-3 bg-white text-slate-800 border border-slate-200 rounded-full font-semibold text-xs cursor-pointer hover:bg-slate-100"
                >
                  ← Back to Calendar
                </button>

                <button
                  type="submit"
                  className="px-8 py-3.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm rounded-full shadow-lg flex items-center gap-2 cursor-pointer transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-300" />
                  <span>Confirm &amp; Schedule Appointment</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Success & Confirmation View */}
          {step === 4 && confirmedBooking && (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center mx-auto shadow-md ring-8 ring-indigo-50">
                <CheckCircle2 className="w-8 h-8 text-indigo-400" />
              </div>

              <div>
                <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100">
                  BOOKING CONFIRMED • REF: {confirmedBooking.bookingCode}
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
                  You’re Booked with Oxtailer Crafts!
                </h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto mt-2">
                  We have reserved your slot for <strong>{confirmedBooking.date}</strong> at <strong>{confirmedBooking.timeSlot}</strong>.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 max-w-lg mx-auto text-left text-xs space-y-2.5 shadow-sm">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-400 font-mono">Topic:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.consultationType}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-400 font-mono">Client:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.fullName} ({confirmedBooking.businessName})</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-400 font-mono">Meeting Mode:</span>
                  <span className="font-bold text-indigo-600">{confirmedBooking.meetingMode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-mono">Location Radius:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.locationArea}</span>
                </div>
              </div>

              {/* Actions: WhatsApp Dispatch & Download ICS */}
              <div className="space-y-3 pt-2">
                <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Send confirmation to your assigned consultant:</p>
                
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={getWhatsAppConfirmationUrl('27725469625')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-full shadow flex items-center gap-2 transition-all"
                    title="Send to Madimetja on WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>WhatsApp Madimetja (072 546 9625)</span>
                  </a>

                  <a
                    href={getWhatsAppConfirmationUrl('27626430542')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-full shadow flex items-center gap-2 transition-all"
                    title="Send to Lionel on WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>WhatsApp Lionel (062 643 0542)</span>
                  </a>

                  <a
                    href={getWhatsAppConfirmationUrl('27787809677')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-full shadow flex items-center gap-2 transition-all"
                    title="Send to Refilwe on WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>WhatsApp Refilwe (078 780 9677)</span>
                  </a>

                  <button
                    onClick={downloadIcsFile}
                    className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold text-xs sm:text-sm rounded-full flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-slate-500" />
                    <span>Add to Calendar (.ics)</span>
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setConfirmedBooking(null);
                    setStep(1);
                  }}
                  className="text-xs font-mono font-bold text-slate-500 hover:text-slate-900 underline cursor-pointer"
                >
                  Book another consultation or change topic
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
