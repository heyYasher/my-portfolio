
import React, { useEffect, useState, useRef } from 'react';
import { Play, Download } from 'lucide-react';
import { ButtonPrimary, Coin } from './ui/HudComponents';
import { HERO_CONTENT } from '../constants';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  life: number;
}

const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Create trailing particles
      if (Math.random() > 0.7) {
        const newParticle: Particle = {
          id: Date.now(),
          x: e.clientX,
          y: e.clientY + window.scrollY,
          size: Math.random() * 4 + 2,
          life: 1.0,
        };
        setParticles(prev => [...prev.slice(-15), newParticle]);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    
    const particleTimer = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({ ...p, life: p.life - 0.05 }))
          .filter(p => p.life > 0)
      );
    }, 50);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(particleTimer);
    };
  }, []);

  // Calculate tilt/shift based on mouse position relative to center
  const getShift = (factor: number) => {
    if (typeof window === 'undefined') return { x: 0, y: 0 };
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    return {
      x: (mousePos.x - centerX) * factor,
      y: (mousePos.y - centerY) * factor
    };
  };

  const titleShift = getShift(0.02);
  const hudShift = getShift(0.01);

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-[120vh] flex items-center justify-center overflow-hidden bg-mario-sky"
    >
      {/* Particle Trail */}
      <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
        {particles.map(p => (
          <div 
            key={p.id}
            className="absolute bg-white border-2 border-black"
            style={{
              left: p.x,
              top: p.y - scrollY,
              width: p.size,
              height: p.size,
              opacity: p.life,
              transform: `scale(${p.life}) rotate(${p.life * 360}deg)`,
              transition: 'opacity 0.05s linear'
            }}
          />
        ))}
      </div>

      {/* Background Scenery with Parallax */}
      <div className="absolute inset-0 z-0">
        
        {/* Layer 1: Clouds (Slowest) */}
        <div 
          className="absolute inset-0"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div className="absolute top-20 left-1/4 w-32 h-16 bg-white rounded-full opacity-80 animate-scroll-cloud" style={{animationDuration: '35s'}}></div>
          <div className="absolute top-40 left-3/4 w-24 h-12 bg-white rounded-full opacity-80 animate-scroll-cloud" style={{animationDuration: '25s', animationDelay: '-10s'}}></div>
          <div className="absolute top-60 left-10 w-28 h-14 bg-white rounded-full opacity-40 animate-scroll-cloud" style={{animationDuration: '45s', animationDelay: '-5s'}}></div>
        </div>
        
        {/* Layer 2: Hills and Bushes (Medium) */}
        <div 
          className="absolute inset-0"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <div className="absolute bottom-40 left-10 w-48 h-24 bg-mario-green border-t-8 border-black rounded-t-full opacity-40"></div>
          <div className="absolute bottom-40 right-20 w-64 h-32 bg-mario-green border-t-8 border-black rounded-t-full opacity-40"></div>
          <div className="absolute bottom-40 left-1/2 -translate-x-1/2 w-80 h-40 bg-mario-green border-t-8 border-black rounded-t-full opacity-20"></div>
        </div>
        
        {/* Layer 3: Ground */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-32 bg-mario-dirt border-t-8 border-black overflow-hidden z-10"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
            <div className="absolute inset-0 bg-[radial-gradient(#885418_20%,transparent_20%)] bg-[size:16px_16px] opacity-30"></div>
            <div className="h-4 bg-mario-green w-full"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-20 w-full flex flex-col items-center text-center">
        
        {/* Game UI Header with Mouse Interaction */}
        <div 
          className="absolute top-8 left-0 right-0 px-8 flex justify-between font-pixel text-white text-[10px] md:text-sm transition-transform duration-300 ease-out"
          style={{ transform: `translate(${hudShift.x}px, ${hudShift.y}px)` }}
        >
            <div className="flex flex-col items-start gap-2">
                <span className="drop-shadow-[2px_2px_0px_#000]">PLAYER</span>
                <span className="text-mario-yellow drop-shadow-[2px_2px_0px_#000]">YASHER</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                    <Coin />
                    <span className="animate-pulse drop-shadow-[2px_2px_0px_#000]">x 99</span>
                </div>
            </div>
            <div className="flex flex-col items-end gap-2">
                <span className="drop-shadow-[2px_2px_0px_#000]">WORLD</span>
                <span className="drop-shadow-[2px_2px_0px_#000]">1-1</span>
            </div>
            <div className="hidden md:flex flex-col items-end gap-2">
                <span className="drop-shadow-[2px_2px_0px_#000]">TIME</span>
                <span className="drop-shadow-[2px_2px_0px_#000]">{400 - Math.floor(scrollY / 100)}</span>
            </div>
        </div>

        <div 
          className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{ 
            transform: `translate(${titleShift.x}px, ${titleShift.y}px)`,
            perspective: '1000px'
          }}
        >
            {/* Main Title with enhanced visibility */}
            <h1 
              className="text-5xl md:text-8xl font-pixel text-white mb-8 leading-normal uppercase select-none"
              style={{
                textShadow: `
                  -4px -4px 0 #000,  
                   4px -4px 0 #000,
                  -4px  4px 0 #000,
                   4px  4px 0 #000,
                   8px  8px 0 #000,
                   12px 12px 0 rgba(0,0,0,0.3)
                `
              }}
            >
                <span className="text-mario-red">SUPER</span> <br/> 
                YASHER WORLD
            </h1>
            
            <div className="bg-black/60 backdrop-blur-md p-6 border-4 border-white mb-10 max-w-2xl mx-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,0.4)]">
                <p className="font-pixel text-[10px] md:text-xs text-mario-yellow leading-loose uppercase">
                    {HERO_CONTENT.headline}
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <ButtonPrimary icon={Play} onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                START MISSION
              </ButtonPrimary>
              
              <button className="pixel-button bg-mario-white border-4 border-black font-pixel text-[10px] md:text-xs text-black uppercase hover:bg-mario-yellow transition-all px-6 py-3">
                <div className="flex items-center gap-3">
                    <Download className="w-5 h-5" />
                    <span>GET DATA DISK</span>
                </div>
              </button>
            </div>
        </div>

        {/* Floating Mascot with Mouse Interaction */}
        <div 
          className="mt-24 animate-bounce-pixel"
          style={{ transform: `translate(${titleShift.x * -1.5}px, ${titleShift.y * -1.5}px)` }}
        >
            <div className="w-20 h-20 bg-mario-red border-4 border-black relative shadow-[6px_6px_0px_#000]">
                <div className="absolute top-3 left-3 w-5 h-5 bg-white"></div>
                <div className="absolute top-3 right-3 w-5 h-5 bg-white"></div>
                <div className="absolute bottom-3 left-3 right-3 h-5 bg-mario-black/20"></div>
                {/* Cap peak */}
                <div className="absolute -top-1 -right-1 w-12 h-4 bg-mario-red border-t-4 border-r-4 border-black"></div>
                
                {/* M logo on cap */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-2 border-black flex items-center justify-center">
                  <span className="font-pixel text-[8px] text-mario-red leading-none">M</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
