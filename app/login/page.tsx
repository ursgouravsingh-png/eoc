'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Terminal, ShieldAlert, Cpu, Lock, Power } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) throw error;

      // Successful login redirect to main console dashboard
      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Access Denied. Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050a14] p-4 font-mono text-slate-200 relative overflow-hidden">
      {/* Background Arc Reactor Glowing Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#070f1e]/80 border border-cyan-500/20 rounded-2xl p-8 backdrop-blur-md shadow-[0_0_50px_rgba(6,182,212,0.05)] relative z-10">
        
        {/* Header Reactor Icon */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="w-14 h-14 rounded-full bg-radial-gradient(circle, #0891b2 0%, #050a14 100%) border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <Power className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold tracking-widest text-cyan-400">A.C. J.A.R.V.I.S.</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Enterprise Mainframe Auth v1.0</p>
          </div>
        </div>

        {/* Diagnostic Alert Box */}
        {errorMsg && (
          <div className="mb-6 p-3 bg-red-950/20 border border-red-500/30 rounded-lg flex gap-2.5 items-start text-xs text-red-400">
            <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase block mb-0.5">Authorization Error</span>
              {errorMsg}
            </div>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-cyan-500/70 font-bold block">Access ID</label>
            <div className="relative">
              <input
                required
                type="email"
                placeholder="admin@aquacolloids.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all focus:box-shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-cyan-500/70 font-bold block">Security Passphrase</label>
            <div className="relative">
              <input
                required
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all focus:box-shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white rounded-xl text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Cpu className="w-4 h-4 animate-spin" />
                <span>Authorizing Code...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Verify Access Credentials</span>
              </>
            )}
          </button>
        </form>

        {/* Footer Terminal Specs */}
        <div className="mt-8 border-t border-cyan-950/50 pt-4 flex justify-between items-center text-[9px] text-slate-600">
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            <span>NODE_CONN_SECURE</span>
          </div>
          <span>GRID_SYS_ACTIVE</span>
        </div>

      </div>
    </div>
  );
}
