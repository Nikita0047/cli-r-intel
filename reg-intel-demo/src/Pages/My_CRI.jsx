import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Activity, ArrowLeft, Filter, Globe, Mail, BarChart3, 
  Printer, CheckCircle2, X, Calendar, FileText, BellRing, Clock
} from 'lucide-react';

// Demo Data for Newsletters and Reports
const CRI_DATA = [
  {
    id: 1, type: "Newsletter", country: "USA", website: "US FDA", category: "Biotechnology",
    impact: "High", title: "FDA Weekly Biotech & Gene Therapy Digest",
    date: "2026-12-14", effectiveDate: "2027-01-15", documentType: "Final Guidance",
    summary: "The FDA has issued final guidance establishing a streamlined accelerated approval pathway for AAV-based gene therapies targeting ultra-rare pediatric diseases. Sponsors can utilize surrogate endpoints and rolling submissions. Compliance requires 21 CFR Part 11 traceability for Real-World Evidence.",
    sourceUrl: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents"
  },
  {
    id: 2, type: "Newsletter", country: "Europe", website: "EMA", category: "GMP",
    impact: "High", title: "EMA Sterile Manufacturing & Annex 1 Alert",
    date: "2026-12-12", effectiveDate: "2027-06-01", documentType: "Regulation",
    summary: "EMA has enforced the revised Annex 1 Contamination Control Strategy (CCS). All sterile manufacturing sites must maintain a facility-level CCS, automated environmental monitoring in Grade A/B zones, and sterile filter integrity testing. Gap assessments must be completed before the Q2 compliance deadline.",
    sourceUrl: "https://www.ema.europa.eu/en/human-regulatory-overview/research-development/scientific-guidelines"
  },
  {
    id: 3, type: "Report", country: "India", website: "CDSCO", category: "Medical Devices & IVDs",
    impact: "High", title: "India SaMD & AI Diagnostics Regulatory Landscape 2026",
    date: "2026-12-10", effectiveDate: "2027-03-01", documentType: "Compliance Report",
    summary: "Comprehensive 12-page analysis of CDSCO's new classification of Software as a Medical Device (SaMD) and AI diagnostic tools under Medical Devices Rules. Requires algorithm bias testing, clinical validation datasets, post-market performance reporting, and appointment of an Authorized Indian Representative.",
    sourceUrl: "https://cdsco.gov.in/opencms/opencms/en/Notifications/Gazette-Notifications"
  },
  {
    id: 4, type: "Report", country: "UK", website: "UK MHRA", category: "Clinical Trials",
    impact: "Medium", title: "UK Post-Brexit Clinical Trial Approval Benchmark",
    date: "2026-12-09", effectiveDate: "2027-02-01", documentType: "Benchmark Report",
    summary: "Detailed operational benchmark comparing the new UK combined REC/MHRA 45-day review pathway against EU CTR timelines. Covers Phase I/II combined applications, IRAS submission checklists, substantial amendment turnaround times, and CRO milestone adjustments.",
    sourceUrl: "https://www.gov.uk/government/organisations/medicines-and-healthcare-products-regulatory-agency"
  },
  {
    id: 5, type: "Newsletter", country: "Japan", website: "PMDA", category: "Pharmacovigilance",
    impact: "High", title: "PMDA Oncology Immunotherapy Safety Update",
    date: "2026-12-08", effectiveDate: "2027-01-01", documentType: "Safety Alert",
    summary: "PMDA mandates additional boxed warnings and labeling revisions on checkpoint inhibitor immunotherapies regarding severe immune-related adverse events (irAEs). Sponsors must submit label revision dossiers by Q2 2027 and update PSUR risk management plans.",
    sourceUrl: "https://www.pmda.go.jp/english/"
  },
  {
    id: 6, type: "Report", country: "Global", website: "WHO Prequalification", category: "Vaccines",
    impact: "Medium", title: "Global mRNA Vaccine Manufacturing Capacity Review",
    date: "2026-12-05", effectiveDate: "2027-04-01", documentType: "Capacity Report",
    summary: "Market and regulatory capacity analysis of newly WHO-prequalified mRNA production facilities in India. Evaluates supply chain readiness, technology transfer validation, GMP compliance status, and procurement opportunities for UN agencies.",
    sourceUrl: "https://extranet.who.int/prequal/"
  }
];

