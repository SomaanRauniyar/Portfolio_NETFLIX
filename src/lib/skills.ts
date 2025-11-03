import type { LucideIcon } from 'lucide-react';

export interface Skill {
    name: string;
    imageId: string;
    category: 'AI/ML' | 'DevOps/Cloud' | 'Data Viz' | 'Languages' | 'Tools';
    description: string;
}

export const skills: Skill[] = [
    { name: 'Scikit-learn', imageId: 'skill-scikit-learn', category: 'AI/ML', description: 'Proficient in using Scikit-learn for classical machine learning tasks, including classification, regression, and clustering.'},
    { name: 'TensorFlow', imageId: 'skill-tensorflow', category: 'AI/ML', description: 'Experienced in building and training deep learning models for complex tasks like image recognition using TensorFlow.'},
    { name: 'PyTorch', imageId: 'skill-pytorch', category: 'AI/ML', description: 'Skilled in developing custom neural network architectures and dynamic graphs for research and production with PyTorch.'},
    { name: 'Deep Learning', imageId: 'skill-deep-learning', category: 'AI/ML', description: 'Solid understanding of foundational concepts like CNNs, RNNs, and Transformers to solve complex problems.'},
    { name: 'NLP', imageId: 'skill-nlp', category: 'AI/ML', description: 'Building models that understand and generate human language for tasks like sentiment analysis and text summarization.'},
    { name: 'Langchain', imageId: 'skill-langchain', category: 'AI/ML', description: 'Developing LLM-powered applications by chaining together models, data sources, and actions.'},
    { name: 'Gemini AI', imageId: 'skill-gemini-ai', category: 'AI/ML', description: 'Leveraging Google\'s powerful Gemini models for advanced multimodal understanding and generation.'},
    { name: 'RAG', imageId: 'skill-rag', category: 'AI/ML', description: 'Implementing Retrieval-Augmented Generation to ground LLMs in external knowledge sources for more accurate responses.'},
    { name: 'Prompt Engineering', imageId: 'skill-prompt-eng', category: 'AI/ML', description: 'Crafting precise and effective prompts to elicit the best possible performance from large language models.'},
    { name: 'Groq', imageId: 'skill-groq', category: 'AI/ML', description: 'Utilizing Groq\'s LPU Inference Engine for high-speed, low-latency execution of language models.'},
    { name: 'Cohere', imageId: 'skill-cohere', category: 'AI/ML', description: 'Using Cohere\'s platform to build and deploy NLP models for enterprise-grade applications like search and text generation.'},
    { name: 'Docker', imageId: 'skill-docker', category: 'DevOps/Cloud', description: 'Containerizing applications with Docker to ensure consistent, portable, and scalable deployments.'},
    { name: 'Kubernetes', imageId: 'skill-kubernetes', category: 'DevOps/Cloud', description: 'Orchestrating containerized applications at scale for automated deployment, scaling, and management.'},
    { name: 'AWS', imageId: 'skill-aws', category: 'DevOps/Cloud', description: 'Deploying and managing scalable, fault-tolerant systems using services like EC2, S3, and Lambda.'},
    { name: 'GCP', imageId: 'skill-gcp', category: 'DevOps/Cloud', description: 'Building on Google\'s infrastructure for high-performance computing, data analytics, and machine learning.'},
    { name: 'Citrix', imageId: 'skill-citrix', category: 'DevOps/Cloud', description: 'Experience with Citrix environments for secure application and lead deployment in enterprise settings.'},
    { name: 'CI/CD', imageId: 'skill-cicd', category: 'DevOps/Cloud', description: 'Automating software delivery pipelines to enable faster and more reliable releases.'},
    { name: 'Render', imageId: 'skill-render', category: 'DevOps/Cloud', description: 'Deploying web applications and services with auto-scaling and managed infrastructure on Render.'},
    { name: 'Power BI', imageId: 'skill-power-bi', category: 'Data Viz', description: 'Creating interactive dashboards and reports to transform complex data into actionable business insights.'},
    { name: 'Data Storytelling', imageId: 'skill-data-storytelling', category: 'Data Viz', description: 'Crafting compelling narratives from data to communicate findings and influence decision-making.'},
    { name: 'Python', imageId: 'skill-python', category: 'Languages', description: 'My primary language for data analysis, machine learning, and scripting, using libraries like Pandas, NumPy, and more.'},
    { name: 'JavaScript', imageId: 'skill-javascript', category: 'Languages', description: 'Building interactive and dynamic front-end experiences for web applications with modern frameworks.'},
    { name: 'SQL', imageId: 'skill-sql', category: 'Languages', description: 'Writing complex queries to extract, manipulate, and analyze data from relational databases.'},
    { name: 'Git', imageId: 'skill-git', category: 'Tools', description: 'Using Git for version control to manage code history and collaborate effectively with teams.'},
    { name: 'Jira', imageId: 'skill-jira', category: 'Tools', description: 'Managing projects and tracking tasks within an Agile development workflow using Jira.'},
]
