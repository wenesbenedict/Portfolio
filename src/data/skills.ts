export type ArsenalDomainId = 'frontend' | 'backend' | 'ai-ml'
export type SkillStage = 'learning' | 'planned'

export interface ArsenalDomain {
  id: ArsenalDomainId
  index: string
  label: string
}

export interface TechItem {
  id: string
  name: string
  domain: ArsenalDomainId
  description: string
  stage?: SkillStage
}

export const arsenalDomains: ArsenalDomain[] = [
  { id: 'frontend', index: '01', label: 'Frontend' },
  { id: 'backend', index: '02', label: 'Backend' },
  { id: 'ai-ml', index: '03', label: 'AI & Machine Learning' },
]

export const techItems: TechItem[] = [
  // Frontend
  {
    id: 'react',
    name: 'React',
    domain: 'frontend',
    description: 'Builds component-based interfaces and interactive application views.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    domain: 'frontend',
    description: 'Drives browser-side application logic and interactive behavior.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    domain: 'frontend',
    description: 'Adds static types to JavaScript application code.',
    stage: 'learning',
  },
  {
    id: 'html5',
    name: 'HTML5',
    domain: 'frontend',
    description: 'Structures browser documents and application entry points.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    domain: 'frontend',
    description: 'Styles responsive layouts and interface components.',
  },
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    domain: 'frontend',
    description: 'Uses utility classes to compose responsive interface styles.',
  },
  {
    id: 'vite',
    name: 'Vite',
    domain: 'frontend',
    description: 'Provides the frontend development server and production build tooling.',
  },

  // Backend
  {
    id: 'fastapi',
    name: 'FastAPI',
    domain: 'backend',
    description: 'Builds Python API routes and request handling.',
    stage: 'learning',
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    domain: 'backend',
    description: 'Connects application clients and services through HTTP endpoints.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    domain: 'backend',
    description: 'Runs JavaScript services and server-side application logic.',
  },
  {
    id: 'express',
    name: 'Express.js',
    domain: 'backend',
    description: 'Defines Node.js routes and middleware for web APIs.',
  },
  {
    id: 'sql-postgresql',
    name: 'SQL / PostgreSQL',
    domain: 'backend',
    description: 'Models relational data and queries it through PostgreSQL.',
    stage: 'learning',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    domain: 'backend',
    description: 'Stores application records as documents in a NoSQL database.',
  },
  {
    id: 'git',
    name: 'Git',
    domain: 'backend',
    description: 'Tracks source changes and supports collaborative development workflows.',
  },
  {
    id: 'github',
    name: 'GitHub',
    domain: 'backend',
    description: 'Hosts code repositories and supports collaboration around changes.',
  },
  {
    id: 'docker',
    name: 'Docker',
    domain: 'backend',
    description: 'Planned learning in containerized development and deployment.',
    stage: 'planned',
  },
  {
    id: 'linux',
    name: 'Linux',
    domain: 'backend',
    description: 'Planned learning in command-line and server environments.',
    stage: 'planned',
  },
  {
    id: 'aws',
    name: 'AWS',
    domain: 'backend',
    description: 'Planned learning in cloud infrastructure and deployment.',
    stage: 'planned',
  },
  {
    id: 'vs-code',
    name: 'VS Code',
    domain: 'backend',
    description: 'Code editor used in the development workflow.',
  },
  {
    id: 'jupyter-notebook',
    name: 'Jupyter Notebook',
    domain: 'backend',
    description: 'Interactive notebook environment for Python exploration.',
  },

  // AI & Machine Learning, including computer vision and generative AI
  {
    id: 'python',
    name: 'Python',
    domain: 'ai-ml',
    description: 'Used for backend services, data workflows, and computer-vision inference.',
  },
  {
    id: 'numpy',
    name: 'NumPy',
    domain: 'ai-ml',
    description: 'Supports numerical operations and feature calculations.',
    stage: 'learning',
  },
  {
    id: 'pandas',
    name: 'Pandas',
    domain: 'ai-ml',
    description: 'Organizes and transforms tabular and time-series data.',
    stage: 'learning',
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    domain: 'ai-ml',
    description: 'Tools for fitting and evaluating classical machine-learning models.',
    stage: 'learning',
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    domain: 'ai-ml',
    description: 'Planned learning in deep-learning model development and inference.',
    stage: 'planned',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    domain: 'ai-ml',
    description: 'Developing understanding of model-based prediction and inference.',
    stage: 'learning',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    domain: 'ai-ml',
    description: 'Developing understanding of neural-network inference and applications.',
    stage: 'learning',
  },
  {
    id: 'opencv',
    name: 'OpenCV',
    domain: 'ai-ml',
    description: 'Reads and processes video frames for VisionGuard AI.',
  },
  {
    id: 'yolo',
    name: 'YOLO',
    domain: 'ai-ml',
    description: 'Detects people and PPE in VisionGuard AI video frames.',
  },
  {
    id: 'object-detection',
    name: 'Object Detection',
    domain: 'ai-ml',
    description: 'Identifies people and PPE items in VisionGuard AI.',
  },
  {
    id: 'object-tracking',
    name: 'Object Tracking',
    domain: 'ai-ml',
    description: 'Tracks people across video frames with ByteTrack in VisionGuard AI.',
  },
  {
    id: 'image-processing',
    name: 'Image Processing',
    domain: 'ai-ml',
    description: 'Samples video frames and produces incident snapshots with OpenCV.',
  },
  {
    id: 'generative-ai',
    name: 'Generative AI',
    domain: 'ai-ml',
    description: 'Currently learning generative workflows through incident summarization.',
    stage: 'learning',
  },
  {
    id: 'llm-integration',
    name: 'LLM Integration',
    domain: 'ai-ml',
    description: 'Currently learning to connect application context to language models.',
    stage: 'learning',
  },
  {
    id: 'rag',
    name: 'RAG',
    domain: 'ai-ml',
    description: 'Planned learning in grounding model responses with retrieved information.',
    stage: 'planned',
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    domain: 'ai-ml',
    description: 'Planned learning in systems that coordinate multi-step tasks.',
    stage: 'planned',
  },
  {
    id: 'vector-databases',
    name: 'Vector Databases',
    domain: 'ai-ml',
    description: 'Planned learning in embedding storage and similarity search.',
    stage: 'planned',
  },
  {
    id: 'langchain',
    name: 'LangChain',
    domain: 'ai-ml',
    description: 'Planned exploration of orchestration tools for LLM applications.',
    stage: 'planned',
  },
]
