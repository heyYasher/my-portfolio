import React from 'react';
import { SectionHeading, PixelPanel } from './ui/HudComponents';
import { SKILLS_LIST, CERTIFICATIONS, HERO_CONTENT } from '../constants';
import { Layout, Zap, Palette, Code } from 'lucide-react';

const About: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'figma': return <Layout className="w-5 h-5 text-red-500" />;
      case 'framer': return <Zap className="w-5 h-5 text-emerald-500" />;
      case 'photoshop': return <Palette className="w-5 h-5 text-blue-500" />;
      case 'vscode': return <Code className="w-5 h-5 text-sky-500" />;
      default: return null;
    }
  };

  return (
    <section id="about" className="py-24 bg-mario-sky relative border-t-8 border-black">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title="SKILLS & CERTS" subtitle="POWER UP GALLERY" />

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Skills Column */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="font-pixel text-white text-lg mb-8 uppercase drop-shadow-[2px_2px_0px_#000]">COLLECTED POWER-UPS</h3>
            <div className="grid grid-cols-1 gap-4">
              {SKILLS_LIST.map((skill, i) => (
                <PixelPanel key={i} className="flex items-center justify-between group hover:bg-mario-yellow transition-all cursor-default">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-black border-2 border-white flex items-center justify-center p-2">
                       {getIcon(skill.icon)}
                    </div>
                    <span className="font-pixel text-[10px] text-black uppercase">{skill.name}</span>
                  </div>
                  <div className="w-16 h-2 bg-mario-black/20 group-hover:bg-mario-red rounded-full overflow-hidden relative">
                    <div className="absolute inset-0 bg-mario-red animate-pulse"></div>
                  </div>
                </PixelPanel>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="font-pixel text-white text-lg mb-8 uppercase drop-shadow-[2px_2px_0px_#000]">TROPHY CABINET</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {CERTIFICATIONS.map((cert) => (
                <PixelPanel key={cert.id} className="relative overflow-hidden group hover:scale-[1.02] transition-transform flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6 font-pixel text-[8px] text-mario-dirt">
                    <span>{cert.index}</span>
                    <span>{cert.year}</span>
                  </div>
                  
                  <div className="flex flex-col items-center text-center gap-4 mb-4 flex-grow">
                    <div className="w-16 h-16 bg-white border-2 border-black p-2 flex items-center justify-center shadow-[4px_4px_0px_#000]">
                      <img src={cert.logo} alt={cert.issuer} className="w-full h-full object-contain" />
                    </div>
                    <h4 className="text-black font-pixel text-[10px] leading-tight uppercase">{cert.issuer}</h4>
                    <p className="text-mario-green font-pixel text-[8px] tracking-widest uppercase">{cert.title}</p>
                  </div>
                  <div className="h-1 w-full bg-mario-red absolute bottom-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </PixelPanel>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;