const COUNTRIES = ["All", "USA", "Europe", "UK", "India", "Japan", "Global"];
const WEBSITES = ["All", "US FDA", "EMA", "UK MHRA", "CDSCO", "PMDA", "WHO Prequalification"];
const CATEGORIES = ["All", "Biotechnology", "GMP", "Medical Devices & IVDs", "Clinical Trials", "Pharmacovigilance", "Vaccines"];
const FREQUENCIES = ["Daily", "Weekly", "Monthly"];

export default function MyCRI() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") === "report" ? "Report" : "Newsletter";

  const [criType, setCriType] = useState(initialType);
  const [filterCountry, setFilterCountry] = useState("All");
  const [filterWebsite, setFilterWebsite] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterFrequency, setFilterFrequency] = useState("Weekly");
  const [alertSubscribed, setAlertSubscribed] = useState(false);

  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam === "report") setCriType("Report");
    else if (typeParam === "newsletter") setCriType("Newsletter");
  }, [searchParams]);

  const filteredItems = CRI_DATA.filter(item => {
    const matchType = item.type.toLowerCase() === criType.toLowerCase();
    const matchCountry = filterCountry === "All" || item.country === filterCountry;
    const matchWebsite = filterWebsite === "All" || item.website === filterWebsite;
    const matchCategory = filterCategory === "All" || item.category === filterCategory;
    return matchType && matchCountry && matchWebsite && matchCategory;
  });

  const clearFilters = () => {
    setFilterCountry("All");
    setFilterWebsite("All");
    setFilterCategory("All");
    setFilterFrequency("Weekly");
    setAlertSubscribed(false);
  };

  const handleGetAlert = () => {
    setAlertSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans relative pb-20 print:bg-white print:text-black">
      <div className="cyber-grid print:hidden"></div>
      <div className="glow-orb orb-1 print:hidden"></div>
      <div className="glow-orb orb-2 print:hidden"></div>

      {/* Top Nav */}
      <nav className="bg-[#050505]/80 backdrop-blur-xl border-b border-blue-900/30 px-6 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 print:hidden">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-blue-600/20 p-2 rounded-xl text-blue-500 border border-blue-500/30">
            <Activity size={22} />
          </div>
          <span className="text-xl md:text-2xl font-black tracking-tight text-white">
            Cliniminds <span className="text-blue-500">Intel</span>
          </span>
        </div>

        <div className="hidden md:flex bg-[#0a0a0a] p-1.5 rounded-xl border border-blue-900/30 gap-1">
          <button onClick={() => navigate('/')} className="px-4 py-2 text-sm font-bold rounded-lg text-slate-500 hover:text-blue-400">Home</button>
          <button onClick={() => navigate('/comparison')} className="px-4 py-2 text-sm font-bold rounded-lg text-slate-500 hover:text-blue-400">CCT</button>
          <button onClick={() => navigate('/expert-summaries')} className="px-4 py-2 text-sm font-bold rounded-lg text-slate-500 hover:text-blue-400">Expert Summaries</button>
          <button onClick={() => navigate('/my-cri?type=newsletter')} className="px-4 py-2 text-sm font-bold rounded-lg bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]">My CRI</button>
          <button onClick={() => navigate('/contact')} className="px-4 py-2 text-sm font-bold rounded-lg text-slate-500 hover:text-blue-400">Contact Us</button>
        </div>

        <button 
          onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }}
          className="text-sm font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 px-4 py-2 rounded-xl border border-red-500/20"
        >
          Log Out
        </button>
      </nav>

      <main className="max-w-[1500px] mx-auto px-4 md:px-8 pt-8 relative z-10 print:pt-2">
        
        {/* Header & Mode Switcher */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 print:hidden">
          <div>
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 mb-4">
              <ArrowLeft size={16} /> Back to Dashboard
            </button>
            <h1 className="text-4xl font-black text-white">
              My CRI <span className="text-blue-500">{criType === "Newsletter" ? "Newsletter" : "Report"}</span>
            </h1>
            <p className="text-slate-400 mt-2">
              {criType === "Newsletter" 
                ? "Personalized push digest of critical regulatory changes for executive awareness."
                : "Audit-ready consolidated deep-dive report for regulatory strategy and compliance."}
            </p>
          </div>

          <div className="flex bg-[#0a0a0a] p-1.5 rounded-xl border border-blue-900/30 gap-1">
            <button
              onClick={() => { setCriType("Newsletter"); setAlertSubscribed(false); }}
              className={`px-5 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                criType === "Newsletter" ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'text-slate-500 hover:text-blue-400'
              }`}
            >
              <Mail size={16} /> Newsletter
            </button>
            <button
              onClick={() => { setCriType("Report"); setAlertSubscribed(false); }}
              className={`px-5 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                criType === "Report" ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'text-slate-500 hover:text-blue-400'
              }`}
            >
              <BarChart3 size={16} /> Report
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        <div className="bg-[#111111]/80 backdrop-blur-xl border border-blue-900/30 rounded-3xl p-6 mb-8 shadow-xl print:hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-blue-500" />
              <h2 className="text-lg font-black text-white uppercase tracking-wide">Personalize {criType}</h2>
            </div>
            <button onClick={clearFilters} className="text-xs font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1">
              <X size={14} /> Clear Filters
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {/* Country Filter */}
            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">Country / Region</label>
              <select value={filterCountry} onChange={e => setFilterCountry(e.target.value)} className="w-full bg-[#0a0a0a] border border-slate-800 rounded-xl p-3 text-sm font-bold text-white focus:outline-none focus:border-blue-500">
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Website Filter */}
            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">Authority Website</label>
              <select value={filterWebsite} onChange={e => setFilterWebsite(e.target.value)} className="w-full bg-[#0a0a0a] border border-slate-800 rounded-xl p-3 text-sm font-bold text-white focus:outline-none focus:border-blue-500">
                {WEBSITES.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">Regulatory Category</label>
              <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="w-full bg-[#0a0a0a] border border-slate-800 rounded-xl p-3 text-sm font-bold text-white focus:outline-none focus:border-blue-500">
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* NEW: Frequency Filter */}
            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2 flex items-center gap-1">
                <Clock size={12} /> Alert Frequency
              </label>
              <select value={filterFrequency} onChange={e => setFilterFrequency(e.target.value)} className="w-full bg-[#0a0a0a] border border-slate-800 rounded-xl p-3 text-sm font-bold text-white focus:outline-none focus:border-blue-500">
                {FREQUENCIES.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-slate-800">
            <p className="text-xs font-bold text-slate-400">
              Showing <span className="text-blue-400">{filteredItems.length}</span> matching {criType.toLowerCase()} items
            </p>
            <div className="flex flex-wrap gap-3">
              {criType === "Newsletter" && (
                <button 
                  onClick={handleGetAlert}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black rounded-xl flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all"
                >
                  <BellRing size={16} /> Get {filterFrequency} Newsletter Alert
                </button>
              )}
              <button onClick={() => window.print()} className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl flex items-center gap-2">
                <Printer size={16} /> Print / Save PDF
              </button>
            </div>
          </div>

          {/* Confirmation Banner */}
          {alertSubscribed && (
            <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 size={18} />
              Subscribed! You will receive a <span className="underline">{filterFrequency}</span> newsletter alert for {filterCountry} / {filterWebsite} / {filterCategory}.
            </div>
          )}
        </div>

        {/* Results Section: Newsletter vs Report */}
        {criType === "Newsletter" ? (
          <div className="bg-[#111111]/80 backdrop-blur-xl border border-blue-900/30 rounded-3xl p-6 md:p-10 shadow-2xl">
            <div className="border-b border-slate-800 pb-6 mb-8 flex justify-between items-center">
              <div>
                <span className="text-xs font-black text-blue-400 uppercase tracking-widest">{filterFrequency} Executive Digest</span>
                <h2 className="text-2xl font-black text-white mt-1">Your Personalized Regulatory Alert</h2>
              </div>
              <span className="text-xs font-bold text-slate-400">{new Date().toLocaleDateString()}</span>
            </div>

            <div className="space-y-6">
              {filteredItems.map(item => (
                <div key={item.id} className="p-6 rounded-2xl bg-[#0a0a0a] border border-slate-800 hover:border-blue-500/40 transition-all">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">{item.website}</span>
                      <span className="text-xs font-bold text-slate-500">{item.country} • {item.category}</span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded text-xs font-black uppercase ${
                      item.impact === 'High' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {item.impact} Impact
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">{item.summary}</p>

                  <div className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-slate-800/80 text-xs font-bold">
                    <span className="text-slate-400">Effective Date: <span className="text-white">{item.effectiveDate}</span></span>
                    <span className="text-blue-400 flex items-center gap-1">
                      Read Official Notification
                    </span>
                  </div>
                </div>
              ))}
              {filteredItems.length === 0 && <p className="text-slate-500 text-center py-10">No newsletter alerts match your filters.</p>}
            </div>
          </div>
        ) : (
          <div className="bg-[#111111]/80 backdrop-blur-xl border border-blue-900/30 rounded-3xl p-6 md:p-10 shadow-2xl">
            <div className="border-b border-slate-800 pb-6 mb-8">
              <span className="text-xs font-black text-purple-400 uppercase tracking-widest">Consolidated Regulatory Intelligence Report</span>
              <h2 className="text-3xl font-black text-white mt-1">Cross-Authority Compliance Analysis</h2>
              <p className="text-slate-400 text-sm mt-2">Prepared for Regulatory Affairs & Quality Leadership • Confidential</p>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">1. Executive Summary Matrix</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs font-black text-slate-400 uppercase">
                      <th className="py-3 pr-4">Authority</th>
                      <th className="py-3 pr-4">Category</th>
                      <th className="py-3 pr-4">Impact</th>
                      <th className="py-3 pr-4">Deadline</th>
                      <th className="py-3">Document</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-sm">
                    {filteredItems.map(item => (
                      <tr key={item.id}>
                        <td className="py-3 pr-4 font-bold text-white">{item.website} ({item.country})</td>
                        <td className="py-3 pr-4 text-blue-400 font-semibold">{item.category}</td>
                        <td className="py-3 pr-4">
                          <span className={item.impact === 'High' ? 'text-red-400 font-bold' : 'text-amber-400 font-bold'}>{item.impact}</span>
                        </td>
                        <td className="py-3 pr-4 text-slate-300">{item.effectiveDate}</td>
                        <td className="py-3 text-slate-400">{item.documentType}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">2. Detailed Regulatory Findings & Actions</h3>
              <div className="space-y-6">
                {filteredItems.map((item, index) => (
                  <div key={item.id} className="p-6 rounded-2xl bg-[#0a0a0a] border border-slate-800">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-bold text-white">{index + 1}. {item.title}</h4>
                      <span className="text-xs font-bold text-slate-500">{item.date}</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4">{item.summary}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-[#111111] p-4 rounded-xl border border-slate-800">
                      <div><span className="text-slate-500 font-bold">Document Type:</span> <span className="text-white font-semibold">{item.documentType}</span></div>
                      <div><span className="text-slate-500 font-bold">Compliance Deadline:</span> <span className="text-red-400 font-bold">{item.effectiveDate}</span></div>
                      <div className="md:col-span-2">
                        <span className="text-slate-500 font-bold">Official Source:</span>{' '}
                        <span className="text-blue-400">{item.sourceUrl}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}