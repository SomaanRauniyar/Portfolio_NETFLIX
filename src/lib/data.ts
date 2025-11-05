import type { Project, Experience } from './types';

export const projects: Project[] = [
  {
    id: 'proj-5',
    title: 'DataInsight Pro',
    description: `DataInsight Pro — Built for Intelligent Sales Analytics.\n\nProject Overview: An AI-driven analytics platform for seamless sales data exploration and interactive insight generation.\n\nKey Features:\n- Multi-format uploads: CSV, Excel, PDF\n- Smart parsing & chunking (LangChain)\n- Cohere embeddings with Pinecone vector storage\n- Groq LLM query pipeline for semantic Q&A and auto-generated visualization code\n- Custom visualization engine (Matplotlib/Seaborn)\n\nUsage Flow:\n1) Upload data (CSV/Excel/PDF)\n2) Automatic parsing and chunking\n3) Generate embeddings & store in Pinecone\n4) Ask questions or request plots\n5) LLM returns answers or Python viz code\n6) Visualize and explore insights interactively.`,
    imageId: 'project-datainsight-pro',
    githubUrl: 'https://github.com/SomaanRauniyar',
    liveUrl: 'https://frontend-latestversion2.onrender.com/#upload-data',
    tags: ['GenAI', 'Next.js', 'LLM', 'Vercel', 'Pinecone', 'RAG'],
  },
  {
    id: 'proj-6',
    title: 'GeoMed Health Analytics',
    description: 'Predictive Disease Outbreak Mapping using a hybrid of ML models (SVM/RF) and Google Maps API for real-time analysis.',
    imageId: 'project-geomad',
    githubUrl: 'https://github.com/SomaanRauniyar',
    liveUrl: '#',
    tags: ['Machine Learning', 'SVM', 'Random Forest', 'Google Maps API'],
  },
  {
    id: 'proj-2',
    title: 'TGBH: Ethical Proctoring',
    description: 'Top 5 Finalist (4700+). Privacy-preserving AI-based exam monitoring using Behavioral Analytics and Anomaly Detection.',
    imageId: 'project-hackathon-healthcare',
    githubUrl: 'https://github.com/SomaanRauniyar',
    presentationUrl: '#', // Add your PPT/Google Slides link here
    tags: ['Hackathon', 'Ethical AI', 'Anomaly Detection'],
  },
  {
    id: 'proj-3',
    title: 'HackRush 1.0: Horizon AI',
    description: '2nd Runner-up. Lung Disease Prediction via Locality-wise Time Series Model to analyze market trends.',
    imageId: 'project-customer-churn',
    githubUrl: 'https://github.com/SomaanRauniyar',
    liveUrl: '#',
    tags: ['Hackathon', 'Time Series', 'Predictive Modeling'],
  },
  {
    id: 'proj-7',
    title: 'Password Strength Analyzer & Enhancer',
    description: `Secure AI-driven Password Strength Analyzer providing real-time feedback and actionable insights. Includes chatbot guidance, gamified strong-password creation, vector-embedding similarity checks against RockYou, cryptographic hashing with salt/pepper, and Hashcat-based crack-time simulations. Features dashboards for strength distribution and common vulnerabilities. (Repository currently Private)`,
    imageId: 'project-password-analyzer',
    githubUrl: 'https://github.com/SomaanRauniyar/Password-strength-analyzer-and-enhancer',
    liveUrl: '#',
    tags: ['Security', 'AI', 'Embeddings', 'Hashcat', 'Cryptography', 'Dashboard', 'Private'],
  },
];

