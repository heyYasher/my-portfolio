import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Ghost, Loader2, Star, Zap } from 'lucide-react';
import { sendMessageToJarvis } from '../services/geminiService';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'toad';
}

const JarvisChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "HELLO! I'M TOAD! WELCOME TO SUPER YASHER WORLD! HOW CAN I HELP YOU ON YOUR QUEST TODAY?", sender: 'toad' }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playBlip = () => {
    try {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {}
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (customMsg?: string) => {
    const text = customMsg || input;
    if (!text.trim()) return;

    playBlip();
    const userMsg: Message = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    if (!customMsg) setInput('');
    setIsThinking(true);

    const response = await sendMessageToJarvis(text);
    
    setIsThinking(false);
    playBlip();
    setMessages(prev => [...prev, { id: Date.now() + 1, text: response.toUpperCase(), sender: 'toad' }]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[320px] md:w-[420px] h-[500px] bg-black border-8 border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden font-pixel">
          {/* Header */}
          <div className="bg-mario-red p-4 border-b-8 border-white flex justify-between items-center text-white text-[10px]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white border-4 border-black rounded-full flex items-center justify-center p-1">
                <img src="https://upload.wikimedia.org/wikipedia/en/d/db/Toad_3D_Land.png" className="w-full h-full object-contain" alt="Toad" />
              </div>
              <span className="tracking-widest">TOAD GUIDE v1.1</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:scale-110 transition-transform">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-black">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`relative max-w-[85%] p-4 border-4 ${
                  msg.sender === 'user' 
                    ? 'bg-mario-yellow border-white text-black' 
                    : 'bg-white border-mario-red text-black'
                } text-[8px] leading-relaxed uppercase`}>
                   {/* Pointer arrow for bubble */}
                   <div className={`absolute top-2 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ${
                     msg.sender === 'user' 
                       ? '-right-2 border-l-[8px] border-l-white' 
                       : '-left-2 border-r-[8px] border-r-white'
                   }`}></div>
                   {msg.text}
                </div>
              </div>
            ))}
            
            {isThinking && (
              <div className="flex justify-start">
                <div className="bg-white border-4 border-mario-red p-3 flex items-center gap-2 text-[8px] text-black animate-pulse">
                  <Star className="w-4 h-4 text-mario-yellow animate-spin" />
                  <span>LOOKING FOR SECRETS...</span>
                </div>
              </div>
            )}

            {/* Quick Warps */}
            {!isThinking && (
              <div className="flex flex-wrap gap-2 pt-2">
                {["SHOW SKILLS", "VIEW PROJECTS", "HIRE YASHER"].map(btn => (
                  <button 
                    key={btn}
                    onClick={() => handleSend(btn)}
                    className="bg-mario-green border-2 border-white px-2 py-1 text-[6px] text-white hover:bg-mario-yellow hover:text-black transition-colors"
                  >
                    {btn}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-4 bg-white border-t-8 border-black">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="ASK TOAD..."
                className="flex-1 bg-black text-white border-4 border-mario-dirt p-2 text-[8px] outline-none"
              />
              <button 
                onClick={() => handleSend()}
                disabled={isThinking || !input.trim()}
                className="bg-mario-yellow border-4 border-black p-2 disabled:opacity-50 text-black hover:bg-mario-red hover:text-white"
              >
                <Zap className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Toad Button */}
      <button
        onClick={() => { setIsOpen(!isOpen); playBlip(); }}
        className="w-16 h-16 bg-white border-4 border-black rounded-full shadow-[8px_8px_0px_0px_rgba(0,0,0,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-bounce-pixel p-2"
      >
        <img src="https://upload.wikimedia.org/wikipedia/en/d/db/Toad_3D_Land.png" className="w-full h-full object-contain" alt="Toad" />
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-mario-red border-2 border-black flex items-center justify-center text-white text-[10px] font-pixel animate-pulse">!</div>
      </button>
    </div>
  );
};

export default JarvisChat;