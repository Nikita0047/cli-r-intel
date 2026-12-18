import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, ShieldAlert, Calendar, FileText, 
  ChevronRight, Search, Award, CheckCircle2, UserCheck,
  Send, Mic, MicOff, Volume2, VolumeX, ExternalLink, Sparkles, X
} from 'lucide-react';
import { motion } from 'framer-motion';

const EXPERT_SUMMARIES = [
  {
    id: "exp-1",
    authority: "US FDA",
    headline: "FDA Final Guidance on Real-World Evidence in Drug Approvals",
    category: "Clinical Trials",
    impact: "High",
    date: "2026-12-14",
    expert: "Dr. R. Sharma",
    role: "Principal Regulatory Consultant",
    sourceUrl: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents",
    document_type: "Final Guidance",
    summary: "The FDA has finalized its comprehensive guidance on using Real-World Evidence (RWE) to support effectiveness decisions for New Drug Applications (NDAs) and Biologics License Applications (BLAs). Under this final framework, sponsors may submit RWE derived from electronic health records (EHRs), claims databases, patient registries, and wearable devices as primary or supportive evidence for new indications or label expansions.\n\nThe FDA clarifies that while randomized controlled trials (RCTs) remain the gold standard, well-designed hybrid studies and pragmatic clinical trials combining RWD and prospective collection are strongly encouraged. Sponsors must submit a pre-submission RWE study protocol to CDER or CBER at least 90 days prior to planned submission.",
    expert_insight: "This opens a significant shortcut for label expansions in oncology and rare diseases. Regulatory teams should audit their RWD sources against the new FDA reliability criteria before the next submission cycle."
  },
  {
    id: "exp-2",
    authority: "EMA",
    headline: "EMA Revised GMP Annex 1: Contamination Control Strategy for Sterile Products",
    category: "GMP",
    impact: "High",
    date: "2026-12-12",
    expert: "Dr. M. Weber",
    role: "EU GMP Lead Auditor",
    sourceUrl: "https://www.ema.europa.eu/en/human-regulatory-overview/research-development/scientific-guidelines",
    document_type: "Regulatory Guidance",
    summary: "The European Medicines Agency (EMA) has published the revised Annex 1 to EU Good Manufacturing Practice (GMP), introducing stringent requirements for the Contamination Control Strategy (CCS) across sterile medicinal product manufacturing facilities. This revision affects all sterile products, including aseptically processed biologics, cell and gene therapies, and terminally sterilized products.\n\nKey updates mandate that each facility must have a documented, holistic CCS approved at the site level rather than batch-level quality reviews. Implementation timelines require full compliance within 12 months.",
    expert_insight: "Inspectors will ask for a CCS document at the facility level, not just batch-level. Start gap assessments immediately."
  },
  {
    id: "exp-3",
    authority: "UK MHRA",
    headline: "MHRA Post-Brexit Clinical Trial Submission Streamlining",
    category: "Clinical Trials",
    impact: "Medium",
    date: "2026-12-10",
    expert: "S. Patel",
    role: "Clinical Operations Advisor",
    sourceUrl: "https://www.gov.uk/government/organisations/medicines-and-healthcare-products-regulatory-agency",
    document_type: "Regulation Update",
    summary: "The UK Medicines and Healthcare products Regulatory Agency (MHRA) has introduced a combined review pathway that aligns Research Ethics Committee (REC) and Competent Authority (CA) decisions for Phase I and Phase II clinical trials in the UK. This pathway consolidates regulatory and ethical reviews into a single application submitted through the Integrated Research Application System (IRAS).\n\nThe statutory approval timeline has been reduced from 60 days to 45 days for standard Phase I/II applications.",
    expert_insight: "A 15-day reduction is meaningful for early-stage biotech. Update your CRO contracts and milestone timelines."
  },
  {
    id: "exp-4",
    authority: "CDSCO",
    headline: "CDSCO Classification of Software as a Medical Device (SaMD) and AI Diagnostics",
    category: "Medical Devices & IVDs",
    impact: "High",
    date: "2026-12-09",
    expert: "Dr. A. Kulkarni",
    role: "Medical Device Regulatory Expert",
    sourceUrl: "https://cdsco.gov.in/opencms/opencms/en/Notifications/Gazette-Notifications",
    document_type: "Regulation",
    summary: "The Central Drugs Standard Control Organization (CDSCO) has issued a clarification bringing Software as a Medical Device (SaMD) and AI/ML-driven diagnostic tools explicitly under the Medical Devices Rules in India. Any standalone software intended for diagnosis, prevention, monitoring, or treatment of disease now requires CDSCO registration and license.\n\nAI-based clinical decision support systems will require submission of performance validation datasets, algorithmic bias testing, and a post-market performance monitoring plan.",
    expert_insight: "If you have an AI/ML tool for clinical decision support, it is now a regulated device in India. Begin CDSCO registration immediately."
  }
];

