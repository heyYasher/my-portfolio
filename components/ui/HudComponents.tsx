
import React from 'react';

// Fix: Define as React.FC to properly handle implicit props like 'key' in mapped collections
export const PixelPanel: React.FC<{ children?: React.ReactNode, className?: string, color?: string }> = ({ children, className = "", color = "bg-white" }) => (
  <div className={`relative ${color} border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] ${className}`}>
    {/* Corner highlights */}
    <div className="absolute top-0 left-0 w-2 h-2 bg-white/50"></div>
    {children}
  </div>
);

export const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="flex flex-col items-center mb-16">
    <div className="mb-4 flex items-center gap-4">
      <div className="w-8 h-8 bg-mario-yellow border-4 border-black animate-bounce-pixel flex items-center justify-center font-pixel text-black text-xl">?</div>
      <span className="font-pixel text-mario-black text-xs uppercase tracking-tighter">{subtitle || "WORLD 1-1"}</span>
      <div className="w-8 h-8 bg-mario-yellow border-4 border-black animate-bounce-pixel flex items-center justify-center font-pixel text-black text-xl">?</div>
    </div>
    <h2 className="text-3xl md:text-5xl font-pixel text-white drop-shadow-[4px_4px_0px_#000] text-center uppercase leading-normal">
      {title}
    </h2>
  </div>
);

export const ButtonPrimary = ({ children, onClick, icon: Icon }: { children?: React.ReactNode, onClick?: () => void, icon?: any }) => (
  <button
    onClick={onClick}
    className="pixel-button group font-pixel text-[10px] md:text-xs uppercase tracking-tighter text-black hover:bg-mario-white transition-colors"
  >
    <div className="flex items-center gap-3">
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
    </div>
  </button>
);

export const PipeDivider = () => (
  <div className="w-full flex flex-col items-center my-12">
    <div className="w-24 h-4 bg-mario-green border-4 border-black"></div>
    <div className="w-20 h-16 bg-mario-green border-x-4 border-black relative overflow-hidden">
        <div className="absolute left-2 top-0 bottom-0 w-2 bg-white/20"></div>
    </div>
  </div>
);

export const Coin = () => (
    <div className="w-4 h-6 bg-mario-yellow border-2 border-black rounded-full animate-coin-spin relative flex items-center justify-center">
        <div className="w-1 h-3 bg-black/20 rounded-full"></div>
    </div>
);
