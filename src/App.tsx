import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  User, 
  Bot, 
  Check, 
  ChevronRight, 
  RefreshCcw, 
  ShieldCheck,
  Calendar,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  Loader2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { 
  collection, 
  serverTimestamp, 
  doc, 
  getDocFromServer, 
  writeBatch,
  increment,
  onSnapshot
} from 'firebase/firestore';
import { GoogleGenAI, Modality } from "@google/genai";
import { db } from './lib/firebase';
import { FormResponse, Question } from './types';
import { QUESTIONS } from './questions';

async function verifyFirebaseConnection() {
  try {
    await getDocFromServer(doc(db, 'system', 'connection_test'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('offline')) {
      console.warn("La aplicación parece estar fuera de línea. La sincronización podría fallar.");
    }
  }
}

const TypingIndicator = () => (
  <div className="flex gap-1 p-3 bg-gray-100 dark:bg-zinc-800 rounded-2xl rounded-tl-none w-fit">
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
      className="w-1.5 h-1.5 bg-gray-400 rounded-full"
    />
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
      className="w-1.5 h-1.5 bg-gray-400 rounded-full"
    />
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
      className="w-1.5 h-1.5 bg-gray-400 rounded-full"
    />
  </div>
);

export default function App() {
  const [messages, setMessages] = useState<{ sender: 'bot' | 'user'; text: string; id: string }[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(-1);
  const [formData, setFormData] = useState<FormResponse>({});
  const [totalParticipants, setTotalParticipants] = useState(1248);
  const [isMuted, setIsMuted] = useState(false);
  
  const aiRef = useRef<any>(null);

  useEffect(() => {
    if (!aiRef.current && process.env.GEMINI_API_KEY) {
      aiRef.current = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
  }, []);

  const speak = async (text: string) => {
    if (isMuted || !aiRef.current) return;
    try {
      const response = await aiRef.current.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: `Lee esto en un tono amable, juvenil y profesional para un joven del Caribe o Pacífico: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audio = new Audio(`data:audio/mp3;base64,${base64Audio}`);
        audio.play();
      }
    } catch (error) {
      console.error("TTS Error:", error);
    }
  };

  const indexRef = useRef(-1);
  const formDataRef = useRef<FormResponse>({});

  useEffect(() => { indexRef.current = currentQuestionIndex; }, [currentQuestionIndex]);
  useEffect(() => { formDataRef.current = formData; }, [formData]);

  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentQuestion = currentQuestionIndex >= 0 ? QUESTIONS[currentQuestionIndex] : null;

  useEffect(() => {
    verifyFirebaseConnection();

    // Live sync with global participants counter via metadata document
    const statsDoc = doc(db, 'metadata', 'stats');
    const unsubscribe = onSnapshot(statsDoc, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setTotalParticipants(1248 + (data.totalResponses || 0));
      }
    }, (err) => {
      console.error("Error listening to stats (Normal if not yet initialized):", err);
    });

    // Initial intro
    const timer = setTimeout(() => {
      handleNextQuestion();
    }, 500);
    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const replacePlaceholders = (text: string) => {
    return text.replace(/\{(\w+)\}/g, (match, key) => {
      return (formData as any)[key] || match;
    });
  };

  const handleNextQuestion = (currentData = formDataRef.current) => {
    let nextIndex = indexRef.current + 1;
    
    // Skip questions based on conditions
    while (nextIndex < QUESTIONS.length) {
      const q = QUESTIONS[nextIndex];
      if (!q.condition || q.condition(currentData)) {
        break;
      }
      nextIndex++;
    }

    if (nextIndex >= QUESTIONS.length) {
      setIsFinished(true);
      return;
    }

    setCurrentQuestionIndex(nextIndex);
    const nextQ = QUESTIONS[nextIndex];

    if (nextQ.type === 'message') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const resolvedText = replacePlaceholders(nextQ.text as string);
        setMessages(prev => [...prev, { sender: 'bot', text: resolvedText, id: Math.random().toString() }]);
        speak(resolvedText);
        // If it's just a message, move to next automatically
        setTimeout(() => handleNextQuestion(currentData), 1000);
      }, 1200);
    } else {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const resolvedText = replacePlaceholders(typeof nextQ.text === 'function' ? nextQ.text(currentData) : nextQ.text);
        setMessages(prev => [
          ...prev, 
          { sender: 'bot', text: resolvedText, id: Math.random().toString() }
        ]);
        speak(resolvedText);
      }, 1000);
    }
  };

  const saveToFirestore = async (finalData: FormResponse) => {
    setIsSaving(true);
    setSaveError(null);
    try {
      const batch = writeBatch(db);
      
      // 1. Transactional Write: Save response
      const responseRef = doc(collection(db, 'responses'));
      batch.set(responseRef, {
        ...finalData,
        submittedAt: serverTimestamp(),
      });

      // 2. Atomic Increment: Update public global counter
      const statsRef = doc(db, 'metadata', 'stats');
      batch.set(statsRef, { 
        totalResponses: increment(1) 
      }, { merge: true });

      await batch.commit();
      setIsFinished(true);
    } catch (error) {
      console.error("Error saving to Firestore:", error);
      setSaveError("Hubo un problema al guardar tus datos. Por favor, intenta de nuevo.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleResponse = async (value: any) => {
    if (!currentQuestion) return;

    // Save local state
    const updatedData = { ...formDataRef.current, [currentQuestion.id]: value };
    setFormData(updatedData);

    // Add user message
    let userText = '';
    if (Array.isArray(value)) {
      userText = value.join(', ');
    } else if (typeof value === 'boolean') {
      userText = value ? 'Sí' : 'No';
    } else {
      userText = String(value);
    }

    setMessages(prev => [...prev, { sender: 'user', text: userText, id: Math.random().toString() }]);
    setInputValue('');
    setSelectedOptions([]);

    // Logic for ending and saving
    if (currentQuestion.id === 'outro') {
      if (value === true) {
        await saveToFirestore(updatedData);
      } else {
        setIsFinished(true);
      }
      return;
    }

    // Check for feedback (Gamification)
    if (currentQuestion.feedback) {
      const isCorrect = value === currentQuestion.feedback.answer;
      const feedbackText = isCorrect ? currentQuestion.feedback.correct : currentQuestion.feedback.incorrect;
      
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { sender: 'bot', text: feedbackText, id: Math.random().toString() }]);
        speak(feedbackText);
        // Move to next after feedback
        setTimeout(() => handleNextQuestion(updatedData), 1500);
      }, 1000);
    } else {
      // Move to next immediately
      handleNextQuestion(updatedData);
    }
  };

  const toggleOption = (option: string) => {
    setSelectedOptions(prev => 
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  };

  const handleSubmitInput = (e?: FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() && currentQuestion?.type !== 'multi-select' && currentQuestion?.type !== 'boolean') return;
    
    if (currentQuestion?.type === 'multi-select') {
      if (selectedOptions.length === 0 && currentQuestion.required) return;
      handleResponse(selectedOptions);
    } else {
      handleResponse(inputValue);
    }
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-panel p-8 rounded-3xl shadow-2xl max-w-md w-full border border-glass-border backdrop-blur-xl"
        >
          <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-accent/30 box-shadow-[0_0_20px_rgba(0,209,255,0.3)]">
            <Check className="w-10 h-10 text-accent" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">¡Registro Completado!</h2>
          <p className="text-text-dim mb-8 leading-relaxed">
            Tu información ha sido sincronizada. Pronto nos pondremos en contacto contigo para las siguientes etapas del proyecto.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-accent hover:opacity-90 text-black font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group box-shadow-[0_4px_15px_rgba(0,209,255,0.3)]"
          >
            <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            Reiniciar Sesión
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-bg flex flex-row overflow-hidden text-text-main font-sans">
      {/* Sidebar - Immersive UI specific */}
      <aside className="hidden lg:flex w-80 bg-linear-to-b from-[#11141D] to-bg border-r border-glass-border p-10 flex-col gap-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent rounded-md shadow-[0_0_15px_rgba(0,209,255,0.3)]"></div>
          <span className="font-bold text-lg tracking-tight">Conectividad significativa</span>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-3xl font-bold leading-tight bg-linear-to-r from-white to-text-dim bg-clip-text text-transparent">
            enganchate
          </h1>
          <p className="text-sm text-text-dim leading-relaxed">
            Tu talento ya existe. Las oportunidades también. Cuéntanos dónde estás y te conectamos con las que son para ti.
          </p>

          <button 
            onClick={() => setIsMuted(!isMuted)}
            className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
              isMuted ? 'bg-red-500/10 border-red-500/30 text-red-500' : 'bg-accent/10 border-accent/30 text-accent'
            }`}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            <span className="text-xs font-bold uppercase tracking-wider">
              {isMuted ? 'Voz desactivada' : 'Voz activada'}
            </span>
          </button>
        </div>

        <div className="mt-auto p-5 bg-panel border border-glass-border rounded-xl space-y-3">
          <div className="flex justify-between text-xs">
            <span className="text-text-dim">Postulantes hoy</span>
            <span className="text-accent font-semibold">{totalParticipants.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-text-dim">Cupos DevOps</span>
            <span className="text-accent font-semibold">
              {Math.max(5, 42 - Math.floor(totalParticipants / 50))}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-text-dim">Tu Progreso</span>
            <span className="text-accent font-semibold">
              {Math.min(100, Math.round(((currentQuestionIndex + 1) / QUESTIONS.length) * 100))}%
            </span>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative bg-[radial-gradient(circle_at_70%_30%,#151921_0%,#08090B_100%)]">
        {/* Chat Header */}
        <header className="px-10 py-8 border-b border-glass-border flex justify-between items-center backdrop-blur-md z-10">
          <div className="flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-widest">
             <div className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_#00D1FF] animate-pulse" />
             Sesión de Orientación Activa
          </div>
          <div className="text-xs text-text-dim font-mono">ID: DX-4092</div>
        </header>

        {/* Chat Viewport */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-10 py-10 space-y-6 no-scrollbar"
        >
          <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[80%] px-5 py-4 rounded-2xl text-base leading-relaxed ${
                  msg.sender === 'bot' 
                    ? 'bg-panel border border-glass-border rounded-bl-none text-text-main' 
                    : 'bg-accent text-black font-medium rounded-br-none shadow-[0_4px_15px_rgba(0,209,255,0.3)]'
                }`}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-panel border border-glass-border px-5 py-3 rounded-2xl rounded-bl-none">
                <TypingIndicator />
              </div>
            </motion.div>
          )}
        </div>

        {/* Interaction/Input Area */}
        <footer className="p-10 border-t border-glass-border bg-black/50 backdrop-blur-xl">
          {!isTyping && currentQuestion && (
            <div className="max-w-4xl mx-auto space-y-4">
              {/* Options Group */}
              {(currentQuestion.type === 'select' || currentQuestion.type === 'multi-select' || currentQuestion.type === 'boolean' || currentQuestion.type === 'scale') && !isSaving && (
                <div className={`grid gap-3 mb-4 ${currentQuestion.type === 'scale' ? 'grid-cols-5' : 'grid-cols-1 sm:grid-cols-2'}`}>
                  {currentQuestion.type === 'boolean' ? (
                    <>
                      <button 
                        onClick={() => handleResponse(true)}
                        className="p-4 bg-white/5 border border-glass-border rounded-xl text-text-main font-medium hover:bg-white/10 hover:border-accent transition-all text-left"
                      >
                        Sí
                      </button>
                      <button 
                        onClick={() => handleResponse(false)}
                        className="p-4 bg-white/5 border border-glass-border rounded-xl text-text-main font-medium hover:bg-white/10 hover:border-accent transition-all text-left opacity-60"
                      >
                        No
                      </button>
                    </>
                  ) : currentQuestion.type === 'scale' ? (
                    [1, 2, 3, 4, 5].map(num => (
                      <button
                        key={num}
                        onClick={() => handleResponse(num)}
                        className="aspect-square flex items-center justify-center bg-white/5 border border-glass-border rounded-xl text-text-main font-bold hover:bg-white/10 hover:border-accent hover:text-accent transition-all text-xl"
                      >
                        {num}
                      </button>
                    ))
                  ) : (
                    currentQuestion.options?.map(opt => {
                      const isSelected = selectedOptions.includes(opt);
                      return (
                        <button
                          key={opt}
                          onClick={() => {
                            if (currentQuestion.type === 'select') {
                              handleResponse(opt);
                            } else {
                              toggleOption(opt);
                            }
                          }}
                          className={`p-4 rounded-xl text-sm transition-all border text-left ${
                            isSelected 
                              ? 'bg-accent/20 border-accent text-accent shadow-[0_0_15px_rgba(0,209,255,0.1)]' 
                              : 'bg-white/5 border-glass-border text-text-main hover:bg-white/10 hover:border-accent'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className={isSelected ? 'font-bold' : ''}>{opt}</span>
                            {isSelected && <Check size={16} />}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              )}

              {/* Confirmation for multi-select */}
              {currentQuestion.type === 'multi-select' && selectedOptions.length > 0 && !isSaving && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => handleResponse(selectedOptions)}
                  className="w-full bg-accent text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(0,209,255,0.3)]"
                >
                  Confirmar Selección <ArrowRight size={18} />
                </motion.button>
              )}

              {/* Progress and status display */}
              {isSaving && (
                <div className="flex flex-col items-center gap-4 py-8 text-accent animate-in fade-in">
                  <Loader2 className="w-10 h-10 animate-spin" />
                  <span className="text-xs font-bold uppercase tracking-[0.3em] font-mono">
                    Sincronizando con la red_digital...
                  </span>
                </div>
              )}

              {saveError && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center font-medium">
                  {saveError}
                </div>
              )}

              {/* Text Inputs */}
              {(currentQuestion.type === 'text' || currentQuestion.type === 'email' || currentQuestion.type === 'tel' || currentQuestion.type === 'date') && !isSaving && (
                <form onSubmit={handleSubmitInput} className="relative">
                  <input
                    autoFocus
                    type={currentQuestion.type}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Escribe tu respuesta aquí..."
                    className="w-full h-[60px] bg-white/5 border border-glass-border rounded-full px-8 pr-20 text-text-main focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-text-dim/50"
                  />
                  <button 
                    type="submit"
                    disabled={!inputValue.trim()}
                    className={`absolute right-2 top-2 bottom-2 w-12 flex items-center justify-center rounded-full transition-all ${
                      inputValue.trim() ? 'bg-accent text-black shadow-lg' : 'bg-white/10 text-text-dim'
                    }`}
                  >
                    <Send size={20} />
                  </button>
                </form>
              )}
            </div>
          )}
        </footer>
      </main>
    </div>
  );
}
