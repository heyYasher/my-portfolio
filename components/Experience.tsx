import React from 'react';
import { SectionHeading, PixelPanel } from './ui/HudComponents';
import { EXPERIENCES } from '../constants';
import { MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-mario-sky relative border-t-8 border-black">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading title="Mission History" subtitle="WORLD PROGRESS" />

        <div className="relative pt-10">
          {/* Path Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-8 bg-mario-brown border-x-4 border-black md:-translate-x-1/2 opacity-20"></div>

          <div className="space-y-24">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={exp.id} className={`relative flex flex-col md:flex-row ${isEven ? 'md:flex-row-reverse' : ''} items-start w-full`}>
                  
                  {/* Flag Pole Node */}
                  <div className="absolute left-8 md:left-1/2 w-1 h-32 bg-black transform -translate-x-1/2 z-20">
                    {/* Goal Flag */}
                    <div 
                      className="absolute -top-4 -left-3 w-8 h-6 border-2 border-black animate-bounce-pixel flex items-center justify-center font-pixel text-[6px] text-white"
                      style={{ backgroundColor: exp.stoneColor }}
                    >
                      {index === 0 ? '★' : index + 1}
                    </div>
                    {/* Bottom Ball */}
                    <div className="absolute -bottom-2 -left-1 w-3 h-3 bg-black rounded-full"></div>
                  </div>

                  <div className="hidden md:block w-1/2"></div>

                  <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <PixelPanel className="group hover:scale-[1.03] transition-transform">
                       <div className="flex flex-col gap-1 mb-4">
                          <div className="font-pixel text-[8px] text-mario-dirt uppercase tracking-tighter">{exp.duration}</div>
                          <div className="flex items-center gap-2 font-pixel text-[6px] text-gray-500 uppercase mt-1 justify-start md:justify-inherit">
                             <MapPin className="w-3 h-3" />
                             <span>{exp.location}</span>
                          </div>
                       </div>
                       
                       <h3 className="text-xl md:text-2xl font-pixel text-black mb-2 uppercase leading-tight drop-shadow-[1px_1px_0px_rgba(0,0,0,0.1)]">
                         {exp.role}
                       </h3>
                       
                       <div className="font-pixel text-[10px] mb-6 uppercase" style={{ color: exp.stoneColor }}>
                         {exp.company}
                       </div>
                       
                       <p className="font-rajdhani text-base text-black font-bold uppercase tracking-tight leading-relaxed opacity-80">
                         {exp.description}
                       </p>

                       {/* Status Badge */}
                       <div className={`mt-6 inline-block px-3 py-1 border-2 border-black font-pixel text-[6px] text-white ${index === 0 ? 'bg-mario-green' : 'bg-mario-black'}`}>
                          {index === 0 ? 'MISSION: CURRENT' : 'MISSION: COMPLETE'}
                       </div>
                    </PixelPanel>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;