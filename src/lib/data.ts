import type { Project, Experience } from './types';

export const projects: Project[] = [
  {
    id: 'proj-5',
    title: 'DataInsight Pro',
    description: 'An LLM-powered business analyst for summarizing public datasets. Previously a standalone page, now integrated here.',
    imageId: 'project-datainsight-pro',
    githubUrl: 'https://github.com/SomaanRauniyar',
    liveUrl: 'https://frontend-latestversion2.onrender.com/#upload-data',
    tags: ['GenAI', 'Next.js', 'LLM', 'Vercel'],
  },
  {
    id: 'proj-1',
    title: 'Predictive Analytics Dashboard',
    description: 'An interactive dashboard for visualizing sales data and predicting future trends using time-series forecasting models.',
    imageId: 'project-analytics-dashboard',
    githubUrl: 'https://github.com/SomaanRauniyar',
    liveUrl: '#',
    tags: ['Python', 'scikit-learn', 'Streamlit', 'Pandas'],
  },
  {
    id: 'proj-2',
    title: 'AI for Healthcare Hackathon',
    description: 'Developed a deep learning model to detect early-stage pneumonia from chest X-ray images. Achieved 95% accuracy and won 2nd place.',
    imageId: 'project-hackathon-healthcare',
    githubUrl: 'https://github.com/SomaanRauniyar',
    tags: ['TensorFlow', 'Keras', 'CNN', 'Medical Imaging'],
  },
  {
    id: 'proj-3',
    title: 'Customer Churn Prediction',
    description: 'A machine learning pipeline to predict customer churn for a telecom company, enabling proactive retention strategies.',
    imageId: 'project-customer-churn',
    githubUrl: 'https://github.com/SomaanRauniyar',
    liveUrl: '#',
    tags: ['Machine Learning', 'XGBoost', 'FastAPI', 'Docker'],
  },
  {
    id: 'proj-4',
    title: 'Sentiment Analysis API',
    description: 'Built and deployed a REST API for real-time sentiment analysis of text data, using a fine-tuned BERT model.',
    imageId: 'project-sentiment-api',
    githubUrl: 'https://github.com/SomaanRauniyar',
    tags: ['NLP', 'Hugging Face', 'BERT', 'Cloud Run'],
  },
];

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    year: 2022,
    title: 'Began B.Tech at SRM University',
    duration: '2022 - Present',
    description: 'Embarked on my undergraduate journey in Computer Science with a specialization in Big Data Analytics.',
    details: 'My academic career began at SRM Institute of Science and Technology, one of India\'s top-ranked engineering universities. I chose a path that blends core computer science principles with the emerging field of data analytics, setting the stage for a career in data science.',
    imageId: 'exp-srm-university',
    links: [
      { label: 'SRM University', url: 'https://www.srmist.edu.in/' },
    ],
    media: [{ type: 'image', id: 'exp-srm-campus' }],
  },
  {
    id: 'exp-2',
    year: 2022,
    title: 'First Hackathon: "HackSRM"',
    duration: 'October 2022',
    description: 'Participated in my first major hackathon, diving headfirst into collaborative problem-solving and rapid prototyping.',
    details: 'At HackSRM, my team and I developed a "smart" note-taking application that used NLP to automatically summarize and categorize lecture content. This was my first real taste of applying data science concepts under pressure and sparked my passion for building practical AI tools. While we didn\'t win, the experience was invaluable.',
    imageId: 'exp-hackathon',
    links: [
      { label: 'Project GitHub', url: 'https://github.com/SomaanRauniyar' },
    ],
    media: [{ type: 'image', id: 'exp-hackathon-team' }],
  },
  {
    id: 'exp-3',
    year: 2023,
    title: 'Data Science Intern at TechCorp',
    duration: 'Summer 2023',
    description: 'Gained hands-on industry experience working on real-world data challenges and contributing to a production machine learning system.',
    details: 'As an intern at TechCorp, I was part of the customer analytics team. My primary project involved improving the accuracy of their recommendation engine. I was responsible for feature engineering, model experimentation, and A/B testing analysis. This role taught me the importance of data quality, model validation, and the end-to-end machine learning lifecycle in a corporate environment. I presented my findings to senior leadership at the end of my internship, and my feature improvements were integrated into the production model.',
    imageId: 'exp-internship',
    links: [
      { label: 'Certificate of Internship', url: '#' },
    ],
    media: [{ type: 'image', id: 'exp-internship-desk' }],
  },
  {
    id: 'exp-4',
    year: 2024,
    title: 'Lead Developer, University AI Club',
    duration: '2024 - Present',
    description: 'Took on a leadership role to mentor junior members and lead development on club-wide data science projects.',
    details: 'As the lead developer for the SRM AI Club, I organize workshops on topics like "Intro to Pandas" and "Building Your First Neural Network." I also spearhead our flagship project: an open-source library for simplifying data visualization in Python. This leadership position has honed my technical communication, project management, and mentoring skills.',
    imageId: 'exp-ai-club',
    links: [
      { label: 'AI Club Website', url: '#' },
      { label: 'DataViz Library GitHub', url: 'https://github.com/SomaanRauniyar' },
    ],
    media: [{ type: 'image', id: 'exp-ai-club-workshop' }],
  },
];
