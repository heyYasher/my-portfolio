import React, { useState, useEffect, useRef } from 'react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'boot' | 'title' | 'warp'>('boot');
  const [blink, setBlink] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const startTriggered = useRef(false);

  useEffect(() => {
    const bootTimer = setTimeout(() => {
      if (!startTriggered.current) setPhase('title');
    }, 2000);
    
    const blinkInterval = setInterval(() => setBlink(prev => !prev), 600);
    
    return () => {
      clearTimeout(bootTimer);
      clearInterval(blinkInterval);
    };
  }, []);

  const playStartSound = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      
      // Synthesize "Power Up" sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'square';
      const now = ctx.currentTime;
      
      // Arpeggio
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.3); // C6

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(now + 0.5);
    } catch (e) {
      console.warn("Audio context failed to start:", e);
    }
  };

  const handleStart = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (startTriggered.current) return;
    startTriggered.current = true;
    
    playStartSound();
    setPhase('warp');
    setTimeout(onComplete, 800);
  };

  // Allow keyboard interaction too (Enter or Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        handleStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div 
      onClick={() => handleStart()}
      className={`fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center font-pixel cursor-pointer select-none transition-all duration-700 ${
        phase === 'warp' ? 'scale-150 opacity-0' : 'opacity-100'
      }`}
    >
      {/* Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none z-50 opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

      {phase === 'boot' && (
        <div className="text-white text-[10px] space-y-2 uppercase animate-pulse text-center px-4">
          <p>© 1995-2025 YASHER BROS.</p>
          <p>LICENSED BY CREATIVITY INC.</p>
          <p className="mt-8 text-[6px] text-gray-500">CLICK ANYWHERE TO SKIP BOOT</p>
        </div>
      )}

      {phase === 'title' && (
        <div className="flex flex-col items-center">
          {/* Title Area */}
          <div className="relative mb-12 text-center">
             <div className="flex gap-2 items-center justify-center mb-4">
                <div className="w-8 h-8 bg-mario-red border-4 border-white animate-bounce-pixel"></div>
                <h1 className="text-5xl md:text-7xl text-white drop-shadow-[6px_6px_0px_#E40010] animate-bounce-pixel">YASHER</h1>
             </div>
             <p className="text-[10px] md:text-sm text-mario-yellow tracking-widest uppercase animate-pulse px-4">
                A Future Designer
             </p>
          </div>

          {/* Player Select Style */}
          <div className="space-y-6 flex flex-col items-center">
            <div 
              className={`text-white text-xs md:text-lg transition-colors uppercase ${blink ? 'opacity-100' : 'opacity-0'}`}
            >
              CLICK ANYWHERE TO START
            </div>
            
            <div className="mt-12 flex gap-8">
               <div className="flex flex-col items-center gap-2">
                  <div className="w-4 h-4 bg-mario-red"></div>
                  <span className="text-[8px] text-white">1P WORLD</span>
               </div>
               <div className="flex flex-col items-center gap-2 opacity-30">
                  <div className="w-4 h-4 bg-mario-green"></div>
                  <span className="text-[8px] text-white">2P HI-HI</span>
               </div>
            </div>
          </div>

          {/* Credits */}
          <div className="absolute bottom-10 text-[8px] text-gray-500 uppercase text-center w-full px-4">
             Design is a journey, not a destination.
          </div>
        </div>
      )}

      {/* Background decoration */}
      {phase === 'title' && (
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-mario-dirt opacity-20"></div>
      )}
    </div>
  );
};

export default Onboarding;