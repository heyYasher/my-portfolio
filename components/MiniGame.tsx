import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, Trophy, Play } from 'lucide-react';

interface MiniGameProps {
  onClose: () => void;
}

const MiniGame: React.FC<MiniGameProps> = ({ onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  // Game state
  const [playerY, setPlayerY] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [obstacles, setObstacles] = useState<{ id: number; x: number; scored: boolean }[]>([]);
  
  const gameRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  const lastTimeRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Snappier Physics Constants
  const GRAVITY = 1.1; 
  const JUMP_STRENGTH = -14; 
  const SPEED = 8; 
  const PLAYER_SIZE = 32;
  const GROUND_Y = 0;

  // Sound Synthesis Helpers
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  const playJumpSound = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };

  const playCollisionSound = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(40, ctx.currentTime + 0.4);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  };

  const playScoreSound = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(987.77, ctx.currentTime); // B5
    osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.05); // E6

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  };

  const jump = useCallback(() => {
    initAudio();
    if (!isPlaying) {
      if (gameOver) resetGame();
      else setIsPlaying(true);
      return;
    }
    setVelocity(JUMP_STRENGTH);
    playJumpSound();
  }, [isPlaying, gameOver]);

  const resetGame = () => {
    setScore(0);
    setPlayerY(0);
    setVelocity(0);
    setObstacles([]);
    setGameOver(false);
    setIsPlaying(true);
  };

  const update = (time: number) => {
    if (!isPlaying || gameOver) {
      requestRef.current = requestAnimationFrame(update);
      return;
    }

    // Player physics
    setPlayerY(prev => {
      const nextY = prev + velocity;
      return nextY >= GROUND_Y ? GROUND_Y : nextY;
    });
    
    setVelocity(prev => prev + GRAVITY);

    // Obstacles
    setObstacles(prev => {
      const moved = prev.map(o => {
        const nextX = o.x - SPEED;
        // Check if just passed player (player is at x=50)
        if (!o.scored && nextX < 50) {
          playScoreSound();
          return { ...o, x: nextX, scored: true };
        }
        return { ...o, x: nextX };
      });

      const visible = moved.filter(o => o.x > -60);
      
      if (visible.length === 0 || visible[visible.length - 1].x < 300) {
        if (Math.random() < 0.05) { 
          visible.push({ id: Date.now() + Math.random(), x: 600, scored: false });
        }
      }
      
      // Collision detection
      for (const o of visible) {
        const isXOverlap = (o.x < 50 + PLAYER_SIZE - 6) && (o.x + 34 > 50);
        const isYOverlap = playerY > -50; 
        
        if (isXOverlap && isYOverlap) {
          setGameOver(true);
          setIsPlaying(false);
          playCollisionSound();
          setHighScore(old => Math.max(old, Math.floor((score + 1) / 5)));
        }
      }
      
      return visible;
    });

    setScore(prev => prev + 1);
    requestRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, gameOver, velocity, playerY, score]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg aspect-[4/3] bg-mario-sky border-8 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col">
        
        {/* HUD */}
        <div className="p-4 flex justify-between font-pixel text-[10px] text-white z-10 select-none">
          <div className="flex flex-col gap-1">
            <span>SCORE</span>
            <span className="text-mario-yellow">{Math.floor(score / 5)}</span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span>HI-SCORE</span>
            <span>{highScore}</span>
          </div>
        </div>

        {/* Game Stage */}
        <div 
          ref={gameRef}
          onMouseDown={jump}
          className="flex-1 relative cursor-pointer select-none active:opacity-90"
        >
          {/* Ground */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-mario-dirt border-t-4 border-black z-20">
             <div className="absolute inset-0 bg-mario-green h-2 w-full"></div>
          </div>

          {/* Player */}
          <div 
            className="absolute left-[50px] w-8 h-8 bg-mario-red border-4 border-black z-30"
            style={{ 
              bottom: `calc(2rem - ${playerY}px)`,
              transition: 'none' 
            }}
          >
             <div className="absolute top-1 left-1 w-2 h-2 bg-white"></div>
             <div className="absolute top-1 right-1 w-2 h-2 bg-white"></div>
             <div className="absolute -bottom-1 left-1 right-1 h-1 bg-black/20"></div>
          </div>

          {/* Obstacles (Pipes) */}
          {obstacles.map(o => (
            <div 
              key={o.id}
              className="absolute bottom-8 w-10 h-16 bg-mario-green border-4 border-black z-10"
              style={{ left: `${o.x}px` }}
            >
              <div className="absolute -top-1 -left-1 -right-1 h-4 bg-mario-green border-4 border-black"></div>
              <div className="absolute left-1 top-0 bottom-0 w-2 bg-white/20"></div>
            </div>
          ))}

          {/* Start Screen */}
          {!isPlaying && !gameOver && (
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-6 text-white font-pixel z-40">
              <h3 className="text-sm animate-bounce-pixel">WARP ZONE</h3>
              <p className="text-[8px] text-mario-yellow uppercase">SPACE / CLICK TO JUMP</p>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-mario-yellow border-2 border-black animate-spin"></div>
                <span className="text-[6px]">SOUNDS ENABLED</span>
              </div>
            </div>
          )}

          {/* Game Over Screen */}
          {gameOver && (
            <div className="absolute inset-0 bg-mario-red/80 flex flex-col items-center justify-center gap-6 text-white font-pixel z-50">
              <h3 className="text-lg drop-shadow-[4px_4px_0px_#000]">GAME OVER</h3>
              <div className="text-[8px] flex flex-col items-center gap-2">
                 <span>SCORE: {Math.floor(score / 5)}</span>
                 <span className="text-mario-yellow animate-pulse">CONTINUE?</span>
              </div>
              <button 
                onMouseDown={(e) => { e.stopPropagation(); resetGame(); }}
                className="pixel-button bg-mario-yellow text-black text-[10px] hover:scale-110 active:scale-95"
              >
                RETRY
              </button>
            </div>
          )}
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 p-1 bg-black text-white border-2 border-white hover:bg-mario-red transition-colors z-50"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MiniGame;