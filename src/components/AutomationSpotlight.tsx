import React, { useState } from 'react';
import { 
  Zap, 
  MessageSquare, 
  ArrowRight, 
  Database, 
  Bell, 
  Star, 
  Clock, 
  CheckCircle2,
  Workflow,
  Sparkles,
  Bot,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import divisionTechImg from '../assets/images/division_banner_tech_1787485518185.jpg';

interface AutomationSpotlightProps {
  onOpenBooking: (type?: string) => void;
}

export const AutomationSpotlight: React.FC<AutomationSpotlightProps> = ({ onOpenBooking }) => {
  const [activeWorkflow, setActiveWorkflow] = useState<number>(0);

  const workflows = [
    {
      title: 'Instant Lead Responder (0–10 Seconds)',
      icon: <Smartphone className="w-4 h-4" />,
      trigger: 'Customer fills website form or Facebook Ad lead form',
      steps: [
        'Trigger fires instantly from Facebook / Website form',
        'n8n parses customer name, phone number, and requested service',
        'Sends personalised WhatsApp greeting + price list within 5 seconds',
        'Logs full prospect dossier into Google Sheets / Zoho CRM',
        'Pings business owner via WhatsApp with 1-tap call button'
      ],
      impact: 'Eliminates lost leads sitting unanswered for days. Increases lead conversion by 300%.'
    },
    {
      title: 'Automated Booking & Appointment Reminders',
      icon: <Clock className="w-4 h-4" />,
      trigger: 'Customer reserves a table, room, or vehicle detailing slot',
      steps: [
        'Booking logged in calendar database',
        'Instant WhatsApp & SMS confirmation sent to client with directions',
        'Automated reminder sent 24 hours prior to appointment',
        'Final reminder sent 2 hours before with Google Maps pin link',
        'Automatic cancellation/reschedule routing'
      ],
      impact: 'Cuts customer no-shows by up to 75% for guest houses, auto detailing and professional services.'
    },
    {
      title: 'Post-Job 5-Star Google Review Generator',
      icon: <Star className="w-4 h-4" />,
      trigger: 'Job marked "Completed" in CRM or invoice sent',
      steps: [
        'Triggers 2 hours after service is completed',
        'Sends friendly, polite WhatsApp message thanking customer',
        'Includes direct 1-tap link to your Google Maps review page',
        'If 5-star received, records customer into VIP loyalty broadcast list'
      ],
      impact: 'Builds massive social proof and pushes your Google Maps listing to the #1 spot in your area.'
    },
    {
      title: 'Compliance Expiry & Renewal Safeguard',
      icon: <ShieldCheck className="w-4 h-4" />,
      trigger: '30 Days before statutory document renewal dates',
      steps: [
        'Monitors CIPC Annual Returns, SARS TCS PIN expiry & CIDB renewals',
        'Alerts director 30 days, 14 days, and 3 days before expiry deadline',
        'Generates one-click renewal request to Oxtailer Crafts compliance desk'
      ],
      impact: 'Prevents de-registration, SARS non-compliance penalties, and tender disqualifications.'
    }
  ];

  return (
    <section id="automation" className="relative py-16 md:py-24 bg-slate-950 text-white border-b border-slate-800 overflow-hidden">
      
      {/* Background Graphic & Ambient Divide Glow */}
      <img
        src={divisionTechImg}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold mb-2 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-indigo-400" />
            DIVISION 06 SPOTLIGHT • THE RETENTION ENGINE
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            n8n Workflow Automation: Your 24/7 Digital Assistant.
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg leading-relaxed">
            Small businesses in Mapela and Mokopane lose thousands in revenue to one simple flaw: leads sit in inboxes unanswered while the owner is on site. We build intelligent automated chains that never sleep.
          </p>
        </div>

        {/* Interactive Automation Flow Demo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left: Workflow Selector Tabs */}
          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block mb-2 font-bold flex items-center gap-1.5">
              <Workflow className="w-3.5 h-3.5 text-indigo-400" />
              SELECT AUTOMATION USE-CASE:
            </span>
            {workflows.map((wf, idx) => {
              const isSelected = activeWorkflow === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveWorkflow(idx)}
                  className={`w-full p-4.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-600 border-indigo-500 shadow-xl shadow-indigo-950/80 text-white translate-x-1'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800/90'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`p-2 rounded-xl ${isSelected ? 'bg-indigo-700/80 text-white' : 'bg-slate-800 text-indigo-400'}`}>
                      {wf.icon}
                    </span>
                    <div>
                      <span className={`font-mono text-[10px] block font-bold ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                        WORKFLOW 0{idx + 1}
                      </span>
                      <h4 className="font-bold text-sm sm:text-base leading-snug">{wf.title}</h4>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-white translate-x-1' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Right: Active Flowchart Card */}
          <div className="lg:col-span-7 bg-slate-900/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
            
            <div className="border-b border-slate-800 pb-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-indigo-300 bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-800 flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-indigo-300" />
                  WORKFLOW PIPELINE
                </span>
                <span className="font-mono text-xs text-emerald-400 flex items-center gap-1.5 font-medium bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-800/40">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  n8n Engine Active
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight mt-3">
                {workflows[activeWorkflow].title}
              </h3>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Trigger Event: {workflows[activeWorkflow].trigger}
              </p>
            </div>

            {/* Sequence Steps */}
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase text-slate-400 font-bold block flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                AUTOMATED EXECUTION STEPS:
              </span>
              {workflows[activeWorkflow].steps.map((stepText, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-xs sm:text-sm text-slate-200 hover:border-slate-700 transition-colors">
                  <span className="font-mono text-xs font-bold text-indigo-400 bg-slate-800 w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="mt-0.5 leading-relaxed">{stepText}</span>
                </div>
              ))}
            </div>

            {/* Impact Metric Box */}
            <div className="bg-indigo-950/60 rounded-2xl p-4.5 border border-indigo-500/40 text-xs text-slate-300 space-y-1">
              <span className="font-mono text-[10px] font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-300" />
                PROVEN BUSINESS OUTCOME:
              </span>
              <p className="font-medium text-white text-sm leading-relaxed">{workflows[activeWorkflow].impact}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenBooking(`Automation Setup: ${workflows[activeWorkflow].title}`)}
                className="px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs sm:text-sm rounded-full shadow-lg flex items-center gap-2 cursor-pointer transition-all hover:scale-105 active:scale-95"
              >
                <span>Deploy This Automation</span>
                <ArrowRight className="w-4 h-4 text-indigo-600" />
              </button>

              <div className="inline-flex flex-wrap items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-2xl sm:rounded-full px-3.5 py-1.5">
                <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Demo on WhatsApp:</span>
                </span>
                <a
                  href={`https://wa.me/27725469625?text=${encodeURIComponent(`Hi Madimetja, I want to see a live demo of ${workflows[activeWorkflow].title} with Oxtailer.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 bg-slate-900 rounded-full transition-colors"
                >
                  Madimetja
                </a>
                <span className="text-slate-700">•</span>
                <a
                  href={`https://wa.me/27626430542?text=${encodeURIComponent(`Hi Lionel, I want to see a live demo of ${workflows[activeWorkflow].title} with Oxtailer.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 bg-slate-900 rounded-full transition-colors"
                >
                  Lionel
                </a>
                <span className="text-slate-700">•</span>
                <a
                  href={`https://wa.me/27787809677?text=${encodeURIComponent(`Hi Refilwe, I want to see a live demo of ${workflows[activeWorkflow].title} with Oxtailer.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 bg-slate-900 rounded-full transition-colors"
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
