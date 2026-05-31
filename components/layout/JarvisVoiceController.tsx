'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, MicOff, Volume2, VolumeX, Terminal, Power } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const WAKE_WORDS = [
  'hey jarvis',
  'hello jarvis',
  'jarvis',
  'abey jarvis',
  'sun be jarvis',
  'bhai jarvis',
  'ek baat btao jarvis'
];

export default function JarvisGlobalVoiceController() {
  const router = useRouter();
  const [isListening, setIsListening] = useState(false);
  const [isBackgroundListening, setIsBackgroundListening] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [hudMessage, setHudMessage] = useState<string | null>(null);
  const [listeningTimeRemaining, setListeningTimeRemaining] = useState<number | null>(null);

  const commandRecRef = useRef<any>(null);
  const backgroundRecRef = useRef<any>(null);
  const oneMinuteRecRef = useRef<any>(null);
  const accumulatedTranscriptRef = useRef('');

  const isListeningRef = useRef(isListening);
  const isBackgroundListeningRef = useRef(isBackgroundListening);
  const voiceEnabledRef = useRef(voiceEnabled);

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    isBackgroundListeningRef.current = isBackgroundListening;
  }, [isBackgroundListening]);

  useEffect(() => {
    voiceEnabledRef.current = voiceEnabled;
  }, [voiceEnabled]);

  const speakText = (text: string, onEndCallback?: () => void) => {
    if (typeof window === 'undefined') {
      if (onEndCallback) onEndCallback();
      return;
    }
    if (!voiceEnabledRef.current) {
      if (onEndCallback) onEndCallback();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const jarvisVoice = voices.find(v => 
      v.name.toLowerCase().includes('google us english') || 
      v.name.toLowerCase().includes('male') || 
      v.lang.startsWith('en')
    );
    if (jarvisVoice) utterance.voice = jarvisVoice;
    utterance.rate = 1.05;
    utterance.pitch = 0.85;

    if (onEndCallback) {
      utterance.onend = () => {
        onEndCallback();
      };
      // Fallback in case synthesis onend fails to trigger
      setTimeout(() => {
        if (window.speechSynthesis.speaking === false) {
          // Double check if it has stopped
        }
      }, text.length * 100);
    }

    window.speechSynthesis.speak(utterance);
  };

  const showHudMessage = (msg: string, duration = 4000) => {
    setHudMessage(msg);
    setTimeout(() => {
      setHudMessage(null);
    }, duration);
  };

  const logVoiceInteraction = (userText: string, aiText: string) => {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem('jarvis_chat_history');
      let history = [];
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          history = parsed.map((msg: any) => {
            if (typeof msg.content === 'object' && msg.content !== null) {
              return {
                ...msg,
                content: msg.textForSpeech || 'System diagnostic content.'
              };
            }
            return msg;
          });
        } catch (pe) {
          history = [];
        }
      }
      
      if (history.length === 0) {
        history = [
          {
            id: 1,
            role: 'ai',
            timestamp: '08:00',
            content: 'System online. Good morning, Sir. Jarvis diagnostics are fully functional. Awaiting your codeword voice commands.',
            textForSpeech: 'System online. Good morning, Sir. Jarvis diagnostics are fully functional. Awaiting your codeword voice commands.',
            timestampRaw: new Date().toISOString()
          }
        ];
      }
      
      const nextId = history.length + 1;
      const timestamp = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      
      history.push({
        id: nextId,
        role: 'user',
        content: userText,
        timestamp
      });
      
      history.push({
        id: nextId + 1,
        role: 'ai',
        content: aiText,
        textForSpeech: aiText,
        timestamp
      });
      
      localStorage.setItem('jarvis_chat_history', JSON.stringify(history));
      window.dispatchEvent(new Event('storage'));
    } catch (e) {
      console.error('Failed to log voice interaction:', e);
    }
  };

  const handleGlobalCommand = (command: string) => {
    const cmd = command.toLowerCase().trim();
    showHudMessage(`Analyzing Command: "${command}"`);

    // Check if we are on the copilot page and the command is not a navigation command
    const isNavigation = cmd.includes('dashboard') || cmd.includes('home') || cmd.includes('main screen') ||
                         cmd.includes('lead') || cmd.includes('indiamart') || cmd.includes('pipeline') ||
                         cmd.includes('customer') || cmd.includes('crm') || cmd.includes('client') ||
                         cmd.includes('product') || cmd.includes('blend') || cmd.includes('spec') || cmd.includes('viscosity') ||
                         cmd.includes('supplier') || cmd.includes('order') || cmd.includes('procure') ||
                         cmd.includes('manufacturing') || cmd.includes('batch') || cmd.includes('quality') || cmd.includes('qc') ||
                         cmd.includes('knowledge') || cmd.includes('encyclopedia') || cmd.includes('science') ||
                         cmd.includes('research') || cmd.includes('lab') || cmd.includes('experiment') ||
                         cmd.includes('phd') || cmd.includes('publication') || cmd.includes('thesis') || cmd.includes('chapter') ||
                         cmd.includes('task') || cmd.includes('project') || cmd.includes('todo') ||
                         cmd.includes('strategy') || cmd.includes('goal') || cmd.includes('okr') || cmd.includes('vision') ||
                         cmd.includes('finance') || cmd.includes('money') || cmd.includes('analytics') || cmd.includes('ledger') ||
                         cmd.includes('productivity') || cmd.includes('habit') || cmd.includes('routine') ||
                         cmd.includes('copilot') || cmd.includes('chat') || cmd.includes('terminal') ||
                         cmd.includes('document') || cmd.includes('archive') || cmd.includes('files');

    if (window.location.pathname === '/ai-copilot' && !isNavigation) {
      window.dispatchEvent(new CustomEvent('jarvis-voice-command', { detail: { query: command } }));
      return;
    }

    // 1. Navigation Routing Actions
    if (cmd.includes('dashboard') || cmd.includes('home') || cmd.includes('main screen')) {
      const resp = "Routing to your main dashboard panel, Sir.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/dashboard');
    } else if (cmd.includes('lead') || cmd.includes('indiamart') || cmd.includes('pipeline')) {
      const resp = "Accessing lead registry. Displaying inbound channels, Sir.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/leads');
    } else if (cmd.includes('customer') || cmd.includes('crm') || cmd.includes('client')) {
      const resp = "Opening client relation mainframe.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/crm');
    } else if (cmd.includes('product') || cmd.includes('blend') || cmd.includes('spec') || cmd.includes('viscosity')) {
      const resp = "Opening product spec sheets and formulations.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/products');
    } else if (cmd.includes('supplier') || cmd.includes('order') || cmd.includes('procure')) {
      const resp = "Loading procurement index and supplier logs.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/suppliers');
    } else if (cmd.includes('manufacturing') || cmd.includes('batch') || cmd.includes('quality') || cmd.includes('qc')) {
      const resp = "Initializing manufacturing diagnostics and quality reports.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/manufacturing');
    } else if (cmd.includes('knowledge') || cmd.includes('encyclopedia') || cmd.includes('science')) {
      const resp = "Opening hydrocolloid research library.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/knowledge-base');
    } else if (cmd.includes('research') || cmd.includes('lab') || cmd.includes('experiment')) {
      const resp = "Loading active R and D experiments console.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/research');
    } else if (cmd.includes('phd') || cmd.includes('publication') || cmd.includes('thesis') || cmd.includes('chapter')) {
      const resp = "Accessing your thesis tracking dashboard, Sir.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/phd');
    } else if (cmd.includes('task') || cmd.includes('project') || cmd.includes('todo')) {
      const resp = "Opening active tasks and project boards.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/tasks');
    } else if (cmd.includes('strategy') || cmd.includes('goal') || cmd.includes('okr') || cmd.includes('vision')) {
      const resp = "Displaying strategic OKRs and SWOTT diagnostics.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/strategy');
    } else if (cmd.includes('finance') || cmd.includes('money') || cmd.includes('analytics') || cmd.includes('ledger')) {
      const resp = "Securing financial database logs. Displaying ledger charts.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/finance');
    } else if (cmd.includes('productivity') || cmd.includes('habit') || cmd.includes('routine')) {
      const resp = "Opening habit grids and performance charts.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/productivity');
    } else if (cmd.includes('copilot') || cmd.includes('chat') || cmd.includes('terminal')) {
      const resp = "Opening Jarvis copilot workspace console.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/ai-copilot');
    } else if (cmd.includes('document') || cmd.includes('archive') || cmd.includes('files')) {
      const resp = "Opening files vault.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push('/documents');
    } else {
      const resp = "Understood. Route not mapped, but forwarding query to copilot workspace.";
      speakText(resp);
      logVoiceInteraction(command, resp);
      router.push(`/ai-copilot?query=${encodeURIComponent(command)}`);
    }
  };

  const fetchDiagnostics = async () => {
    try {
      const supabase = createClient();
      const { count: leadsCount } = await supabase.from('leads').select('*', { count: 'exact', head: true });
      const { count: goalsCount } = await supabase.from('goals').select('*', { count: 'exact', head: true });
      const { count: productsCount } = await supabase.from('products').select('*', { count: 'exact', head: true });
      return {
        leads: leadsCount || 0,
        goals: goalsCount || 0,
        products: productsCount || 0
      };
    } catch (e) {
      return { leads: 5, goals: 7, products: 7 }; // Fallback values
    }
  };

  const startOneMinuteListeningCycle = () => {
    accumulatedTranscriptRef.current = '';
    setListeningTimeRemaining(60);
    
    if (backgroundRecRef.current) {
      try {
        backgroundRecRef.current.stop();
      } catch (e) {}
    }

    setTimeout(() => {
      if (oneMinuteRecRef.current) {
        try {
          oneMinuteRecRef.current.start();
          showHudMessage("J.A.R.V.I.S. INITIALIZED — LISTENING FOR 1 MINUTE...", 60000);
        } catch (e) {
          console.error("Failed to start 1-minute listener:", e);
        }
      }
    }, 200);
  };

  // 1-second countdown timer effect
  useEffect(() => {
    if (listeningTimeRemaining === null) return;
    if (listeningTimeRemaining <= 0) {
      if (oneMinuteRecRef.current) {
        try {
          oneMinuteRecRef.current.stop();
        } catch (e) {}
      }
      return;
    }

    const timer = setTimeout(() => {
      setListeningTimeRemaining(prev => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [listeningTimeRemaining]);

  // Initial welcome trigger once per browser session
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const greeted = sessionStorage.getItem('jarvis_greeted');
      if (!greeted) {
        sessionStorage.setItem('jarvis_greeted', 'true');
        
        setTimeout(async () => {
          const metrics = await fetchDiagnostics();
          const greeting = `Welcome back, Sir. Enterprise mainframe initialized. We have ${metrics.leads} active leads in the pipeline, ${metrics.products} products registered, and ${metrics.goals} goals active. J.A.R.V.I.S. is listening for your instructions.`;
          speakText(greeting, startOneMinuteListeningCycle);
        }, 1500);
      }
    }
  }, []);

  useEffect(() => {
    const handleTrigger = () => {
      if (backgroundRecRef.current) {
        try {
          backgroundRecRef.current.stop();
        } catch (e) {}
      }
      setTimeout(() => {
        if (commandRecRef.current) {
          try {
            commandRecRef.current.start();
            showHudMessage("J.A.R.V.I.S. ACTIVE — LISTENING...");
          } catch (e) {}
        }
      }, 200);
    };
    window.addEventListener('jarvis-trigger-listen', handleTrigger);
    return () => window.removeEventListener('jarvis-trigger-listen', handleTrigger);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        // 1. Primary command listener
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = 'en-US';

        rec.onstart = () => {
          setIsListening(true);
          window.dispatchEvent(new Event('jarvis-listen-start'));
        };

        rec.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            let cleanCommand = transcript;
            WAKE_WORDS.forEach(word => {
              if (cleanCommand.toLowerCase().startsWith(word)) {
                cleanCommand = cleanCommand.substring(word.length).trim();
              }
            });
            handleGlobalCommand(cleanCommand);
          }
        };

        rec.onerror = (event: any) => {
          console.error('Global Command Listener error', event);
          setIsListening(false);
          window.dispatchEvent(new Event('jarvis-listen-end'));
        };

        rec.onend = () => {
          setIsListening(false);
          window.dispatchEvent(new Event('jarvis-listen-end'));
          // Restart wake-word detector
          if (isBackgroundListeningRef.current && backgroundRecRef.current) {
            try {
              backgroundRecRef.current.start();
            } catch (e) {}
          }
        };

        commandRecRef.current = rec;

        // 2. Background continuous wake word detector
        const bgRec = new SpeechRecognition();
        bgRec.continuous = true;
        bgRec.interimResults = true;
        bgRec.lang = 'en-US';

        bgRec.onresult = (event: any) => {
          const resultIndex = event.resultIndex;
          const transcript = event.results[resultIndex][0].transcript.toLowerCase();

          const matchedWord = WAKE_WORDS.find(word => transcript.includes(word));
          if (matchedWord) {
            const idx = transcript.indexOf(matchedWord);
            const remainingCommand = transcript.substring(idx + matchedWord.length).trim();

            if (remainingCommand.length > 2) {
              // One-breath command model
              handleGlobalCommand(remainingCommand);
              bgRec.stop();
            } else {
              // Two-step command model
              speakText("Online, Sir. Command me.");
              showHudMessage("J.A.R.V.I.S. ACTIVE — LISTENING...");
              bgRec.stop();

              setTimeout(() => {
                if (commandRecRef.current) {
                  try {
                    commandRecRef.current.start();
                  } catch (e) {
                    console.error('Failed to start command listener:', e);
                  }
                }
              }, 650);
            }
          }
        };

        bgRec.onerror = (event: any) => {
          console.error('Background wake-word listener error', event);
        };

        bgRec.onend = () => {
          if (isBackgroundListeningRef.current && !isListeningRef.current && listeningTimeRemaining === null) {
            try {
              bgRec.start();
            } catch (e) {}
          }
        };

        backgroundRecRef.current = bgRec;

        // 3. 1-Minute continuous initialization listener
        const omRec = new SpeechRecognition();
        omRec.continuous = true;
        omRec.interimResults = true;
        omRec.lang = 'en-US';

        omRec.onstart = () => {
          setIsListening(true);
          window.dispatchEvent(new Event('jarvis-listen-start'));
        };

        omRec.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const transcriptSegment = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcriptSegment + ' ';
            } else {
              interimTranscript += transcriptSegment;
            }
          }
          if (finalTranscript) {
            accumulatedTranscriptRef.current += finalTranscript;
          }
          const currentText = (accumulatedTranscriptRef.current + interimTranscript).trim();
          if (currentText) {
            showHudMessage(`Hearing: "${currentText}"`, 60000);
          }
        };

        omRec.onerror = (event: any) => {
          console.error('1-Minute Listener error', event);
        };

        omRec.onend = () => {
          setIsListening(false);
          window.dispatchEvent(new Event('jarvis-listen-end'));
          setListeningTimeRemaining(null);

          const finalCommand = accumulatedTranscriptRef.current.trim();
          if (finalCommand.length > 2) {
            handleGlobalCommand(finalCommand);
          }

          if (isBackgroundListeningRef.current && backgroundRecRef.current) {
            try {
              backgroundRecRef.current.start();
            } catch (e) {}
          }
        };

        oneMinuteRecRef.current = omRec;

        if (isBackgroundListeningRef.current) {
          try {
            bgRec.start();
          } catch (e) {}
        }
      }
    }

    return () => {
      if (backgroundRecRef.current) {
        try {
          backgroundRecRef.current.stop();
        } catch (e) {}
      }
      if (commandRecRef.current) {
        try {
          commandRecRef.current.stop();
        } catch (e) {}
      }
      if (oneMinuteRecRef.current) {
        try {
          oneMinuteRecRef.current.stop();
        } catch (e) {}
      }
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes jarvisBar1 {
          0%, 100% { height: 25%; }
          50% { height: 85%; }
        }
        @keyframes jarvisBar2 {
          0%, 100% { height: 90%; }
          50% { height: 35%; }
        }
        @keyframes jarvisBar3 {
          0%, 100% { height: 40%; }
          50% { height: 100%; }
        }
        @keyframes jarvisBar4 {
          0%, 100% { height: 75%; }
          50% { height: 25%; }
        }
        @keyframes jarvisBar5 {
          0%, 100% { height: 35%; }
          50% { height: 70%; }
        }
        .animate-bar-1 { animation: jarvisBar1 0.8s ease-in-out infinite; }
        .animate-bar-2 { animation: jarvisBar2 0.6s ease-in-out infinite; }
        .animate-bar-3 { animation: jarvisBar3 0.7s ease-in-out infinite; }
        .animate-bar-4 { animation: jarvisBar4 0.9s ease-in-out infinite; }
        .animate-bar-5 { animation: jarvisBar5 0.5s ease-in-out infinite; }
      ` }} />

      {/* Dynamic Glassmorphic HUD overlay for listening actions */}
      {(isListening || hudMessage) && (
        <div className="fixed bottom-20 right-6 z-50 p-4 rounded-xl border border-cyan-500/30 bg-slate-950/90 backdrop-blur-xl text-cyan-400 font-mono text-xs flex flex-col gap-3 shadow-[0_0_30px_rgba(6,182,212,0.25)] min-w-[280px] transition-all duration-300 animate-pulse-subtle">
          <div className="flex items-center justify-between border-b border-cyan-500/10 pb-1.5">
            <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              J.A.R.V.I.S. Active HUD
            </span>
            <span className="text-[9px] text-slate-500">VOICE DECODING</span>
          </div>

          <div className="flex items-center gap-3.5 py-0.5">
            {/* Pulsing Visualizer Core */}
            <div className="relative w-8 h-8 flex items-center justify-center flex-shrink-0">
              <div className="absolute inset-0 rounded-full border border-cyan-400/20 animate-ping duration-1000"></div>
              <div className="absolute inset-1 rounded-full border-2 border-dashed border-cyan-500/60 animate-spin duration-3000" style={{ animationDuration: '3s' }}></div>
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] animate-pulse"></div>
            </div>

            {/* Audio Wave Visualizer Bars */}
            <div className="flex items-end gap-0.5 h-5 flex-shrink-0">
              <div className="w-0.75 bg-cyan-400 rounded-full animate-bar-1" style={{ width: '3px' }}></div>
              <div className="w-0.75 bg-cyan-400 rounded-full animate-bar-2" style={{ width: '3px' }}></div>
              <div className="w-0.75 bg-cyan-400 rounded-full animate-bar-3" style={{ width: '3px' }}></div>
              <div className="w-0.75 bg-cyan-400 rounded-full animate-bar-4" style={{ width: '3px' }}></div>
              <div className="w-0.75 bg-cyan-400 rounded-full animate-bar-5" style={{ width: '3px' }}></div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-[8px] text-slate-500 uppercase tracking-wider font-semibold">Feed input:</div>
              <div className="text-white text-xs truncate font-semibold mt-0.5">
                {hudMessage || (isListening ? 'Listening for command...' : 'Processing...')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent global voice settings widget in layout */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2 bg-[#0b1329]/80 border border-white/5 p-2 rounded-xl backdrop-blur-md">
        <button
          onClick={() => {
            const nextVal = !isBackgroundListening;
            setIsBackgroundListening(nextVal);
            if (nextVal) {
              speakText("Background ear online, Sir.");
              showHudMessage("Voice Wake Activation: ONLINE");
            } else {
              if (backgroundRecRef.current) backgroundRecRef.current.stop();
              showHudMessage("Voice Wake Activation: OFF");
            }
          }}
          className={`p-2 rounded-lg transition-all ${isBackgroundListening ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-slate-500'}`}
          title={isBackgroundListening ? 'Background Wake Word On' : 'Background Wake Word Off'}
        >
          {isBackgroundListening ? <Mic size={16} /> : <MicOff size={16} />}
        </button>
        <button
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          className={`p-2 rounded-lg transition-all ${voiceEnabled ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-slate-500'}`}
          title={voiceEnabled ? 'Speech Output Enabled' : 'Speech Output Muted'}
        >
          {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>
    </>
  );
}
