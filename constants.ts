
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Cognitive Assistant',
    description: 'A multi-modal AI agent built with Gemini 2.5 Flash that handles complex task automation and reasoning.',
    tech: ['React', 'TypeScript', 'Gemini API', 'Tailwind'],
    image: 'https://picsum.photos/seed/ai1/800/600',
    link: 'https://github.com/opara12'
  },
  {
    id: '2',
    title: 'Visionary Canvas',
    description: 'Real-time image generation and editing platform using Gemini 3 Pro Image for professional design workflows.',
    tech: ['Next.js', 'Google GenAI', 'Canvas API'],
    image: 'https://picsum.photos/seed/ai2/800/600',
    link: 'https://github.com/opara12'
  },
  {
    id: '3',
    title: 'Nexus Data Hub',
    description: 'An enterprise-grade autonomous data analysis pipeline built with Python and Gemini 3 Flash. It orchestrates complex ETL workflows to ingest raw streams, performs real-time anomaly detection with automated root cause analysis, and generates human-readable strategic reports. The data is visualized through custom, interactive D3.js dashboards allowing for natural language querying of dataset topology.',
    tech: ['Python', 'Pandas', 'Gemini 3 Flash', 'React', 'D3.js'],
    image: 'https://picsum.photos/seed/ai3/800/600',
    link: 'https://github.com/opara12'
  },
  {
    id: '4',
    title: 'Gemini Portfolio Engine',
    description: 'A submission for the New Year, New You Portfolio Challenge Presented by Google AI. This highly interactive portfolio features a conversational AI guide using Gemini 3 Flash and a Vision Board generator powered by Gemini 2.5 Flash Image, demonstrating the power of the Google GenAI SDK. Deployed on Google Cloud Run.',
    tech: ['React', 'Gemini SDK', 'Cloud Run', 'Tailwind'],
    image: 'https://picsum.photos/seed/portfolio_v1/800/600',
    link: 'https://github.com/opara12/gemini-portfolio-engine'
  }
];

export const TECH_STACK = [
  'React 18+',
  'Python',
  'TypeScript',
  'Tailwind CSS',
  'Gemini 3 Flash',
  'Gemini 2.5 Flash Image',
  'Google Cloud Run',
  'Node.js'
];
