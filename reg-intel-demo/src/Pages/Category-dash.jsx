import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, ShieldAlert, Calendar, ChevronRight, Frown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CategoryDetails() {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filterImpact, setFilterImpact] = useState([]);
  const [filterAuthority, setFilterAuthority] = useState([]);
  const [filterDate, setFilterDate] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/login'; return; }

    fetch('http://localhost:8002/api/updates', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const catData = data.filter(u => u.Categories && u.Categories.includes(categoryName));
          setUpdates(catData);
        }
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, [categoryName]);

  const authorities = [...new Set(updates.map(u => u.AuthorityName))];

  const filteredUpdates = updates.filter(u => {
    if (filterImpact.length > 0 && !filterImpact.includes(u.ImpactRating)) return false;
    if (filterAuthority.length > 0 && !filterAuthority.includes(u.AuthorityName)) return false;
    if (filterDate !== "All") {
      const date = new Date(u.CreatedAt);
      const now = new Date();
      const diffDays = Math.ceil(Math.abs(now - date) / (1000 * 60 * 60 * 24));
      if (filterDate === "Today" && diffDays > 1) return false;
      if (filterDate === "Week" && diffDays > 7) return false;
      if (filterDate === "Month" && diffDays > 30) return false;
    }
    return true;
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F2EE]">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="text-amber-600">
        <Filter size={48} />
      </motion.div>
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#F4F2EE] flex flex-col font-sans text-stone-800">
      
      {/* Top Nav */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-stone-200 px-6 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate('/')}>
          <div className="bg-stone-100 p-2 rounded-full group-hover:bg-amber-600 transition-colors border border-stone-200">
            <ArrowLeft size={20} className="text-stone-700 group-hover:text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-stone-800 group-hover:text-amber-700 transition-colors">Back to Dashboard</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-stone-400 text-xs font-black tracking-wider uppercase">Viewing:</span>
          <span className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-sm font-black">{categoryName}</span>
        </div>
      </nav>

      <main className="flex-1 max-w-[1500px] w-full mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar (Filters) */}
        <motion.aside initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white rounded-3xl shadow-sm border border-stone-200 p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6 border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <Filter size={20} className="text-amber-600"/>
                <h2 className="font-black text-stone-900 text-lg uppercase tracking-wide">Filters</h2>
              </div>
              {(filterImpact.length > 0 || filterAuthority.length > 0 || filterDate !== "All") && (
                <button 
                  onClick={() => { setFilterImpact([]); setFilterAuthority([]); setFilterDate("All"); }}
                  className="text-xs font-black text-orange-700 hover:text-orange-800 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-lg transition-colors"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="mb-8">
              <h3 className="text-xs font-black text-stone-400 mb-3 uppercase tracking-widest">Impact Level</h3>
              <div className="space-y-2">
                {['High', 'Medium', 'Low'].map(level => (
                  <label key={level} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={filterImpact.includes(level)}
                      onChange={(e) => {
                        if (e.target.checked) setFilterImpact([...filterImpact, level]);
                        else setFilterImpact(filterImpact.filter(i => i !== level));
                      }}
                      className="w-4 h-4 accent-amber-600 rounded border-stone-300 cursor-pointer"
                    />
                    <span className={`text-sm font-bold ${
                      level === 'High' ? 'text-orange-700' : level === 'Medium' ? 'text-amber-700' : 'text-stone-600'
                    }`}>{level}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xs font-black text-stone-400 mb-3 uppercase tracking-widest">Date Range</h3>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-stone-400" size={16} />
                <select 
                  value={filterDate} 
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm font-bold text-stone-800 focus:outline-none focus:border-amber-600 cursor-pointer"
                >
                  <option value="All">All Time</option>
                  <option value="Today">Today</option>
                  <option value="Week">Last 7 Days</option>
                  <option value="Month">Last 30 Days</option>
                </select>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black text-stone-400 mb-3 uppercase tracking-widest">Authority</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {authorities.map(auth => (
                  <label key={auth} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={filterAuthority.includes(auth)}
                      onChange={(e) => {
                        if (e.target.checked) setFilterAuthority([...filterAuthority, auth]);
                        else setFilterAuthority(filterAuthority.filter(i => i !== auth));
                      }}
                      className="w-4 h-4 accent-amber-600 rounded border-stone-300 cursor-pointer"
                    />
                    <span className="text-sm font-bold text-stone-600 group-hover:text-amber-700 transition-colors">{auth}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-4xl font-black text-stone-900 mb-2">{categoryName} Updates</h1>
            <p className="text-stone-500 text-lg font-medium">Showing <span className="font-black text-amber-600">{filteredUpdates.length}</span> results based on your filters.</p>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredUpdates.length === 0 ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-16 rounded-3xl border border-stone-200 text-center shadow-sm flex flex-col items-center">
                <div className="bg-stone-100 p-4 rounded-full mb-4">
                  <Frown size={48} className="text-stone-400" />
                </div>
                <h3 className="text-2xl font-black text-stone-900 mb-2">No matching updates</h3>
                <p className="text-stone-500 text-lg">Try adjusting your filters to see more results.</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {filteredUpdates.map((update, idx) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                    key={update.RecordID} 
                    className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 hover:border-amber-400 hover:shadow-md transition-all flex flex-col group"
                  >
                    <div className="flex justify-between items-start mb-5">
                      <span className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${
                        update.ImpactRating === 'High' ? 'bg-orange-100 text-orange-800 border border-orange-200' :
                        update.ImpactRating === 'Medium' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 
                        'bg-stone-100 text-stone-700 border border-stone-200'
                      }`}>
                        {update.ImpactRating === 'High' && <ShieldAlert size={14}/>}
                        {update.ImpactRating}
                      </span>
                      <span className="text-sm font-bold text-stone-500 flex items-center gap-1.5">
                        <Calendar size={16} /> 
                        {new Date(update.CreatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-stone-900 mb-3 leading-snug group-hover:text-amber-700 transition-colors">{update.Headline}</h3>
                    
                    <div className="text-xs font-black text-stone-600 bg-stone-100 px-3 py-1.5 rounded-lg w-fit mb-5 uppercase tracking-wide border border-stone-200">
                      {update.AuthorityName} • {update.DocumentType}
                    </div>

                    <p className="text-stone-600 text-sm leading-relaxed mb-8 flex-grow">
                      {update.AISummary}
                    </p>

                    <a 
                      href={update.SourceUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-auto w-full py-3 bg-stone-900 hover:bg-amber-600 text-white text-center rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      Read Source Document <ChevronRight size={18} />
                    </a>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </motion.div>
  );
}