import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Send, Bot, User, MessageCircle, ArrowUpRight } from 'lucide-react';
import { ChatMessage } from '../types';

interface AiChatbotProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
}

export default function AiChatbot({ lang, theme }: AiChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a warm greeting from the Concierge
  useEffect(() => {
    const welcomeText = lang === 'EN'
      ? "Greetings! I am the Anthola Group Premium AI Concierge. I am delighted to guide you through our 12 business verticals, corporate history, and service bookings. How may I coordinate for you today?"
      : "नमस्ते! म एन्थोला ग्रुपको प्रिमियम एआई सहायता कक्ष हुँ। म हाम्रा १२ व्यवसायहरू, कर्पोरेट इतिहास र बुकिङहरूको बारेमा जानकारी दिन उपलब्ध छु। आज म तपाईंलाई कसरी सहयोग गर्न सक्छु?";
    
    setMessages([
      { role: 'model', text: welcomeText }
    ]);
  }, [lang]);

  // Keep chat scrolled to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Append user message
    const userMsg: ChatMessage = { role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(1), // omit initial greeting
        }),
      });

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        role: 'model',
        text: data.text || "I apologize, my neural networks are experiencing high volume. Please write again soon."
      };
      
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: "Thank you for writing. I am having a connection glitch, but you can coordinate directly with our directors at info@antholagroup.com." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = lang === 'EN' ? [
    'Tell me about Tours & Travel',
    'How do I book Wedding Dress fitting?',
    'What properties do you offer in Real Estate?',
    'Show Auspicious Panchang Muhurats',
    'What are Patanjali and Unilever distribution services?'
  ] : [
    'टूर तथा ट्राभल सेवा के के छन्?',
    'विवाह पहिरन भाडा र बुकिङ कसरी गर्ने?',
    'घरजग्गा कारोबार सम्बन्धी जानकारी',
    'यस वर्षका मुख्य शुभ मुहूर्त र साइतहरू',
    'युनिलिभर र पतञ्जली वितरण साझेदारी'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      
      {/* 1. Closed State: Floating Glowing Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 via-blue-500 to-cyan-400 text-white flex items-center justify-center shadow-2xl shadow-blue-500/40 hover:scale-110 active:scale-95 transition-transform duration-300 animate-bounce relative group"
          id="floating_chatbot_btn"
        >
          <Sparkles className="w-6 h-6 animate-pulse" />
          
          {/* Glowing Ring Border effect */}
          <span className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-25" />

          {/* Hover Help Tooltip */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-slate-950 text-white text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-lg">
            {lang === 'EN' ? 'Ask Anthola AI' : 'एन्थोला एआई सहयोगी'}
          </span>
        </button>
      )}

      {/* 2. Expanded State: Liquid Glass Chat Drawer */}
      {isOpen && (
        <div 
          className={`w-[350px] sm:w-[420px] h-[550px] rounded-3xl border flex flex-col justify-between shadow-2xl relative overflow-hidden animate-in slide-in-from-bottom-6 duration-300 ${
            theme === 'dark'
              ? 'bg-slate-950 border-slate-800'
              : 'bg-white border-slate-350 text-slate-950'
          }`}
          id="chatbot_window"
        >
          {/* Top header panel */}
          <div className="px-6 py-4 border-b border-slate-800/20 bg-gradient-to-r from-blue-600/10 via-cyan-500/5 to-transparent flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-display font-black tracking-wide text-slate-100 dark:text-slate-200">
                  ANTHOLA AI
                </h4>
                <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-400 block -mt-1 flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1 shrink-0 animate-ping" />
                  <span>{lang === 'EN' ? 'Executive Concierge' : 'अनलाइन सहयोगी'}</span>
                </span>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className={`p-1.5 rounded-full border transition-transform hover:scale-105 ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              id="chatbot_close_btn"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Message List Feed area */}
          <div className={`flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar ${
            theme === 'dark' ? 'bg-dots' : 'bg-dots-light'
          }`}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start space-x-3 max-w-[85%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : ''
                }`}
              >
                {/* Icon wrapper */}
                <div className={`p-2 rounded-lg shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-cyan-400 border border-white/5'
                }`}>
                  {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                {/* Message Bubble content */}
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : theme === 'dark'
                      ? 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none'
                      : 'bg-slate-100 text-slate-800 rounded-tl-none'
                }`}>
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Typing Loader Indicator */}
            {loading && (
              <div className="flex items-start space-x-3 max-w-[85%] animate-pulse">
                <div className="p-2 rounded-lg shrink-0 bg-slate-800 text-cyan-400 border border-white/5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className={`p-3.5 rounded-2xl text-xs ${
                  theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-450' : 'bg-slate-100 text-slate-500'
                }`}>
                  <span>Processing...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Suggestion badges & Input Form */}
          <div className="p-4 border-t border-slate-850/20 bg-slate-950/40">
            {/* Quick Suggestion Chips */}
            <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-3.5 mb-2.5">
              {suggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(sug)}
                  className="px-3 py-1.5 rounded-full border border-slate-800/60 bg-slate-950/80 hover:bg-slate-900 hover:border-slate-700 text-[10px] text-slate-300 font-semibold whitespace-nowrap transition-colors flex items-center space-x-1"
                >
                  <span>{sug}</span>
                  <ArrowUpRight className="w-3 h-3 text-cyan-400" />
                </button>
              ))}
            </div>

            {/* Input form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === 'EN' ? 'Ask about travel, wedding, real estate...' : 'ट्राभल, फेसन, घरजग्गा बारे सोध्नुहोस्...'}
                className={`flex-1 px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  theme === 'dark'
                    ? 'bg-slate-900 border-slate-800 text-slate-250 placeholder-slate-500'
                    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                }`}
                id="chatbot_text_input"
              />
              <button
                type="submit"
                disabled={loading}
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 text-white hover:scale-105 active:scale-95 transition-transform"
                id="chatbot_send_btn"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
}
