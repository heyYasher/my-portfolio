
import React from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  tools: string[];
  category: 'UX Case Study' | 'UI Design' | 'Prototype' | 'Web App' | 'Mobile App Design';
  fullDescription?: string;
  challenge?: string;
  solution?: string;
  images?: string[];
  link?: string;
  role?: string;
  timeline?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  stoneColor: string; 
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ComponentType<any>;
}
