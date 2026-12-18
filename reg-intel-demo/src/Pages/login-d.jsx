import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    try {
      // DEMO API ON PORT 8002
      const response = await fetch('http://localhost:8002/api/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData,
      });

      if (!response.ok) throw new Error('Invalid credentials');

      const data = await response.json();
      localStorage.setItem('token', data.access_token);
      navigate('/');
    } catch (err) {
      setError('Invalid username or password. Try admin / admin123');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F2EE] flex items-center justify-center relative overflow-hidden p-4 font-sans">
      <div className="cyber-grid"></div>
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-10 rounded-3xl border border-stone-200 shadow-xl w-full max-w-md relative z-10"
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-br from-amber-600 to-orange-700 p-3.5 rounded-2xl text-white shadow-lg shadow-amber-600/25 mb-4">
            <Activity size={32} />
          </div>
          <h2 className="text-3xl font-black text-stone-900">
            Cliniminds <span className="text-amber-600">Intel</span>
          </h2>
          <p className="text-stone-500 mt-1.5 text-sm font-medium">Regulatory Intelligence Platform</p>
        </div>

        {error && (
          <div className="bg-orange-50 border border-orange-200 text-orange-800 p-3.5 rounded-xl mb-6 text-sm font-semibold flex items-center gap-2">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-xs font-black text-stone-600 uppercase tracking-wider mb-2 block">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 text-stone-400" size={20} />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl py-3 pl-12 pr-4 text-stone-900 font-medium focus:bg-white focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 transition-all"
                placeholder="admin"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-black text-stone-600 uppercase tracking-wider mb-2 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-stone-400" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl py-3 pl-12 pr-4 text-stone-900 font-medium focus:bg-white focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-black py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-amber-600/25"
          >
            Sign In <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-center gap-2 text-xs font-bold text-stone-400">
          <ShieldCheck size={14} className="text-amber-600" /> Demo Credentials: admin / admin123
        </div>
      </motion.div>
    </div>
  );
}