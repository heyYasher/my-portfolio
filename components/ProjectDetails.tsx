import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import { X, PlayCircle, Trophy, Target, Info } from 'lucide-react';
import { PixelPanel, ButtonPrimary } from './ui/HudComponents';

interface ProjectDetailsProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onClose }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90" onClick={onClose}></div>

      <div className={`relative w-full max-w-4xl max-h-[90vh] bg-white border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,0.5)] flex flex-col transition-all duration-300 transform ${mounted ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 bg-mario-red border-b-8 border-black text-white font-pixel">
            <h2 className="text-xs md:text-sm uppercase tracking-tighter">GAME MANUAL: {project.title}</h2>
            <button onClick={onClose} className="hover:scale-110 transition-transform">
                <X className="w-6 h-6" />
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 font-rajdhani">
            <div className="grid md:grid-cols-2 gap-10">
                {/* Visuals */}
                <div className="space-y-6">
                    <div className="border-4 border-black p-1 bg-black">
                        <img src={project.thumbnail} className="w-full aspect-video object-cover" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {(project.images || []).map((img, i) => (
                            <div key={i} className="border-4 border-black p-1 bg-black">
                                <img src={img} className="w-full aspect-video object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="space-y-8 uppercase">
                    <section>
                        <h3 className="font-pixel text-[10px] text-mario-red mb-4 flex items-center gap-2">
                            <Info className="w-4 h-4" /> BRIEFING
                        </h3>
                        <p className="text-sm text-black font-bold leading-relaxed">{project.fullDescription || project.description}</p>
                    </section>

                    <section className="bg-mario-yellow/10 border-4 border-mario-yellow p-4">
                        <h3 className="font-pixel text-[10px] text-mario-brown mb-4 flex items-center gap-2">
                            <Target className="w-4 h-4" /> OBJECTIVE
                        </h3>
                        <p className="text-sm text-black font-bold">{project.challenge}</p>
                    </section>

                    <section className="bg-mario-green/10 border-4 border-mario-green p-4">
                        <h3 className="font-pixel text-[10px] text-mario-green mb-4 flex items-center gap-2">
                            <Trophy className="w-4 h-4" /> SUCCESS
                        </h3>
                        <p className="text-sm text-black font-bold">{project.solution}</p>
                    </section>

                    <div className="pt-6">
                        <ButtonPrimary icon={PlayCircle} onClick={() => window.open(project.link, '_blank')}>
                            PRESS START TO PLAY
                        </ButtonPrimary>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;