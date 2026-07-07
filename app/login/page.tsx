'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Lock, Eye, EyeOff, AlertCircle, ArrowLeft, LogIn } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [logoUrl, setLogoUrl] = useState('/bss-logo.png');

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.site?.logo) {
          setLogoUrl(data.site.logo);
        }
      })
      .catch((err) => console.error('Error loading logo:', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsShaking(false);

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      triggerShake();
      return;
    }

    setLoading(true);

    // Simulate network latency
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        sessionStorage.setItem('isAdminLoggedIn', 'true');
        router.push('/admin');
      } else {
        setError('Invalid username or password.');
        setLoading(false);
        triggerShake();
      }
    }, 1000);
  };

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative items-center justify-center p-4 overflow-hidden font-sans">
      {/* Decorative Background Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Back to Home Button */}
      <a 
        href="/"
        className="absolute top-6 left-6 text-slate-400 hover:text-white flex items-center gap-2 text-sm font-semibold transition bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/5 hover:border-white/10"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </a>

      {/* Main Glass Card */}
      <div className={`w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl relative z-10 transition-all duration-300 ${
        isShaking ? 'animate-shake' : ''
      }`}>
        {/* Brand / Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-16 h-12 mb-3">
            <Image 
              src={logoUrl} 
              alt="PT BSS Indonesia Logo" 
              fill
              className="object-contain"
            />
          </div>
          <h2 className="text-xl font-bold text-white tracking-wider">PT. BSS INDONESIA</h2>
          <p className="text-slate-400 text-xs mt-1 font-medium">Control Panel Access Portal</p>
        </div>

        {/* Error Alert Message */}
        {error && (
          <div className="mb-5 flex items-center gap-2.5 p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm font-medium animate-fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username Input */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Username</label>
            <div className="relative">
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                placeholder="Enter admin username"
                className="w-full bg-slate-950/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition placeholder-slate-500"
              />
              <User className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                placeholder="Enter password"
                className="w-full bg-slate-950/50 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition placeholder-slate-500"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-slate-500 hover:text-white transition"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:bg-slate-800 text-white py-3 px-4 rounded-xl shadow-lg shadow-[#3b82f6]/20 font-bold transition flex items-center justify-center gap-2 text-sm mt-8 border border-transparent disabled:border-white/5"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        {/* Hints / Credentials Helper */}
        <div className="mt-8 text-center bg-white/5 border border-white/5 rounded-xl p-3.5">
          <p className="text-xs text-slate-400">
            🔒 <span className="font-semibold text-slate-300">Credentials Hint:</span>
          </p>
          <div className="flex justify-center gap-4 text-xs font-semibold text-slate-400 mt-1">
            <span>Username: <code className="text-[#3b82f6] bg-slate-950 px-1.5 py-0.5 rounded">admin</code></span>
            <span>Password: <code className="text-[#3b82f6] bg-slate-950 px-1.5 py-0.5 rounded">admin</code></span>
          </div>
        </div>
      </div>

      {/* Styled Shake Animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-6px); }
          20%, 40%, 60%, 80% { transform: translateX(6px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
