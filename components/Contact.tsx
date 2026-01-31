import React from 'react';
import { SectionHeading, ButtonPrimary, PixelPanel } from './ui/HudComponents';
import { Send, Linkedin, Github, Dribbble, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-mario-sky relative border-t-8 border-black overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <SectionHeading title="Warp Zone" subtitle="SEND MESSAGE" />

        <PixelPanel className="bg-white p-0">
            {/* Header */}
            <div className="bg-mario-black p-3 flex items-center justify-between font-pixel text-white text-[8px] uppercase">
               <span>SELECT COMMUNICATION FREQUENCY</span>
               <div className="flex gap-2">
                  <div className="w-2 h-2 bg-mario-red"></div>
                  <div className="w-2 h-2 bg-mario-yellow"></div>
               </div>
            </div>

            <div className="grid md:grid-cols-5 p-8 gap-12">
                {/* Left */}
                <div className="md:col-span-2 space-y-10">
                    <div className="font-pixel text-black uppercase">
                        <h3 className="text-lg mb-6 leading-relaxed">THANK YOU!<br/>BUT OUR DESIGNER IS IN <br/><span className="text-mario-red">ANOTHER CASTLE!</span></h3>
                        <p className="text-[8px] leading-loose text-mario-dirt">
                            JUST KIDDING. I AM READY TO START A NEW ADVENTURE WITH YOU.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <a href="mailto:yashar@example.com" className="flex items-center gap-4 group">
                            <div className="w-10 h-10 bg-mario-yellow border-4 border-black flex items-center justify-center text-black shadow-[4px_4px_0px_#000]">
                                <Mail className="w-5 h-5"/>
                            </div>
                            <span className="font-pixel text-[8px] text-black group-hover:text-mario-red transition-colors uppercase">SEND MAIL</span>
                        </a>

                        <div className="flex gap-4">
                            {[Linkedin, Dribbble, Github].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 border-4 border-black bg-mario-white flex items-center justify-center text-black hover:bg-mario-yellow transition-all shadow-[4px_4px_0px_#000]">
                                    <Icon className="w-5 h-5"/>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form className="md:col-span-3 space-y-8 font-pixel uppercase">
                    <div>
                        <label className="text-[8px] text-mario-dirt mb-3 block">PLAYER NAME</label>
                        <input type="text" className="w-full bg-mario-sky/5 border-4 border-black p-3 text-xs outline-none focus:bg-mario-yellow/10" placeholder="..." />
                    </div>
                    
                    <div>
                        <label className="text-[8px] text-mario-dirt mb-3 block">EMAIL ADDRESS</label>
                        <input type="email" className="w-full bg-mario-sky/5 border-4 border-black p-3 text-xs outline-none focus:bg-mario-yellow/10" placeholder="..." />
                    </div>

                    <div>
                        <label className="text-[8px] text-mario-dirt mb-3 block">MISSION DETAILS</label>
                        <textarea rows={4} className="w-full bg-mario-sky/5 border-4 border-black p-3 text-xs outline-none focus:bg-mario-yellow/10 resize-none" placeholder="..."></textarea>
                    </div>

                    <div className="pt-4">
                        <ButtonPrimary icon={Send}>SUBMIT DATA</ButtonPrimary>
                    </div>
                </form>
            </div>
        </PixelPanel>
      </div>
    </section>
  );
};

export default Contact;