
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-500 flex items-center justify-center ${
      isScrolled 
        ? 'bg-mario-black/95 border-b-4 border-white h-16 shadow-[0px_4px_0px_0px_rgba(0,0,0,0.3)]' 
        : 'bg-transparent h-24'
    }`}>
      <div className="relative group flex flex-col items-center">
        {/* Animated Bracket Decoration */}
        <div className="absolute -left-10 top-1/2 -translate-y-1/2 font-pixel text-mario-yellow text-lg animate-pulse hidden sm:block">
          &lt;
        </div>
        <div className="absolute -right-10 top-1/2 -translate-y-1/2 font-pixel text-mario-yellow text-lg animate-pulse hidden sm:block">
          &gt;
        </div>
        
        {/* Main Animated Text */}
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 bg-mario-red animate-pulse border border-white"></div>
          <span className="font-pixel text-[9px] md:text-sm text-white tracking-[0.4em] uppercase select-none animate-bounce-pixel drop-shadow-[2px_2px_0px_#000]">
            A FUTURE <span className="text-mario-yellow">DESIGNER</span>
          </span>
          <div className="w-2 h-2 bg-mario-green animate-pulse border border-white"></div>
        </div>

        {/* Progress Bar Style Underline */}
        <div className="mt-2 w-full max-w-[200px] h-1 bg-white/10 relative overflow-hidden">
          <div 
            className="absolute inset-0 bg-gradient-to-r from-mario-red via-mario-yellow to-mario-green animate-[scrollCloud_3s_linear_infinite]"
            style={{ width: '200%' }}
          ></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