export default function ExpertSummaries() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterAuthority, setFilterAuthority] = useState("All");
  const [filterTime, setFilterTime] = useState("All");
  const [selectedSummary, setSelectedSummary] = useState(EXPERT_SUMMARIES[0]);

  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const recognitionRef = useRef(null);

  const categories = ["All", ...new Set(EXPERT_SUMMARIES.map(e => e.category))];
  const authorities = ["All", ...new Set(EXPERT_SUMMARIES.map(e => e.authority))];
  const timeRanges = [
    { label: "All Time", value: "All" },
    { label: "Last 7 Days", value: "7" },
    { label: "Last 30 Days", value: "30" },
    { label: "Last 90 Days", value: "90" }
  ];

  const filteredSummaries = EXPERT_SUMMARIES.filter(item => {
    const matchCategory = filterCategory === "All" || item.category === filterCategory;
    const matchAuthority = filterAuthority === "All" || item.authority === filterAuthority;
    const matchSearch = item.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.authority.toLowerCase().includes(searchTerm.toLowerCase());

    let matchTime = true;
    if (filterTime !== "All") {
      const itemDate = new Date(item.date);
      const now = new Date();
      const diffDays = Math.ceil(Math.abs(now - itemDate) / (1000 * 60 * 60 * 24));
      matchTime = diffDays <= parseInt(filterTime);
    }

    return matchCategory && matchAuthority && matchSearch && matchTime;
  });

  useEffect(() => {
    if (filteredSummaries.length > 0 && !filteredSummaries.find(s => s.id === selectedSummary.id)) {
      setSelectedSummary(filteredSummaries[0]);
    }
  }, [filterCategory, filterAuthority, filterTime, searchTerm]);

  useEffect(() => {
    setChatHistory([
      {
        sender: "ai",
        text: `Hello! I am your AI Expert Assistant for the ${selectedSummary.authority} document on "${selectedSummary.headline}". Feel free to ask any question by typing or clicking the microphone icon.`
      }
    ]);
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }, [selectedSummary]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';
      rec.onresult = (event) => {
        setChatInput(event.results[0][0].transcript);
        setIsListening(false);
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return alert("Voice recognition supported in Chrome/Edge.");
    if (isListening) { recognitionRef.current.stop(); setIsListening(false); }
    else { recognitionRef.current.start(); setIsListening(true); }
  };

  const speakText = (text) => {
    if (!window.speechSynthesis) return;
    if (isSpeaking) { window.speechSynthesis.cancel(); setIsSpeaking(false); return; }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userQuestion = chatInput.trim();
    setChatInput("");
    setChatHistory(prev => [...prev, { sender: "user", text: userQuestion }]);
    setChatLoading(true);

    setTimeout(() => {
      let aiResponse = `Regarding "${selectedSummary.headline}" from ${selectedSummary.authority}: ${selectedSummary.expert_insight}`;
      setChatHistory(prev => [...prev, { sender: "ai", text: aiResponse }]);
      setChatLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F4F2EE] text-stone-800 font-sans relative pb-20">
      <div className="cyber-grid"></div>
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>

      {/* Top Nav */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-stone-200 px-6 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-amber-600 p-2 rounded-xl text-white shadow-sm">
            <Activity size={22} />
          </div>
          <span className="text-xl md:text-2xl font-black tracking-tight text-stone-900">Cliniminds <span className="text-amber-600">Intel</span></span>
        </div>

        <div className="hidden md:flex bg-stone-100 p-1.5 rounded-xl border border-stone-200 gap-1">
          <button onClick={() => navigate('/')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">Home</button>
          <button onClick={() => navigate('/comparison')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">CCT</button>
          <button onClick={() => navigate('/expert-summaries')} className="px-4 py-2 text-sm font-bold rounded-lg bg-amber-600 text-white shadow-sm">Expert Summaries</button>
          <button onClick={() => navigate('/contact')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">Contact Us</button>
        </div>

        <button 
          onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }}
          className="text-sm font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-xl border border-orange-200"
        >
          Log Out
        </button>
      </nav>

      <main className="max-w-[1500px] mx-auto px-4 md:px-8 pt-8 relative z-10">
        
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-black text-amber-700 uppercase tracking-widest mb-2">
            <Award size={16} /> Human-Curated + AI Verified Intelligence
          </div>
          <h1 className="text-4xl font-black text-stone-900 mb-2">
            Expert <span className="text-amber-600">Summaries</span>
          </h1>
          <p className="text-stone-500">Deep 1–2 page AI-generated & expert-reviewed regulatory briefs with interactive AI Q&A.</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-stone-200 rounded-2xl p-4 mb-8 shadow-sm flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-2.5 text-stone-400" size={16} />
              <input 
                type="text" 
                placeholder="Search headline or authority..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2 pl-9 pr-3 text-xs font-medium text-stone-800 focus:bg-white focus:outline-none focus:border-amber-600"
              />
            </div>

            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold text-stone-700 focus:outline-none focus:border-amber-600">
              {categories.map(cat => <option key={cat} value={cat}>{cat === "All" ? "All Categories" : cat}</option>)}
            </select>

            <select value={filterAuthority} onChange={(e) => setFilterAuthority(e.target.value)} className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold text-stone-700 focus:outline-none focus:border-amber-600">
              {authorities.map(auth => <option key={auth} value={auth}>{auth === "All" ? "All Authorities" : auth}</option>)}
            </select>

            <select value={filterTime} onChange={(e) => setFilterTime(e.target.value)} className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold text-stone-700 focus:outline-none focus:border-amber-600">
              {timeRanges.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>

          <button 
            onClick={() => { setSearchTerm(""); setFilterCategory("All"); setFilterAuthority("All"); setFilterTime("All"); }}
            className="text-xs font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 px-3 py-2 rounded-lg flex items-center gap-1 shrink-0"
          >
            <X size={14} /> Reset Filters
          </button>
        </div>

        {/* Main Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left List */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest">Select Brief ({filteredSummaries.length})</h3>
            {filteredSummaries.map((item) => {
              const isSelected = selectedSummary.id === item.id;
              return (
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  key={item.id}
                  onClick={() => setSelectedSummary(item)}
                  className={`cursor-pointer p-5 rounded-2xl border transition-all ${
                    isSelected 
                      ? 'bg-amber-50 border-amber-500 shadow-sm' 
                      : 'bg-white border-stone-200 hover:border-amber-300'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-200">{item.authority}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                      item.impact === 'High' ? 'bg-orange-100 text-orange-800' : 'bg-amber-100 text-amber-800'
                    }`}>{item.impact} Impact</span>
                  </div>
                  <h4 className="text-sm font-bold text-stone-900 leading-snug mb-2">{item.headline}</h4>
                  <div className="flex justify-between items-center text-xs text-stone-500 font-semibold">
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                  </div>
                </motion.div>
              );
            })}
            {filteredSummaries.length === 0 && (
              <div className="p-6 text-center bg-white rounded-2xl border border-stone-200 text-stone-500 text-sm">No briefs match these filters.</div>
            )}
          </div>

          {/* Right Detail */}
          <div className="lg:col-span-8 space-y-6">
            {selectedSummary && (
              <>
                <motion.div key={selectedSummary.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-lg text-xs font-black">{selectedSummary.authority}</span>
                        <span className="bg-stone-100 text-stone-700 border border-stone-200 px-2.5 py-1 rounded-lg text-xs font-black">{selectedSummary.document_type}</span>
                      </div>
                      <h2 className="text-2xl font-black text-stone-900 leading-tight">{selectedSummary.headline}</h2>
                    </div>

                    <button
                      onClick={() => speakText(selectedSummary.summary)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-600 hover:text-white transition-all"
                    >
                      {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                      {isSpeaking ? "Stop Audio" : "Listen Summary"}
                    </button>
                  </div>

                  <div className="space-y-4 text-stone-700 text-sm leading-relaxed mb-6 whitespace-pre-line">
                    {selectedSummary.summary}
                  </div>

                  <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 mb-6">
                    <h4 className="text-xs font-black text-amber-800 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <CheckCircle2 size={14} /> Expert Review — {selectedSummary.expert} ({selectedSummary.role})
                    </h4>
                    <p className="text-stone-800 text-sm font-medium leading-relaxed">{selectedSummary.expert_insight}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-200">
                    <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
                      <UserCheck size={16} className="text-amber-600" />
                      Reviewed by <span className="font-bold text-stone-900">{selectedSummary.expert}</span> on {selectedSummary.date}
                    </div>
                    <a
                      href={selectedSummary.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-600 text-white text-xs font-black transition-all shadow-sm"
                    >
                      Official Authority Source <ExternalLink size={14} />
                    </a>
                  </div>
                </motion.div>

                {/* AI Chat Box */}
                <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 border-b border-stone-100 pb-4">
                    <div className="bg-amber-100 p-2 rounded-xl text-amber-700 border border-amber-200">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-stone-900 uppercase tracking-wider">AI Expert Document Assistant</h3>
                      <p className="text-xs text-stone-500">Ask any doubt or question about this specific document using text or voice.</p>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-60 overflow-y-auto pr-2 mb-4">
                    {chatHistory.map((msg, i) => (
                      <div key={i} className={`p-3.5 rounded-2xl text-sm leading-relaxed max-w-[90%] ${
                        msg.sender === 'user' 
                          ? 'bg-amber-600 text-white ml-auto rounded-br-none font-medium' 
                          : 'bg-stone-50 border border-stone-200 text-stone-800 mr-auto rounded-bl-none'
                      }`}>
                        <div className="flex items-start justify-between gap-3">
                          <p>{msg.text}</p>
                          {msg.sender === 'ai' && (
                            <button onClick={() => speakText(msg.text)} className="text-amber-600 hover:text-amber-800 shrink-0 mt-1">
                              <Volume2 size={15} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <button
                      type="button"
                      onClick={toggleListening}
                      className={`p-3 rounded-xl border transition-all ${
                        isListening ? 'bg-orange-600 text-white border-orange-500 animate-pulse' : 'bg-stone-50 text-amber-700 border-stone-200 hover:border-amber-500'
                      }`}
                    >
                      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                    </button>
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask about timelines, compliance requirements..."
                      className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-amber-600"
                    />
                    <button type="submit" className="px-5 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl transition-all flex items-center gap-2">
                      <Send size={16} />
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}