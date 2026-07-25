import React, { useState, useRef, useEffect } from 'react';
import { Wine, Sparkles, Send, X, Bot, User, RefreshCw } from 'lucide-react';

interface AiSommelierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'sommelier';
  text: string;
  timestamp: string;
}

export const AiSommelierModal: React.FC<AiSommelierModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'sommelier',
      text: "Bonsoir! I am Master Sommelier & Culinary Director Jean-Luc Dupuis at ÉTOILE. How may I assist your palatal journey this evening? You may inquire about rare vintage wine allocations, dish flavor profiles, or personalized dietary pairings.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionChips = [
    "Best wine pairing for A5 Wagyu?",
    "Tell me about the 9-course Tasting Menu",
    "Rare Grand Cru Champagne recommendation",
    "Vegetarian & Gluten-Free options"
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt;
    if (!prompt.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/sommelier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      const data = await res.json();
      const sommelierMsg: ChatMessage = {
        id: `somm-${Date.now()}`,
        sender: 'sommelier',
        text: data.reply || 'Our Grand Cru Cellar is at your disposal.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, sommelierMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'sommelier',
          text: "Allow me to present our curated Heritage Grand Cru Pairing list upon your arrival at ÉTOILE.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md animate-fadeIn p-2 sm:p-4">
      <div className="w-full max-w-lg h-[92vh] bg-[#111111] border border-[#C5A059]/30 rounded-2xl flex flex-col justify-between shadow-2xl overflow-hidden relative font-sans">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-black/40 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059]">
              <Wine className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-serif text-lg text-white font-normal">ÉTOILE AI Sommelier</h3>
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              </div>
              <p className="text-[9px] text-white/50 uppercase tracking-[0.2em]">
                Jean-Luc Dupuis • Master Sommelier
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/50 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggestion Chips */}
        <div className="px-4 py-2.5 bg-black/60 border-b border-white/5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {suggestionChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip)}
              className="px-3 py-1 bg-[#111111] border border-white/10 hover:border-[#C5A059]/40 text-white/70 hover:text-white text-[10px] rounded-full whitespace-nowrap transition-colors tracking-wide"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#C5A059] text-black font-medium rounded-br-none shadow-md'
                    : 'bg-black/40 border border-white/10 text-white/80 rounded-bl-none shadow-md'
                }`}
              >
                {msg.sender === 'sommelier' && (
                  <p className="text-[9px] uppercase font-medium tracking-[0.25em] text-[#C5A059] mb-1">
                    [Master Sommelier]
                  </p>
                )}
                <p className="whitespace-pre-line font-light">{msg.text}</p>
              </div>
              <span className="text-[9px] text-white/40 mt-1 px-1">{msg.timestamp}</span>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-[#C5A059] p-3 bg-black/40 border border-white/10 rounded-2xl w-fit">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Consulting Grand Cru Cellar...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-black/40 border-t border-white/5">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask Master Sommelier Jean-Luc..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-4 py-3 bg-[#0A0A0A] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white placeholder-white/40 focus:outline-none"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading || !inputPrompt.trim()}
              className="p-3 bg-[#C5A059] text-black rounded-xl hover:bg-white disabled:opacity-50 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

