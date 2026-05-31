'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Send, Sparkles, Zap, Brain, Search, Circle,
  ChevronRight, Layers, BookOpen, TrendingUp,
  Users, FileText, ArrowRight, Cpu, Power, Activity, Terminal,
  Mic, MicOff, Volume2, VolumeX, Eye
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

type Message = {
  id: number;
  role: 'user' | 'ai';
  content: string | React.ReactNode;
  textForSpeech?: string;
  timestamp: string;
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: 'ai',
    timestamp: '08:00',
    textForSpeech: "System online. Good morning, Sir. Jarvis diagnostics are fully functional. Awaiting your codeword voice commands.",
    content: (
      <div className="space-y-3 font-mono text-[13px]">
        <p className="text-cyan-400 font-bold border-b border-cyan-950 pb-2 flex items-center gap-2">
          <Terminal className="w-4 h-4 animate-pulse" /> [A.C. J.A.R.V.I.S. ONLINE]
        </p>
        <p className="text-slate-350">
          Good morning, <span className="text-cyan-300 font-bold">Sir</span>. I have compiled diagnostics across all 16 modules of the Aqua Colloids mainframe.
        </p>
        <div className="grid grid-cols-1 gap-2 mt-2">
          <div className="p-2 bg-cyan-950/20 border border-cyan-800/20 rounded text-slate-400">
            System status is nominal. Background listening is active. Speak any codeword to trigger recording!
          </div>
        </div>
        <p className="text-slate-500 text-xs">How may I assist your operations today, Sir?</p>
      </div>
    ),
  }
];

const WAKE_WORDS = [
  'hey jarvis',
  'hello jarvis',
  'jarvis',
  'abey jarvis',
  'sun be jarvis',
  'bhai jarvis',
  'ek baat btao jarvis'
];

const SUGGESTED_PROMPTS = [
  { label: 'System status report', icon: '⚡' },
  { label: 'Run lead diagnostics', icon: '📊' },
  { label: 'Check product spec sheets', icon: '🔬' },
  { label: 'Objective status', icon: '🎯' },
];

const MODULES = [
  { name: 'CRM CORE', icon: Users, color: '#06b6d4' },
  { name: 'R&D MAIN', icon: BookOpen, color: '#8b5cf6' },
  { name: 'LEDGER', icon: TrendingUp, color: '#10b981' },
  { name: 'TASKS GRID', icon: Layers, color: '#f59e0b' },
  { name: 'ARCHIVE', icon: FileText, color: '#3b82f6' },
  { name: 'PRODUCTION', icon: Cpu, color: '#0ea5e9' },
];

