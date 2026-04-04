"use client";
import { useState, useRef, useEffect } from 'react';
import { askKnowledgeAI } from '../app/actions';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user'|'ai', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const response = await askKnowledgeAI(userText);
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "Mission Intel Link unstable. Neural net recon failed. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-16 h-16 kinetic-gradient rounded-2xl shadow-[0_0_30px_rgba(255,84,78,0.4)] flex items-center justify-center text-on-primary-container group active:scale-95 duration-200 z-[60]"
      >
        <span className={`material-symbols-outlined text-3xl transition-transform ${isOpen ? 'rotate-180' : 'group-hover:rotate-12'}`} data-icon={isOpen ? "close" : "smart_toy"}>
          {isOpen ? "close" : "smart_toy"}
        </span>
        {!isOpen && (
          <div className="absolute -top-12 right-0 bg-surface-container-highest px-4 py-2 rounded-xl text-xs font-bold text-on-surface opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-outline-variant/10">
            AI Assistant Online
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-6 md:right-10 w-80 sm:w-96 h-[500px] max-h-[70vh] bg-surface-container-low border border-outline-variant/10 rounded-2xl shadow-2xl flex flex-col z-[50] overflow-hidden">
          {/* Header */}
          <div className="bg-surface-container-high p-4 border-b border-outline-variant/10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-tertiary/20 flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined text-sm">psychology</span>
            </div>
            <div>
              <h3 className="font-headline font-bold text-sm tracking-widest uppercase text-on-surface">Hero Core AI</h3>
              <p className="text-[10px] text-tertiary tracking-widest uppercase">Online & Ready</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-on-surface-variant text-xs mt-10 uppercase tracking-widest font-bold opacity-40">
                ASK ANY QUESTION
              </div>
            )}
            
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed shadow-md ${
                  m.role === 'user' 
                    ? 'bg-primary-container text-on-primary-container rounded-br-sm' 
                    : 'bg-surface-container-high text-on-surface border border-outline-variant/10 rounded-bl-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] p-3 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant/10 rounded-bl-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-surface-container border-t border-outline-variant/10">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ASK ANY QUESTION"
                className="flex-1 bg-surface-container-highest border border-outline-variant/10 rounded-lg px-4 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary/50"
              />
              <button 
                type="submit" 
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center hover:bg-primary/30 transition-colors disabled:opacity-50 disabled:hover:bg-primary/20"
              >
                <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
