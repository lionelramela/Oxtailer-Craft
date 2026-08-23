import React, { useState } from 'react';
import { PACKAGE_TIERS, ADD_ON_SERVICES, AGENCY_INFO } from '../data/agencyData';
import { PackageTier, AddOnService } from '../types';
import { Calculator, Check, Plus, Trash2, Copy, CheckCheck, MessageSquare, ArrowRight, ShieldCheck, Download, Layers, Sparkles, Building2 } from 'lucide-react';
import bgOfficeImg from '../assets/images/bg_office_planning_1787486053417.jpg';

interface QuotationCalculatorProps {
  initialPackageId?: string;
  onOpenBookingWithScope: (scopeSummary: string, estimatedTotal: number) => void;
}

export const QuotationCalculator: React.FC<QuotationCalculatorProps> = ({
  initialPackageId,
  onOpenBookingWithScope,
}) => {
  const [selectedPkgId, setSelectedPkgId] = useState<string>(initialPackageId || 'professional-business');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [clientSector, setClientSector] = useState<string>('Contractors & Mining');
  const [businessName, setBusinessName] = useState<string>('');

  const currentPackage = PACKAGE_TIERS.find(p => p.id === selectedPkgId);

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Calculations
  const packageOnceOff = currentPackage && !currentPackage.isMonthly ? currentPackage.numericPrice : (currentPackage?.setupFee ? parseInt(currentPackage.setupFee.replace(/\D/g, '') || '0') : 0);
  const packageMonthly = currentPackage && currentPackage.isMonthly ? currentPackage.numericPrice : 0;

  const selectedAddOns = ADD_ON_SERVICES.filter(a => selectedAddOnIds.includes(a.id));
  const addOnsOnceOff = selectedAddOns.filter(a => !a.isMonthly).reduce((sum, a) => sum + a.numericPrice, 0);
  const addOnsMonthly = selectedAddOns.filter(a => a.isMonthly).reduce((sum, a) => sum + a.numericPrice, 0);

  const totalOnceOff = packageOnceOff + addOnsOnceOff;
  const totalMonthly = packageMonthly + addOnsMonthly;

  const generateQuotationText = () => {
    return `*OXTAILER CRAFTS PTY LTD — ESTIMATED QUOTATION*
=========================================
Client/Business: ${businessName || 'Valued Business Client'}
Sector: ${clientSector}
Date: ${new Date().toLocaleDateString('en-ZA')}

*SELECTED BASELINE PACKAGE:*
• ${currentPackage?.name || 'Custom Package'} — ${currentPackage?.price || 'R0'} ${currentPackage?.priceSubtext || ''}

*ADDITIONAL LINE ITEMS / SERVICES (${selectedAddOns.length}):*
${selectedAddOns.length > 0 ? selectedAddOns.map(a => `• ${a.name}: ${a.price}`).join('\n') : '• (No additional add-ons selected)'}

-----------------------------------------
*TOTAL ONCE-OFF AGENCY SERVICE FEE:* R${totalOnceOff.toLocaleString('en-ZA')}
${totalMonthly > 0 ? `*TOTAL RECURRING MONTHLY RETAINER:* R${totalMonthly.toLocaleString('en-ZA')}/month\n` : ''}
*Note:* Statutory government fees (CIPC/SARS/CIDB) and third-party ad spend are itemised separately at actual cost.
-----------------------------------------
Book or confirm with Oxtailer Crafts: ${AGENCY_INFO.whatsappDisplay}`;
  };

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(generateQuotationText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppQuote = (targetPhone: string) => {
    const text = encodeURIComponent(generateQuotationText());
    window.open(`https://wa.me/${targetPhone}?text=${text}`, '_blank');
  };

  return (
    <section id="calculator" className="relative py-16 md:py-24 bg-slate-50 border-b border-slate-100 overflow-hidden">
      
      {/* Background Divide Image & Ambient Gradient */}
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
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-700 font-bold mb-2 flex items-center gap-1.5">
            <Calculator className="w-4 h-4 text-indigo-600" />
            LIVE ESTIMATE ENGINE
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Interactive Quotation &amp; Scope Builder.
          </h2>
          <p className="mt-3 text-slate-500 text-base sm:text-lg">
            Build your own tailored scope by selecting a baseline package and toggling specific compliance, branding, digital, and automation add-ons.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Configuration Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Select Baseline Package */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-indigo-700 uppercase">
                  STEP 1 • SELECT BASELINE PACKAGE
                </span>
                <span className="text-xs text-slate-400 font-mono">14 Official Tiers</span>
              </div>

              <select
                value={selectedPkgId}
                onChange={(e) => setSelectedPkgId(e.target.value)}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                {PACKAGE_TIERS.map(pkg => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} — {pkg.price} {pkg.priceSubtext || ''} ({pkg.category})
                  </option>
                ))}
              </select>

              {currentPackage && (
                <div className="bg-slate-50 p-3.5 rounded-xl text-xs text-slate-600 border border-slate-100 space-y-1">
                  <div className="font-bold text-slate-900">{currentPackage.name}: {currentPackage.bestFor}</div>
                  <div className="text-[11px] font-mono text-indigo-600">Includes: {currentPackage.features.slice(0, 3).join(', ')}...</div>
                </div>
              )}
            </div>

            {/* Step 2: Toggle Optional Add-ons */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-indigo-700 uppercase">
                  STEP 2 • ADD-ON SERVICES (OPTIONAL)
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {selectedAddOnIds.length} Selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
                {ADD_ON_SERVICES.map(addOn => {
                  const isChecked = selectedAddOnIds.includes(addOn.id);
                  return (
                    <div
                      key={addOn.id}
                      onClick={() => toggleAddOn(addOn.id)}
                      className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all flex items-start justify-between gap-2 select-none ${
                        isChecked
                          ? 'bg-indigo-50/60 border-indigo-200 text-slate-900'
                          : 'bg-slate-50/70 border-slate-100 text-slate-600 hover:bg-slate-100/70'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          <span className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                            isChecked ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white'
                          }`}>
                            {isChecked && <Check className="w-3 h-3" />}
                          </span>
                          {addOn.name}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{addOn.description}</p>
                      </div>
                      <span className="font-mono font-bold text-indigo-600 shrink-0 text-right">
                        {addOn.price}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Business Info */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <span className="font-mono text-xs font-bold text-indigo-700 uppercase block">
                STEP 3 • PROSPECT DETAILS (FOR QUOTE EXPORT)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Company / Trading Name</label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Mapela Mining &amp; Civil Pty Ltd"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Industry Sector</label>
                  <select
                    value={clientSector}
                    onChange={(e) => setClientSector(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  >
                    <option>Contractors &amp; Mining Suppliers</option>
                    <option>Property &amp; Accommodation</option>
                    <option>Restaurants &amp; Car Washes</option>
                    <option>Agriculture &amp; Poultry</option>
                    <option>Retail &amp; Hardware</option>
                    <option>Other SME</option>
                  </select>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Live Quotation Summary Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl shadow-indigo-100/50 sticky top-24 space-y-6">
            
            {/* Header of Quote Card */}
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-indigo-600 tracking-widest">
                  OFFICIAL ESTIMATE
                </span>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Quotation Summary
                </h3>
              </div>
              <span className="font-mono text-xs text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 font-semibold">
                Itemised
              </span>
            </div>

            {/* Line Items breakdown */}
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">{currentPackage?.name}</span>
                  <span className="text-[11px] text-slate-400 font-mono">Baseline Package</span>
                </div>
                <span className="font-mono font-bold text-slate-900">
                  {currentPackage?.price} {currentPackage?.priceSubtext || ''}
                </span>
              </div>

              {selectedAddOns.map(addOn => (
                <div key={addOn.id} className="flex items-center justify-between py-1 border-b border-slate-100">
                  <div className="pr-2">
                    <span className="text-slate-700 block">{addOn.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{addOn.category} Add-on</span>
                  </div>
                  <span className="font-mono font-bold text-indigo-600 shrink-0">{addOn.price}</span>
                </div>
              ))}
            </div>

            {/* Total Tally Box */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-3 shadow-lg shadow-slate-200">
              <div className="flex items-baseline justify-between border-b border-slate-800 pb-2">
                <span className="font-mono text-xs text-slate-300 uppercase">Total Once-Off Fee:</span>
                <span className="font-mono text-2xl sm:text-3xl font-extrabold text-white">
                  R{totalOnceOff.toLocaleString('en-ZA')}
                </span>
              </div>

              {totalMonthly > 0 && (
                <div className="flex items-baseline justify-between pt-1">
                  <span className="font-mono text-xs text-slate-300 uppercase">Monthly Retainer:</span>
                  <span className="font-mono text-lg font-bold text-indigo-300">
                    R{totalMonthly.toLocaleString('en-ZA')}/mo
                  </span>
                </div>
              )}
            </div>

            {/* Actions for this Quote */}
            <div className="space-y-2.5">
              <button
                onClick={() => onOpenBookingWithScope(`${currentPackage?.name} + ${selectedAddOns.length} Add-ons`, totalOnceOff)}
                className="w-full py-3.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm rounded-full shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Book Consultation for this Scope</span>
                <ArrowRight className="w-4 h-4 text-indigo-200" />
              </button>

              <div className="space-y-2">
                <button
                  onClick={handleCopyQuote}
                  className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-full text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? <CheckCheck className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Quote Copied to Clipboard!' : 'Copy Summary to Clipboard'}</span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => handleWhatsAppQuote('27725469625')}
                    className="py-2.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Send Quote to Madimetja (072 546 9625)"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="truncate">Madimetja</span>
                  </button>

                  <button
                    onClick={() => handleWhatsAppQuote('27626430542')}
                    className="py-2.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Send Quote to Lionel (062 643 0542)"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="truncate">Lionel</span>
                  </button>

                  <button
                    onClick={() => handleWhatsAppQuote('27787809677')}
                    className="py-2.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Send Quote to Refilwe (078 780 9677)"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="truncate">Refilwe</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Includes 100% compliant document collection &amp; tracking.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
