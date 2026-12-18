import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowLeft, Globe, ShieldAlert, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const COUNTRIES = ["USA", "Europe", "UK", "India", "Japan", "Australia", "Global"];
const AUTH_COUNTRY = {
  "US FDA": "USA", "EMA": "Europe", "UK MHRA": "UK", "CDSCO": "India",
  "PMDA": "Japan", "TGA": "Australia", "WHO Prequalification": "Global",
};

export default function Comparison() {
  const navigate = useNavigate();
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Biotechnology");

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/login'; return; }

    fetch('http://localhost:8002/api/updates', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setUpdates(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const allCategories = [...new Set(updates.flatMap(u => u.Categories.split(', ').map(c => c.trim())))].filter(Boolean);
  const categoryUpdates = updates.filter(u => u.Categories.includes(selectedCategory));

  const matrix = {};
  COUNTRIES.forEach(country => {
    matrix[country] = categoryUpdates.filter(u => AUTH_COUNTRY[u.AuthorityName] === country);
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F2EE]">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="text-amber-600">
        <Activity size={48} />
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F2EE] text-stone-800 font-sans relative pb-20">
      <div className="cyber-grid"></div>

      <nav className="bg-white/90 backdrop-blur-xl border-b border-stone-200 px-6 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-amber-600 p-2 rounded-xl text-white"><Activity size={22} /></div>
          <span className="text-xl md:text-2xl font-black tracking-tight text-stone-900">Cliniminds <span className="text-amber-600">Intel</span></span>
        </div>

        <div className="hidden md:flex bg-stone-100 p-1.5 rounded-xl border border-stone-200 gap-1">
          <button onClick={() => navigate('/')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">Home</button>
          <button onClick={() => navigate('/comparison')} className="px-4 py-2 text-sm font-bold rounded-lg bg-amber-600 text-white">CCT</button>
          <button onClick={() => navigate('/expert-summaries')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">Expert Summaries</button>
          <button onClick={() => navigate('/contact')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">Contact Us</button>
        </div>

        <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="text-sm font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-xl border border-orange-200">
          Log Out
        </button>
      </nav>

      <main className="max-w-[1500px] mx-auto px-4 md:px-8 pt-8 relative z-10">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800 mb-4">
              <ArrowLeft size={16} /> Back to Dashboard
            </button>
            <h1 className="text-4xl font-black text-stone-900">Cross-Country <span className="text-amber-600">Comparison</span></h1>
            <p className="text-stone-500 mt-2">Compare how different global authorities regulate the same category.</p>
          </div>

          <div className="flex flex-wrap bg-white p-1.5 rounded-xl border border-stone-200 gap-1 shadow-sm">
            {allCategories.slice(0, 6).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${
                  selectedCategory === cat ? 'bg-amber-600 text-white shadow-sm' : 'text-stone-600 hover:text-amber-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50">
                  <th className="p-5 text-xs font-black text-stone-500 uppercase tracking-widest w-48">Region / Country</th>
                  <th className="p-5 text-xs font-black text-stone-500 uppercase tracking-widest w-48">Authority</th>
                  <th className="p-5 text-xs font-black text-stone-500 uppercase tracking-widest">Document Summary & Headline</th>
                  <th className="p-5 text-xs font-black text-stone-500 uppercase tracking-widest w-32">Impact</th>
                  <th className="p-5 text-xs font-black text-stone-500 uppercase tracking-widest w-32">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {COUNTRIES.map(country => {
                  const countryUpdates = matrix[country];
                  if (countryUpdates.length === 0) {
                    return (
                      <tr key={country} className="hover:bg-stone-50/50">
                        <td className="p-5 font-bold text-stone-700 flex items-center gap-2"><Globe size={16} className="text-stone-400"/> {country}</td>
                        <td className="p-5 text-stone-400">—</td>
                        <td className="p-5 text-stone-400 italic text-sm">No updates in this category.</td>
                        <td className="p-5 text-stone-400">—</td>
                        <td className="p-5"><span className="text-xs font-bold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-md">Pending</span></td>
                      </tr>
                    );
                  }
                  return countryUpdates.map((update, idx) => (
                    <tr key={`${country}-${update.RecordID}`} className="hover:bg-amber-50/40 transition-colors">
                      <td className="p-5 align-top">
                        {idx === 0 && <div className="font-black text-stone-900 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500"></div>{country}</div>}
                      </td>
                      <td className="p-5 align-top">
                        <span className="text-xs font-black text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">{update.AuthorityName}</span>
                      </td>
                      <td className="p-5 align-top">
                        <h3 className="text-base font-bold text-stone-900 mb-1">{update.Headline}</h3>
                        <p className="text-sm text-stone-600 leading-relaxed">{update.AISummary}</p>
                        <div className="mt-2 text-xs font-bold text-stone-400 flex items-center gap-1"><Calendar size={12}/> {new Date(update.CreatedAt).toLocaleDateString()}</div>
                      </td>
                      <td className="p-5 align-top">
                        <span className={`px-3 py-1 rounded-full text-xs font-black uppercase flex items-center gap-1 w-fit ${
                          update.ImpactRating === 'High' ? 'bg-orange-100 text-orange-800 border border-orange-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
                        }`}>
                          {update.ImpactRating === 'High' && <ShieldAlert size={12}/>} {update.ImpactRating}
                        </span>
                      </td>
                      <td className="p-5 align-top">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md flex items-center gap-1 w-fit">
                          <CheckCircle2 size={12}/> Final
                        </span>
                      </td>
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>
    </div>
  );
}