import type { LucideIcon } from 'lucide-react';

export interface Skill {
    name: string;
    imageId: string;
    category: 'AI/ML' | 'DevOps/Cloud' | 'Data Viz' | 'Languages' | 'Tools';
}

export const skills: Skill[] = [
    { name: 'Scikit-learn', imageId: 'skill-scikit-learn', category: 'AI/ML'},
    { name: 'TensorFlow', imageId: 'skill-tensorflow', category: 'AI/ML'},
    { name: 'PyTorch', imageId: 'skill-pytorch', category: 'AI/ML'},
    { name: 'Deep Learning', imageId: 'skill-deep-learning', category: 'AI/ML'},
    { name: 'NLP', imageId: 'skill-nlp', category: 'AI/ML'},
    { name: 'Langchain', imageId: 'skill-langchain', category: 'AI/ML'},
    { name: 'Gemini AI', imageId: 'skill-gemini-ai', category: 'AI/ML'},
    { name: 'RAG', imageId: 'skill-rag', category: 'AI/ML'},
    { name: 'Prompt Engineering', imageId: 'skill-prompt-eng', category: 'AI/ML'},
    { name: 'Groq', imageId: 'skill-groq', category: 'AI/ML'},
    { name: 'Cohere', imageId: 'skill-cohere', category: 'AI/ML'},
    { name: 'Docker', imageId: 'skill-docker', category: 'DevOps/Cloud'},
    { name: 'Kubernetes', imageId: 'skill-kubernetes', category: 'DevOps/Cloud'},
    { name: 'AWS', imageId: 'skill-aws', category: 'DevOps/Cloud'},
    { name: 'GCP', imageId: 'skill-gcp', category: 'DevOps/Cloud'},
    { name: 'Citrix', imageId: 'skill-citrix', category: 'DevOps/Cloud'},
    { name: 'CI/CD', imageId: 'skill-cicd', category: 'DevOps/Cloud'},
    { name: 'Render', imageId: 'skill-render', category: 'DevOps/Cloud'},
    { name: 'Power BI', imageId: 'skill-power-bi', category: 'Data Viz'},
    { name: 'Data Storytelling', imageId: 'skill-data-storytelling', category: 'Data Viz'},
    { name: 'Python', imageId: 'skill-python', category: 'Languages'},
    { name: 'JavaScript', imageId: 'skill-javascript', category: 'Languages'},
    { name: 'SQL', imageId: 'skill-sql', category: 'Languages'},
    { name: 'Git', imageId: 'skill-git', category: 'Tools'},
    { name: 'Jira', imageId: 'skill-jira', category: 'Tools'},
]
