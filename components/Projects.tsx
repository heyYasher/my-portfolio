import React, { useState } from 'react';
import { SectionHeading, PixelPanel } from './ui/HudComponents';
import { PROJECTS } from '../constants';
import { Play, Gamepad2 } from 'lucide-react';
import { Project } from '../types';
import ProjectDetails from './ProjectDetails';

interface ProjectCardProps {
  project: Project;
  idx: number;
  onOpen: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, idx, onOpen }) => {
  return (
    <div className="group cursor-pointer" onClick={() => onOpen(project)}>
      <div className="relative transform transition-all duration-200 group-hover:-translate-y-2">
        
        {/* Level Banner */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-mario-black border-2 border-white z-20 font-pixel text-[8px] text-white whitespace-nowrap">
           STAGE {idx + 1}-1
        </div>

        <PixelPanel className="p-0 overflow-hidden bg-white group-hover:bg-mario-yellow transition-colors">
          {/* Thumbnail Area */}
          <div className="relative h-48 overflow-hidden border-b-4 border-black">
             <img 
                src={project.thumbnail} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent"></div>
          </div>

          {/* Content Area */}
          <div className="p-4 font-pixel text-black uppercase">
            <div className="text-[8px] text-mario-red mb-2">{project.category}</div>
            <h3 className="text-xs mb-4 line-clamp-1">{project.title}</h3>

            <div className="flex items-center justify-between mt-auto pt-4 border-t-2 border-black/10">
                <div className="flex gap-1">
                    <div className="w-2 h-2 bg-mario-green border border-black"></div>
                    <div className="w-2 h-2 bg-mario-green border border-black"></div>
                </div>
                <Gamepad2 className="w-4 h-4 animate-bounce-pixel" />
            </div>
          </div>
        </PixelPanel>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-mario-sky relative border-t-8 border-black">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title="Level Selection" subtitle="WORLD MAP" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} idx={idx} onOpen={setSelectedProject} />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetails 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default Projects;