export default function AICopilotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [activeEngine, setActiveEngine] = useState<'gemini' | 'chatgpt'>('gemini');
  
  // Voice & Speech recognition states
  const [isListening, setIsListening] = useState(false);
  const [isBackgroundListening, setIsBackgroundListening] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load chat history from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('jarvis_chat_history');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const sanitized = parsed.map((msg: any) => {
            if (typeof msg.content === 'object' && msg.content !== null) {
              return {
                ...msg,
                content: msg.textForSpeech || 'System diagnostic content.'
              };
            }
            return msg;
          });
          setMessages(sanitized);
        } catch (e) {
          console.error("Failed to parse chat history:", e);
          setMessages(INITIAL_MESSAGES);
        }
      } else {
        setMessages(INITIAL_MESSAGES);
      }
    }
  }, []);

  // Save chat history to localStorage on message state changes (serializing JSX to text fallback)
  useEffect(() => {
    if (typeof window !== 'undefined' && messages.length > 0) {
      const serializableMessages = messages.map(msg => {
        if (typeof msg.content === 'object' && msg.content !== null) {
          return {
            ...msg,
            content: msg.textForSpeech || 'System diagnostic report.'
          };
        }
        return msg;
      });
      localStorage.setItem('jarvis_chat_history', JSON.stringify(serializableMessages));
    }
  }, [messages]);

  // Sync state with global voice events
  useEffect(() => {
    const handleVoiceCommand = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.query) {
        handleSend(customEvent.detail.query);
      }
    };

    const handleListenStart = () => setIsListening(true);
    const handleListenEnd = () => setIsListening(false);

    const syncHistory = () => {
      const stored = localStorage.getItem('jarvis_chat_history');
      if (stored) {
        setMessages(JSON.parse(stored));
      }
    };

    window.addEventListener('jarvis-voice-command', handleVoiceCommand);
    window.addEventListener('jarvis-listen-start', handleListenStart);
    window.addEventListener('jarvis-listen-end', handleListenEnd);
    window.addEventListener('storage', syncHistory);

    return () => {
      window.removeEventListener('jarvis-voice-command', handleVoiceCommand);
      window.removeEventListener('jarvis-listen-start', handleListenStart);
      window.removeEventListener('jarvis-listen-end', handleListenEnd);
      window.removeEventListener('storage', syncHistory);
    };
  }, [messages]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const queryParam = searchParams.get('query');
      if (queryParam) {
        handleSend(queryParam);
        // Clean URL parameter
        const newUrl = window.location.pathname;
        window.history.replaceState({}, '', newUrl);
      }
    }
  }, []);

  // Text-To-Speech Function
  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined') return;
    window.speechSynthesis.cancel(); 
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const jarvisVoice = voices.find(v => v.name.toLowerCase().includes('google us english') || v.name.toLowerCase().includes('male') || v.lang.startsWith('en'));
    if (jarvisVoice) {
      utterance.voice = jarvisVoice;
    }
    utterance.rate = 1.05;
    utterance.pitch = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    // Dispatch manual trigger event to global controller to start listening session
    window.dispatchEvent(new Event('jarvis-trigger-listen'));
  };

  const handleSend = async (customQuery?: string) => {
    const query = (customQuery || inputValue).trim();
    if (!query) return;
    
    // Clean query from wake words if they prefixed the command
    let cleanQuery = query;
    WAKE_WORDS.forEach(word => {
      if (cleanQuery.toLowerCase().startsWith(word)) {
        cleanQuery = cleanQuery.substring(word.length).trim();
      }
    });

    if (!cleanQuery) return;

    const userMsg: Message = {
      id: messages.length + 1,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsStreaming(true);

    try {
      const supabase = createClient()
      let aiResponseContent: React.ReactNode = '';
      let speechTextVal = '';

      const queryLower = cleanQuery.toLowerCase();

      if (queryLower.includes('lead') || queryLower.includes('indiamart') || queryLower.includes('linkedin') || queryLower.includes('diagnostic')) {
        const { data: leadsData } = await supabase.from('leads').select('*');
        const count = leadsData?.length || 0;
        const imCount = leadsData?.filter(l => l.source === 'IndiaMART').length || 0;
        const liCount = leadsData?.filter(l => l.source === 'LinkedIn').length || 0;
        const highFit = leadsData?.filter(l => (l.score || 0) >= 80).length || 0;

        speechTextVal = `Jarvis lead scan complete. Diagnostics verify ${count} total profiles active. High fit targets count is ${highFit}.`;

        aiResponseContent = (
          <div className="space-y-3 font-mono text-[13px]">
            <p className="text-cyan-400 font-bold border-b border-cyan-950 pb-2">🎯 [JARVIS LEAD SCAN COMPLETE]</p>
            <p className="text-slate-350">Diagnostics verify <strong className="text-cyan-300">{count} total profiles</strong> active in the pipeline grid:</p>
            <div className="bg-slate-950/40 p-2.5 border border-slate-900 rounded space-y-1 text-slate-400">
              <div className="flex justify-between"><span>IndiaMART Inbound:</span><span className="text-white font-bold">{imCount}</span></div>
              <div className="flex justify-between"><span>LinkedIn navigator:</span><span className="text-white font-bold">{liCount}</span></div>
              <div className="flex justify-between"><span>High match fit priority (Score &ge; 80):</span><span className="text-emerald-400 font-bold">{highFit}</span></div>
            </div>
            <p className="text-[11px] text-slate-500">Sir, I suggest we reply to qualified accounts directly inside the <a href="/leads" className="text-cyan-400 underline">Leads workspace</a>.</p>
          </div>
        );
      } else if (queryLower.includes('product') || queryLower.includes('viscosity') || queryLower.includes('xanthan') || queryLower.includes('guar') || queryLower.includes('carrageenan') || queryLower.includes('spec')) {
        const { data: productsData } = await supabase.from('products').select('*');
        const count = productsData?.length || 0;
        
        speechTextVal = `Viscosity database synced. We have ${count} products and formulation blends active in the registry.`;

        aiResponseContent = (
          <div className="space-y-3 font-mono text-[13px]">
            <p className="text-cyan-400 font-bold border-b border-cyan-950 pb-2">🧪 [JARVIS RHEOLOGY DATABASE SYNCED]</p>
            <p className="text-slate-350">We have <strong className="text-violet-400">{count} products and blends</strong> active in the registry, Sir:</p>
            <div className="space-y-1.5 text-xs text-slate-400">
              {productsData?.map(p => (
                <div key={p.id} className="p-2 bg-slate-950/60 rounded border border-slate-900 flex justify-between">
                  <span className="text-slate-300 font-semibold">{p.name} ({p.hydrocolloid_type || 'Blend'})</span>
                  <span className="text-slate-500">Viscosity Specs: {p.viscosity_min}-{p.viscosity_max} cPs</span>
                </div>
              ))}
            </div>
          </div>
        );
      } else if (queryLower.includes('priority') || queryLower.includes('goal') || queryLower.includes('okr') || queryLower.includes('revenue') || queryLower.includes('status')) {
        const { data: goalsData } = await supabase.from('goals').select('*');
        const activeGoals = goalsData?.filter(g => g.status === 'active') || [];

        speechTextVal = `Active goals system loaded. Found ${activeGoals.length} key results active on your dashboard, Sir.`;

        aiResponseContent = (
          <div className="space-y-3 font-mono text-[13px]">
            <p className="text-cyan-400 font-bold border-b border-cyan-950 pb-2">⚡ [JARVIS OBJECTIVE ENGINE NOMINAL]</p>
            <p className="text-slate-350">Active OKR and strategic results trackers loaded, Sir:</p>
            <div className="space-y-2">
              {activeGoals.map(g => {
                const pct = Math.round((Number(g.current_value) / (Number(g.target_value) || 1)) * 100);
                return (
                  <div key={g.id} className="text-xs text-slate-400 bg-slate-950/40 p-2 rounded border border-slate-900/60">
                    <div className="flex justify-between font-medium text-slate-300">
                      <span>{g.title}</span>
                      <span className="text-cyan-400">{pct}%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-950 rounded-full mt-1 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400" style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      } else {
        speechTextVal = "Mainframe records scanned. I am ready to process your instruction, Sir.";
        aiResponseContent = (
          <div className="space-y-3 font-mono text-[13px]">
            <p className="text-slate-350">Yes, Sir. I have scanned the mainframe records. How would you like to direct the system?</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Query triggers ready. Try instructing me to:
            </p>
            <div className="flex gap-2 flex-wrap text-[11px]">
              <span className="bg-slate-950 px-2 py-1 rounded text-cyan-400 border border-slate-900 cursor-pointer" onClick={() => handleSend('Run lead diagnostics')}>"Run lead diagnostics"</span>
              <span className="bg-slate-950 px-2 py-1 rounded text-cyan-400 border border-slate-900 cursor-pointer" onClick={() => handleSend('Check product spec sheets')}>"Check product spec sheets"</span>
              <span className="bg-slate-950 px-2 py-1 rounded text-cyan-400 border border-slate-900 cursor-pointer" onClick={() => handleSend('Objective target status')}>"Objective target status"</span>
            </div>
          </div>
        );
      }

      setTimeout(() => {
        const aiMsg: Message = {
          id: messages.length + 2,
          role: 'ai',
          content: aiResponseContent,
          textForSpeech: speechTextVal,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, aiMsg]);
        setIsStreaming(false);
        if (speechTextVal) {
          speakText(speechTextVal);
        }
      }, 800);

    } catch (e: any) {
      setIsStreaming(false);
      console.error(e);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#050a14', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '20px 32px', borderBottom: '1px solid rgba(6,182,212,0.15)', background: '#070f1e', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'radial-gradient(circle, #0891b2 0%, #050a14 100%)', border: '2px solid #22d3ee', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 0 15px #06b6d4' }} className="animate-glow">
            <Power size={22} className="text-cyan-400 animate-pulse" />
          </div>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: 800, color: '#f1f5f9', margin: 0, fontFamily: 'monospace', letterSpacing: '0.1em' }} className="text-cyan-400">
              A.C. J.A.R.V.I.S.
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <span style={{ padding: '2px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: 700, background: 'rgba(6,182,212,0.1)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.3)', fontFamily: 'monospace' }}>
                VOICE DIALOG SYSTEM V1.5
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#10b981', fontWeight: 600 }}>
                <Circle size={7} fill="#10b981" />
                NOMINAL
              </span>
            </div>
          </div>
        </div>

        {/* Engine switcher, Background recognition & Mute button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Background wake detection indicator */}
          <button
            onClick={() => setIsBackgroundListening(!isBackgroundListening)}
            style={{
              padding: '8px 12px',
              background: isBackgroundListening ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.05)',
              border: isBackgroundListening ? '1px solid rgba(34,211,238,0.3)' : '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: isBackgroundListening ? '#22d3ee' : '#64748b',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'monospace',
              fontSize: '11px',
              fontWeight: 'bold'
            }}
            title="Toggle background codeword detection"
          >
            <Eye size={14} />
            {isBackgroundListening ? 'WAKE WORD ON' : 'WAKE WORD OFF'}
          </button>

          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            style={{
              padding: '8px 12px',
              background: voiceEnabled ? 'rgba(6,182,212,0.1)' : 'rgba(255,255,255,0.05)',
              border: voiceEnabled ? '1px solid rgba(6,182,212,0.3)' : '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: voiceEnabled ? '#22d3ee' : '#64748b',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'monospace',
              fontSize: '11px',
              fontWeight: 'bold'
            }}
          >
            {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            {voiceEnabled ? 'SPEECH ON' : 'MUTED'}
          </button>

          <div style={{ display: 'flex', background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.15)', borderRadius: '8px', padding: '3px' }}>
            <button 
              onClick={() => setActiveEngine('gemini')}
              style={{ padding: '5px 12px', fontSize: '11px', fontWeight: 700, borderRadius: '6px', border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: activeEngine === 'gemini' ? 'rgba(6,182,212,0.2)' : 'transparent', color: activeEngine === 'gemini' ? '#22d3ee' : '#64748b', fontFamily: 'monospace' }}
            >
              GEMINI CORE
            </button>
            <button 
              onClick={() => setActiveEngine('chatgpt')}
              style={{ padding: '5px 12px', fontSize: '11px', fontWeight: 700, borderRadius: '6px', border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: activeEngine === 'chatgpt' ? 'rgba(6,182,212,0.2)' : 'transparent', color: activeEngine === 'chatgpt' ? '#22d3ee' : '#64748b', fontFamily: 'monospace' }}
            >
              GPT GRID
            </button>
          </div>
          <button style={{ padding: '8px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#ef4444', fontSize: '12px', cursor: 'pointer', fontFamily: 'monospace' }} onClick={() => { localStorage.removeItem('jarvis_chat_history'); setMessages([INITIAL_MESSAGES[0]]); }}>
            FLUSH DATA
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Left: Chat */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px', scrollbarWidth: 'thin', scrollbarColor: 'rgba(6,182,212,0.2) transparent' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {messages.map(msg => (
                <div key={msg.id} style={{ display: 'flex', gap: '12px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
                  {/* Avatar */}
                  <div style={{ flexShrink: 0 }}>
                    {msg.role === 'ai' ? (
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'radial-gradient(circle, #0891b2 0%, #050a14 100%)', border: '1px solid #22d3ee', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(6,182,212,0.5)' }}>
                        <Activity size={18} className="text-cyan-400 animate-pulse" />
                      </div>
                    ) : (
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #ef4444, #b91c1c)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 800, color: '#fff', border: '1px solid rgba(239,68,68,0.4)', fontFamily: 'monospace', paddingLeft: '1px', paddingTop: '6px' }}>
                        SR
                      </div>
                    )}
                  </div>

                  {/* Bubble */}
                  <div style={{ maxWidth: '75%' }}>
                    <div style={{
                      padding: '14px 18px', borderRadius: msg.role === 'user' ? '14px 4px 14px 14px' : '4px 14px 14px 14px',
                      background: msg.role === 'user' ? 'rgba(239,68,68,0.05)' : 'rgba(6,182,212,0.03)',
                      border: msg.role === 'user' ? '1px solid rgba(239,68,68,0.25)' : '1px solid rgba(6,182,212,0.2)',
                      fontSize: '13px', lineHeight: 1.7,
                      boxShadow: msg.role === 'ai' ? '0 0 15px rgba(6,182,212,0.05)' : 'none'
                    }}>
                      {typeof msg.content === 'string' ? (
                        <p style={{ margin: 0, color: '#f1f5f9', fontFamily: 'monospace' }}>{msg.content}</p>
                      ) : msg.content}
                    </div>
                    <div style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#475569', marginTop: '4px', padding: '0 4px', fontFamily: 'monospace' }}>
                      <span>{msg.role === 'ai' ? 'J.A.R.V.I.S.' : 'Sir'} · {msg.timestamp}</span>
                      {msg.role === 'ai' && msg.textForSpeech && (
                        <button
                          onClick={() => speakText(msg.textForSpeech || '')}
                          style={{ background: 'none', border: 'none', color: '#06b6d4', cursor: 'pointer', padding: 0 }}
                          title="Repeat Diagnostic Voiceout"
                        >
                          <Volume2 size={11} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Streaming indicator */}
              {isStreaming && (
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'radial-gradient(circle, #0891b2 0%, #050a14 100%)', border: '1px solid #22d3ee', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Activity size={18} className="text-cyan-400 animate-pulse" />
                  </div>
                  <div style={{ padding: '16px 20px', background: 'rgba(6,182,212,0.02)', border: '1px solid rgba(6,182,212,0.15)', borderRadius: '4px 14px 14px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {[0, 1, 2].map(i => (
                      <div
                        key={i}
                        style={{
                          width: '7px', height: '7px', borderRadius: '50%', background: '#22d3ee',
                          animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                    <style>{`@keyframes pulse { 0%,80%,100%{opacity:0.2;transform:scale(0.8)} 40%{opacity:1;transform:scale(1)} }`}</style>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Area */}
          <div style={{ padding: '0 32px 24px', flexShrink: 0 }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              {/* Suggested Prompts */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {SUGGESTED_PROMPTS.map(p => (
                  <button
                    key={p.label}
                    onClick={() => handleSend(p.label)}
                    style={{
                      padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(6,182,212,0.15)',
                      background: 'rgba(6,182,212,0.03)', color: '#22d3ee', fontSize: '11px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '5px', transition: 'all 0.15s',
                      fontFamily: 'monospace'
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#22d3ee'; (e.currentTarget as HTMLElement).style.background = 'rgba(6,182,212,0.1)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(6,182,212,0.15)'; (e.currentTarget as HTMLElement).style.background = 'rgba(6,182,212,0.03)'; }}
                  >
                    <span>{p.icon}</span> {p.label}
                  </button>
                ))}
              </div>

              {/* Textarea + Voice mic button + Send */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', background: '#070f1e', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '14px', padding: '12px 16px', transition: 'all 0.2s', boxShadow: '0 0 15px rgba(6,182,212,0.03)' }}
                onFocusCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = '#22d3ee'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(6,182,212,0.1)'; }}
                onBlurCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(6,182,212,0.2)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                <button
                  type="button"
                  onClick={toggleListening}
                  style={{
                    width: '40px', height: '40px', borderRadius: '10px', border: 'none',
                    background: isListening ? 'rgba(239,68,68,0.2)' : 'rgba(6,182,212,0.08)',
                    borderStyle: 'solid',
                    borderWidth: '1px',
                    borderColor: isListening ? '#ef4444' : 'rgba(6,182,212,0.2)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s',
                    boxShadow: isListening ? '0 0 10px rgba(239,68,68,0.4)' : 'none'
                  }}
                  title={isListening ? 'Stop Listening' : 'Initiate Voice Command'}
                >
                  {isListening ? (
                    <MicOff size={16} className="text-red-400 animate-pulse" />
                  ) : (
                    <Mic size={16} className="text-cyan-400" />
                  )}
                </button>

                <textarea
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={isListening ? "Listening to voice command..." : "Initiate Jarvis command prompt..."}
                  rows={2}
                  style={{
                    flex: 1, background: 'none', border: 'none', outline: 'none',
                    color: '#f1f5f9', fontSize: '14px', resize: 'none', lineHeight: 1.6,
                    fontFamily: 'monospace',
                  }}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim() || isStreaming}
                  style={{
                    width: '40px', height: '40px', borderRadius: '10px', border: 'none',
                    background: inputValue.trim() ? 'linear-gradient(135deg, #0891b2, #06b6d4)' : 'rgba(255,255,255,0.05)',
                    cursor: inputValue.trim() ? 'pointer' : 'default',
                    display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', flexShrink: 0,
                    transition: 'all 0.2s',
                    boxShadow: inputValue.trim() ? '0 0 10px rgba(6,182,212,0.4)' : 'none'
                  }}
                >
                  <Send size={16} color={inputValue.trim() ? '#fff' : '#475569'} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Context Panel */}
        <div style={{ width: '300px', borderLeft: '1px solid rgba(6,182,212,0.15)', background: '#070f1e', overflowY: 'auto', padding: '24px 20px', flexShrink: 0 }}>

          {/* Module Connections */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#06b6d4', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px', fontFamily: 'monospace' }}>
              Core Mainframes
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {MODULES.map(mod => (
                <div key={mod.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: 'rgba(6,182,212,0.03)', borderRadius: '8px', border: '1px solid rgba(6,182,212,0.1)' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '7px', background: `${mod.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <mod.icon size={14} color={mod.color} />
                  </div>
                  <span style={{ fontSize: '12px', color: '#94a3b8', flex: 1, fontFamily: 'monospace' }}>{mod.name}</span>
                  <Circle size={7} fill="#10b981" color="#10b981" />
                </div>
              ))}
            </div>
          </div>

          {/* Diagnostics Panel */}
          <div style={{ padding: '16px', background: 'rgba(6,182,212,0.03)', border: '1px solid rgba(6,182,212,0.15)', borderRadius: '12px', fontFamily: 'monospace' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Activity size={14} className="text-cyan-400" />
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#06b6d4' }}>Diag Console</span>
            </div>
            {[
              { label: 'Cortex Load', value: '42%' },
              { label: 'DB Connections', value: 'Synced' },
              { label: 'Wake Word Sensor', value: 'Nominal' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                <span style={{ fontSize: '11px', color: '#64748b' }}>{s.label}</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#22d3ee' }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
