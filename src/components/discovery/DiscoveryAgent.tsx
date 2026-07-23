"use client";

import React, { useState, useRef, useEffect } from 'react';
import { DiscoveryAnswers } from './types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface DiscoveryAgentProps {
  answers: DiscoveryAnswers;
  onChange: (id: string, value: string) => void;
}

export function DiscoveryAgent({ answers, onChange }: DiscoveryAgentProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello. I am the wOS Lead Architect AI. To begin drafting your project's architecture, I need to understand your requirements. What is the core business objective of this project?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Mock API delay for AI thinking
    setTimeout(() => {
      // In a real scenario, this would call the Groq API and intelligently update `answers`.
      // For now, we simulate extraction.
      if (userMsg.content.toLowerCase().includes('fintech') || userMsg.content.toLowerCase().includes('finance')) {
        onChange('targetAudience', 'Financial Sector / Fintech Users');
        onChange('coreObjective', 'Secure financial transactions and user management');
      }
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Understood. I've noted that down and extracted some initial requirements to your knowledge graph. What are the key technical constraints or integrations we need to consider (e.g., Stripe, AWS, specific compliance)?"
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-8 md:p-12">
      <div className="mb-10 text-center">
        <h1 className="text-[32px] md:text-[40px] font-bold tracking-tighter text-white mb-2 leading-none">Architectural Interview</h1>
        <p className="text-[13px] font-mono tracking-widest uppercase text-white/40">Define Scope & Requirements</p>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto mb-8 space-y-8 pr-4 custom-scrollbar"
      >
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-[2rem] p-6 text-[15px] leading-relaxed shadow-2xl relative overflow-hidden ${
              msg.role === 'user' 
                ? 'bg-white text-black rounded-br-sm' 
                : 'apple-glass border border-white/10 text-white/90 rounded-bl-sm font-light'
            }`}>
              {msg.role === 'assistant' && (
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-50 pointer-events-none" />
              )}
              <div className="relative z-10">
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-3 text-white/40 text-[10px] font-mono uppercase tracking-[0.2em]">
                    <span className="material-symbols-outlined text-[14px]">psychology</span>
                    Lead Architect AI
                  </div>
                )}
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="apple-glass border border-white/10 rounded-[2rem] p-6 rounded-bl-sm shadow-2xl">
              <div className="flex gap-2 items-center h-5">
                <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce shadow-[0_0_8px_rgba(255,255,255,0.4)]" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce shadow-[0_0_8px_rgba(255,255,255,0.4)]" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce shadow-[0_0_8px_rgba(255,255,255,0.4)]" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="relative flex items-center shadow-2xl rounded-2xl group">
        <div className="absolute inset-0 apple-glass rounded-2xl border border-white/10 transition-colors group-focus-within:border-white/30 pointer-events-none" />
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Describe your project needs..."
          className="w-full bg-transparent rounded-2xl pl-6 pr-16 py-5 text-[15px] font-medium text-white placeholder:text-white/30 focus:outline-none resize-none h-[64px] relative z-10"
        />
        <button 
          onClick={handleSend}
          disabled={!inputValue.trim() || isTyping}
          className="absolute right-3 z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white text-black hover:bg-white/90 disabled:opacity-50 disabled:bg-white/10 disabled:text-white/40 transition-colors shadow-lg"
        >
          <span className="material-symbols-outlined text-[20px]">send</span>
        </button>
      </div>
    </div>
  );
}
