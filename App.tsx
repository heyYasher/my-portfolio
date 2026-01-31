import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import JarvisChat from './components/JarvisChat';
import MiniGame from './components/MiniGame';
import Onboarding from './components/Onboarding';

function App() {
  const [showGame, setShowGame] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);

  // Auto-skip onboarding if already seen in session (optional enhancement)
  useEffect(() => {
    const visited = sessionStorage.getItem('yasher_visited');
    if (visited) setIsOnboarded(true);
  }, []);

  const handleOnboardingComplete = () => {
    setIsOnboarded(true);
    sessionStorage.setItem('yasher_visited', 'true');
  };

  return (
    <div className="bg-mario-sky min-h-screen text-black font-rajdhani selection:bg-mario-yellow selection:text-black">
      {!isOnboarded && <Onboarding onComplete={handleOnboardingComplete} />}
      
      {isOnboarded && (
        <>
          <Navbar />
          <main className="animate-[fadeIn_1s_ease-out]">
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Contact />
          </main>
          
          <JarvisChat />

          {showGame && <MiniGame onClose={() => setShowGame(false)} />}
          
          <footer className="py-12 bg-mario-black text-center border-t-8 border-black relative">
            <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-6">
                
                {/* Secret Warp Pipe */}
                <button 
                  onClick={() => setShowGame(true)}
                  className="group relative flex flex-col items-center mb-4 cursor-pointer"
                >
                   <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white px-2 py-1 border-2 border-black font-pixel text-[6px] opacity-0 group-hover:opacity-100 transition-opacity">
                      WARP ZONE?
                   </div>
                   <div className="w-16 h-4 bg-mario-green border-4 border-black"></div>
                   <div className="w-14 h-6 bg-mario-green border-x-4 border-black relative">
                      <div className="absolute left-1 top-0 bottom-0 w-2 bg-white/20"></div>
                   </div>
                </button>

                <div className="flex gap-4">
                    <div className="w-8 h-8 bg-mario-red border-4 border-black"></div>
                    <div className="w-8 h-8 bg-mario-green border-4 border-black"></div>
                    <div className="w-8 h-8 bg-mario-yellow border-4 border-black"></div>
                </div>
                <p className="text-white font-pixel text-[8px] uppercase tracking-widest leading-loose">
                  © {new Date().getFullYear()} Md Yasher Arafath <br/>
                  DESIGNED WITH <span className="text-mario-red">SUPER POWER</span>.
                </p>
                <p className="text-mario-dirt text-[6px] uppercase font-pixel">Nintendo Entertainment System Inspired</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;