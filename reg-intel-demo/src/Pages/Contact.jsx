import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-[#F4F2EE] text-stone-800 font-sans relative">
      <div className="cyber-grid"></div>

      <nav className="bg-white/90 backdrop-blur-xl border-b border-stone-200 px-6 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-amber-600 p-2 rounded-xl text-white"><Activity size={22} /></div>
          <span className="text-xl md:text-2xl font-black tracking-tight text-stone-900">Cliniminds <span className="text-amber-600">Intel</span></span>
        </div>

        <div className="hidden md:flex bg-stone-100 p-1.5 rounded-xl border border-stone-200 gap-1">
          <button onClick={() => navigate('/')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">Home</button>
          <button onClick={() => navigate('/comparison')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">CCT</button>
          <button onClick={() => navigate('/expert-summaries')} className="px-4 py-2 text-sm font-bold rounded-lg text-stone-600 hover:text-amber-700">Expert Summaries</button>
          <button onClick={() => navigate('/contact')} className="px-4 py-2 text-sm font-bold rounded-lg bg-amber-600 text-white">Contact Us</button>
        </div>

        <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="text-sm font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-xl border border-orange-200">
          Log Out
        </button>
      </nav>

      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)] relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-stone-200 rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-xl">
          <h1 className="text-4xl font-black text-stone-900 mb-2">Contact <span className="text-amber-600">Us</span></h1>
          <p className="text-stone-500 mb-8">Have questions about the Regulatory Intelligence Platform? Get in touch.</p>

          {sent && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl mb-6 text-sm font-bold">
              ✅ Message sent successfully!
            </div>
          )}

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200">
              <div className="bg-amber-100 p-3 rounded-xl text-amber-700"><Mail size={24} /></div>
              <div><p className="text-xs text-stone-400 font-bold uppercase">Email</p><p className="text-stone-900 font-bold">support@cliniminds.com</p></div>
            </div>
            <div className="flex items-center gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200">
              <div className="bg-amber-100 p-3 rounded-xl text-amber-700"><Phone size={24} /></div>
              <div><p className="text-xs text-stone-400 font-bold uppercase">Phone</p><p className="text-stone-900 font-bold">+91 123 456 7890</p></div>
            </div>
            <div className="flex items-center gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200">
              <div className="bg-amber-100 p-3 rounded-xl text-amber-700"><MapPin size={24} /></div>
              <div><p className="text-xs text-stone-400 font-bold uppercase">Office</p><p className="text-stone-900 font-bold">Noida, India</p></div>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input type="text" name="user_name" placeholder="Your Name" required className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 focus:bg-white focus:outline-none focus:border-amber-600" />
            <input type="email" name="user_email" placeholder="Your Email" required className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 focus:bg-white focus:outline-none focus:border-amber-600" />
            <textarea name="message" placeholder="Your Message" rows={4} required className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 focus:bg-white focus:outline-none focus:border-amber-600"></textarea>
            <button type="submit" className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-black py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md">
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}