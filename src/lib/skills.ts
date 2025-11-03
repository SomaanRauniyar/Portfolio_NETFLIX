import { Terminal, BrainCircuit, Cloud, Database, BarChart, Settings, type LucideIcon } from 'lucide-react';

export interface Skill {
    name: string;
    icon: LucideIcon;
    category: 'AI/ML' | 'DevOps/Cloud' | 'Data Viz' | 'Languages' | 'Tools';
}

export const skills: Skill[] = [
    { name: 'Scikit-learn', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'TensorFlow', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'PyTorch', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'Deep Learning', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'NLP', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'Langchain', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'Gemini AI', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'RAG', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'Prompt Engineering', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'Groq', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'Cohere', icon: BrainCircuit, category: 'AI/ML'},
    { name: 'Docker', icon: Cloud, category: 'DevOps/Cloud'},
    { name: 'Kubernetes', icon: Cloud, category: 'DevOps/Cloud'},
    { name: 'AWS', icon: Cloud, category: 'DevOps/Cloud'},
    { name: 'GCP', icon: Cloud, category: 'DevOps/Cloud'},
    { name: 'Citrix', icon: Cloud, category: 'DevOps/Cloud'},
    { name: 'CI/CD', icon: Settings, category: 'DevOps/Cloud'},
    { name: 'Render', icon: Cloud, category: 'DevOps/Cloud'},
    { name: 'Power BI', icon: BarChart, category: 'Data Viz'},
    { name: 'Data Storytelling', icon: BarChart, category: 'Data Viz'},
    { name: 'Python', icon: Terminal, category: 'Languages'},
    { name: 'JavaScript', icon: Terminal, category: 'Languages'},
    { name: 'SQL', icon: Database, category: 'Languages'},
    { name: 'Git', icon: Settings, category: 'Tools'},
    { name: 'Jira', icon: Settings, category: 'Tools'},
]