export const experiences: Experience[] = [
    {
        id: 'exp-srm',
        year: 2022,
        title: 'SRMIST B.Tech AI',
        keyMetric: '8.0+ CGPA',
        duration: 'September 2022 – June 2026',
        description: 'Embarking on a transformative journey in Artificial Intelligence at SRM Institute of Science and Technology, where cutting-edge research meets practical innovation. Maintaining academic excellence with a stellar **8.0+ CGPA** while diving deep into the realms of Deep Learning, Neural Networks, and Cloud Computing. This rigorous program has shaped my foundation in AI, from foundational algorithms to advanced machine learning models, preparing me for real-world challenges in the tech industry.',
        details: `**Academic Journey:** Embarking on a transformative 4-year journey (Sept 2022 – June 2026) pursuing a **B.Tech in Artificial Intelligence** at SRM Institute of Science and Technology. This prestigious program has been the cornerstone of my technical foundation, combining rigorous theoretical knowledge with hands-on practical experience.

**Academic Excellence:** Maintaining a **CGPA of 8.0+** throughout the program, demonstrating consistent dedication to excellence. The curriculum encompasses advanced topics in **Deep Learning**, **Neural Networks**, **Computer Vision**, **Natural Language Processing**, and **Cloud Computing**.

**Key Learning Areas:** 
- **Deep Learning & Neural Networks:** Mastered architectures from CNNs to Transformers, implementing projects from scratch
- **Data Structures & Algorithms:** Strong foundation in problem-solving and algorithmic thinking
- **Cloud Computing:** Hands-on experience with AWS, GCP, and containerization technologies
- **AI Ethics & Responsible AI:** Understanding the societal impact and ethical considerations of AI systems

This program has not just been about grades—it's been a journey of discovery, innovation, and building the skills that will shape the future of technology.`,
        imageId: 'exp-srm-university',
        color: 'green',
        links: [{ label: 'SRM University', url: 'https://www.srmist.edu.in/' }],
        media: [{ type: 'image', id: 'exp-srm-campus' }],
    },
    {
        id: 'exp-intel',
        year: 2024,
        title: 'Intel Unnati Workshop',
        keyMetric: 'AI - IOT WORKSHOP',
        duration: 'Jan 8-12, 2024',
        description: 'Immersive 5-day workshop at Intel Unnati Lab exploring the convergence of Artificial Intelligence and Internet of Things. Gained hands-on experience in building intelligent IoT systems, processing real-time sensor data, and deploying edge AI models. This transformative experience bridged the gap between theoretical knowledge and industry applications, working with cutting-edge Intel technologies and industry-standard IoT protocols.',
        details: `**Workshop Overview:** Successfully completed an intensive **AI - Internet of Things Workshop** at the prestigious Intel® Unnati Lab (January 8-12, 2024). This immersive experience provided deep insights into the intersection of artificial intelligence and Internet of Things technologies.

**Core Learning Objectives:**
- **IoT Architecture & Protocols:** Understanding MQTT, CoAP, and industry-standard communication protocols
- **AI Model Integration:** Deploying machine learning models on edge devices for real-time inference
- **Sensor Data Processing:** Processing and analyzing streaming data from IoT sensors using Python and embedded systems
- **Edge Computing:** Implementing edge AI solutions for low-latency, privacy-preserving applications
- **Intel Hardware & Tools:** Hands-on experience with Intel's IoT development kits and AI acceleration technologies

**Key Achievements:**
- Built end-to-end IoT systems with AI-powered decision-making capabilities
- Integrated **AI models with IoT data streams** for predictive analytics and anomaly detection
- Developed understanding of edge computing architectures and their real-world applications

This workshop transformed my perspective on how AI can be seamlessly integrated into IoT ecosystems, opening doors to innovative solutions in smart cities, healthcare, and industrial automation.`,
        imageId: 'exp-intel',
      color: 'green',
      media: [{ type: 'image', id: 'exp-intel-cert' }],
    },
    {
      id: 'exp-aerospanza',
      year: 2024,
      title: 'Aerospanza Hackathon',
      keyMetric: 'OPENCV & GENAI',
      duration: 'April 2024',
      description: 'Competed in the Aerospanza Hackathon, a high-intensity aerospace innovation challenge. Developed a cutting-edge solution combining computer vision and generative AI to revolutionize aircraft maintenance and Air Traffic Services. Built intelligent systems using YOLO object detection for real-time defect identification and a GenAI-powered conversational interface for ATS operations, showcasing the power of AI in aerospace safety and efficiency.',
      details: `**Hackathon Experience:** Participated in the **Aerospanza Hackathon** (April 2024), a premier aerospace innovation competition bringing together the brightest minds to solve critical challenges in aviation technology.

**Project Innovation:**
- **Aircraft Defect Detection System:** Leveraged **YOLO (You Only Look Once) models** via Roboflow for real-time aircraft defect detection. Implemented advanced computer vision techniques using **OpenCV** to process and analyze aircraft imagery, identifying structural anomalies, corrosion, and wear patterns with high precision.

- **GenAI-Powered ATS Assistant:** Developed a sophisticated **Generative AI Chatbot** widget designed specifically for Air Traffic Services (ATS) operations. This intelligent interface can handle complex queries about flight schedules, weather conditions, and airspace regulations, providing real-time assistance to air traffic controllers.

**Technical Stack:**
- **Computer Vision:** OpenCV for image preprocessing, augmentation, and feature extraction
- **Deep Learning:** YOLO v8 architecture fine-tuned on aerospace-specific datasets
- **Generative AI:** Large Language Models fine-tuned for aviation domain expertise
- **Roboflow:** Advanced dataset management and model training pipeline

**Impact & Learning:**
This hackathon pushed the boundaries of what's possible when combining computer vision with generative AI. The experience deepened my understanding of aerospace safety protocols, real-time system design, and the critical importance of AI reliability in high-stakes environments.`,
      imageId: 'exp-aerospanza',
      tags: ['OpenCV', 'YOLO Models', 'GenAI', 'Fine-tuning'],
      color: 'gold',
      media: [
        { type: 'image', id: 'exp-aerospanza-ui1' },
        { type: 'image', id: 'exp-aerospanza-award' }
      ],
      links: [
        { label: 'Live App', url: 'https://aerosense-d29o.onrender.com/' },
        { label: 'Requirements Doc', url: '/experience/aerospanza/New Microsoft Word Document (4).docx' }
      ],
  },
    {
        id: 'exp-hackrush',
        year: 2024,
        title: 'HackRush 1.0 Win',
        keyMetric: '2ND RUNNER-UP',
        duration: 'Sept 30-Oct 1, 2024',
        description: 'Achieved 2nd Runner-up position in HackRush 1.0 with Horizon AI—an innovative healthcare analytics platform. Developed a sophisticated Locality-wise Time Series Model that predicts lung disease outbreaks by analyzing correlations between disease incidence patterns and pharmaceutical sales trends. This groundbreaking approach demonstrates how predictive analytics can transform public health monitoring and resource allocation, potentially saving lives through early intervention strategies.',
        details: `**Competition Achievement:** Secured **2nd Runner-up** position in the Healthcare Functionalities track at **HackRush 1.0** (September 30 - October 1, 2024), a prestigious hackathon organized by Qwiklabs Developer Club at SRM Institute of Science and Technology.

**Project: Horizon AI - Lung Disease Prediction System**

**Innovation & Approach:**
- **Locality-wise Time Series Analysis:** Developed a novel **Locality-wise Time Series Model** that maps disease count patterns against medicine sales trends across different geographical regions. This unique approach enables predictive insights into potential disease outbreaks by analyzing pharmaceutical market dynamics.

- **Data-Driven Healthcare:** The model processes historical data to identify correlations between disease incidence and medication sales, providing early warning signals for public health authorities. By understanding regional variations, the system can predict disease trends with remarkable accuracy.

**Technical Implementation:**
- **Time Series Forecasting:** Implemented advanced ARIMA and LSTM models for temporal pattern recognition
- **Geospatial Analysis:** Integrated location-based data processing to enable locality-specific predictions
- **Predictive Modeling:** Built ensemble models combining statistical methods with machine learning approaches
- **Data Integration:** Seamlessly integrated multiple data sources including healthcare records and pharmaceutical sales data

**Impact & Recognition:**
This achievement not only demonstrates technical excellence but also showcases the potential of AI in revolutionizing public health. The recognition as 2nd Runner-up validates the innovation and practical utility of the solution, highlighting how data science can create meaningful impact in healthcare.`,
        imageId: 'exp-hackathon',
        tags: ['Time Series Analysis', 'Predictive Modeling', 'Python'],
        color: 'gold',
      media: [{ type: 'image', id: 'exp-hackrush-cert' }],
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/SomaanRauniyar/HackRush_TimeSeries' },
        { label: 'HackRush Document (PDF)', url: '/experience/hackrush/HOTSPURS (1).pdf' }
      ],
    },
    {
      id: 'exp-quant',
      year: 2024,
      title: 'Exploring Quantitative Tech',
      keyMetric: 'QUANTITATIVE TECHNIQUES',
      duration: 'July 22-26, 2024',
      description: 'Attended an intensive 5-day workshop on Quantitative Techniques for Data Science Research, organized by the Department of Computational Intelligence at SRM Institute. Explored advanced statistical methods, econometric modeling, and quantitative research methodologies that bridge the gap between qualitative insights and quantitative rigor. This workshop equipped me with sophisticated analytical tools to extract deeper meaning from data and validate research hypotheses through robust statistical frameworks.',
      details: `**Workshop Overview:** Participated in a comprehensive five-day workshop on **Exploring Quantitative Techniques for Enriching Qualitative Insights in Data Science Research** (July 22-26, 2024), organized by the Department of Computational Intelligence, School of Computing, SRM Institute of Science and Technology.

**Learning Objectives:**
- **Advanced Statistical Methods:** Mastered regression analysis, hypothesis testing, and multivariate statistical techniques
- **Econometric Modeling:** Explored time series econometrics and panel data analysis for longitudinal studies
- **Quantitative Research Design:** Learned to design rigorous quantitative studies with proper experimental controls
- **Data Validation Techniques:** Gained expertise in validating qualitative insights through quantitative evidence

**Key Topics Covered:**
- Statistical inference and confidence intervals
- Regression analysis and model diagnostics
- Factor analysis and principal component analysis
- Causal inference and experimental design
- Survey methodology and sampling techniques
- Meta-analysis and systematic reviews

**Practical Applications:**
The workshop provided hands-on experience with real-world datasets, teaching how to apply quantitative techniques to validate qualitative observations. This interdisciplinary approach has been invaluable in my research, enabling me to combine the depth of qualitative insights with the rigor of quantitative validation.

**Impact:**
This experience transformed my approach to data science research, emphasizing the importance of methodological rigor and statistical validation in drawing meaningful conclusions from data.`,
      imageId: 'exp-quant-tech',
      color: 'green',
      media: [{ type: 'image', id: 'exp-quant-cert' }],
    },
    {
        id: 'exp-tgbh',
        year: 2025,
        title: 'TGBH Finalist',
        keyMetric: 'TOP 5 FINALIST (4700+)',
        duration: 'March 15th - 16th, 2025',
        description: 'Emerging as a Top 5 Finalist among 4700+ participants at The Great Bengaluru Hackathon (TGBH), one of India\'s most prestigious hackathons. Secured 1st place in track at RVCE and recognition among the Top 27 overall participants. Developed a revolutionary Non-Invasive Proctoring System that redefines online exam monitoring through privacy-preserving AI, behavioral analytics, and ethical AI principles. This achievement represents the pinnacle of innovation, combining technical excellence with ethical considerations in AI development.',
        details: `**Historic Achievement:** Secured **Top 5 Finalist** position at **The Great Bengaluru Hackathon (TGBH)** at PES University, competing against **4700+ participants**—one of the largest hackathons in India. This achievement places me among the elite innovators in the country's tech ecosystem.

**Recognition & Rankings:**
- **Top 5 Finalist** overall (among 4700+ participants)
- **Top 27 participants** recognized for exceptional innovation
- **1st Place in Track** at RVCE (R.V. College of Engineering)
- Selected for the final presentation round at PES University

**Project: Non-Invasive Proctoring System**

**Innovation & Impact:**
Developed a revolutionary **Non-Invasive Proctoring System**—a **privacy-preserving AI solution** that addresses the critical need for secure online examination monitoring while respecting student privacy and aligning with government regulations.

**Technical Excellence:**
- **Behavioral Analytics:** Advanced machine learning models analyze user behavior patterns to detect anomalies without invasive monitoring
- **Anomaly Detection:** Sophisticated algorithms identify suspicious activities through pattern recognition and statistical analysis
- **Ethical AI Framework:** Designed with privacy-first principles, ensuring student data protection and compliance with data privacy regulations
- **Real-time Monitoring:** Low-latency system capable of processing behavioral data in real-time during examinations

**Key Features:**
- No camera or microphone surveillance—respects privacy while maintaining security
- Behavioral pattern analysis using machine learning
- Automated flagging system for suspicious activities
- Comprehensive analytics dashboard for administrators
- GDPR and data protection compliant architecture

**Impact & Significance:**
This achievement represents more than just a hackathon win—it's a validation of my ability to create solutions that balance technical innovation with ethical considerations. The project addresses a real-world problem in education technology, demonstrating how AI can enhance security without compromising privacy. The recognition from industry leaders and judges at TGBH underscores the practical value and innovation of the solution.`,
        imageId: 'exp-tgbh-team',
        tags: ['Behavioral Analytics', 'Anomaly Detection', 'Ethical AI'],
        color: 'gold',
        media: [
          { type: 'image', id: 'exp-tgbh-team' },
          { type: 'image', id: 'exp-tgbh-top27' },
          { type: 'image', id: 'exp-tgbh-photo-1' },
          { type: 'image', id: 'exp-tgbh-photo-2' },
          { type: 'image', id: 'exp-tgbh-photo-3' },
          { type: 'image', id: 'exp-tgbh-photo-4' },
          { type: 'image', id: 'exp-tgbh-photo-5' },
          { type: 'image', id: 'exp-tgbh-photo-6' },
          { type: 'image', id: 'exp-tgbh-photo-7' },
          { type: 'image', id: 'exp-tgbh-photo-8' },
          { type: 'image', id: 'exp-tgbh-photo-9' },
          { type: 'image', id: 'exp-tgbh-photo-10' }
        ],
        links: [
            { label: 'Presentation Slides', url: '#' }, // Add your PPT/Google Slides link here
            // You can add more links like: { label: 'Demo Video', url: 'https://...' }
        ],
    },
    {
        id: 'exp-hdfc',
        year: 2025,
        title: 'HDFC Life Internship',
        keyMetric: '12X CONVERSION LIFT',
        duration: 'June 30th - July 30th, 2025',
        description: 'Data Science Intern at HDFC Life Insurance, where data-driven insights transformed business outcomes. Led a groundbreaking project that identified a golden client segment with 100% conversion rate, resulting in a remarkable 12x conversion lift. This discovery contributed to 22% of total policy sales, demonstrating the power of advanced analytics and machine learning in driving business growth. Successfully deployed production-ready models on enterprise infrastructure.',
        details: `**Professional Experience:** Served as **Data Science Intern** at **HDFC Life Insurance Company** (June 30th to July 30th, 2025), working within the Data Labs department on a mission-critical project to improve new business sales effectiveness.

**Project Impact:**
- **Golden Segment Discovery:** Identified a highly profitable client segment with **100% conversion rate** through advanced data analysis and machine learning
- **Business Transformation:** This discovery drove **22% of total policy sales**, representing a **12x conversion lift** compared to baseline performance
- **Revenue Impact:** The identified segment generated substantial revenue growth, directly contributing to the company's bottom line

**Technical Implementation:**
- **Advanced Analytics:** Conducted comprehensive data analysis using Python, SQL, and statistical modeling techniques
- **Feature Engineering:** Created sophisticated feature sets from raw customer data, identifying patterns that drive conversion
- **Machine Learning Models:** Developed and validated predictive models using ensemble methods and advanced algorithms
- **Production Deployment:** Successfully deployed leads and models across enterprise infrastructure:
  - **Citrix:** Virtualized desktop environment for secure data access
  - **AWS EC2:** Cloud-based infrastructure for scalable model deployment and processing

**Key Skills Demonstrated:**
- End-to-end data science pipeline from data collection to deployment
- Business acumen in translating technical insights to business value
- Collaboration with cross-functional teams including sales, marketing, and IT
- Production-grade model deployment in enterprise environments

**Learning & Growth:**
This internship provided invaluable experience in applying data science to real-world business problems. Working with India's leading insurance company, I learned how advanced analytics can directly impact business outcomes, transforming how companies identify opportunities and optimize operations. The experience of deploying models to production taught me the importance of scalability, reliability, and integration with existing enterprise systems.`,
        imageId: 'exp-hdfc',
        tags: ['Data Analysis', 'Feature Engineering', 'AWS', 'Citrix'],
        color: 'blue',
      media: [
        { type: 'image', id: 'exp-hdfc-letter' },
        { type: 'image', id: 'exp-hdfc-photo-1' },
        { type: 'image', id: 'exp-hdfc-photo-2' },
        { type: 'image', id: 'exp-hdfc-photo-3' },
        { type: 'image', id: 'exp-hdfc-photo-4' },
        { type: 'image', id: 'exp-hdfc-photo-5' },
        { type: 'image', id: 'exp-hdfc-photo-6' },
        { type: 'image', id: 'exp-hdfc-photo-7' }
      ],
    },
];
