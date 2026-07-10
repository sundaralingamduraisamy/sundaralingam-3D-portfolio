export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  date: string;
  logo: string;
  overview: string;
  majorProjects: string[];
  architecture: string;
  metrics: string[];
  businessImpact: string;
  technologies: string[];
  skillsDeveloped: string[];
  certificate?: string;
}

export const experiences: Experience[] = [
  {
    id: 'centillion',
    role: 'AI Engineering Intern',
    company: 'Centillion Labs',
    location: 'Bengaluru, Karnataka',
    date: 'Sep 2025 – May 2026',
    logo: 'assets/companies/Centillion labs logo.png.webp',
    overview: 'Led the development of production-grade AI systems, focusing on multi-agent RAG pipelines, LLM safety guardrails, and scalable microservices.',
    majorProjects: [
      'Automotive Vision Systems', 
      'RFQ Automation Platform', 
      'Dependency Graph Analysis', 
      'LLM Safety Framework'
    ],
    architecture: 'Built FastAPI-based AI microservices handling 10k+ daily requests. Integrated LangChain, LangGraph, and pgvector for multi-step agentic document retrieval, and implemented multi-provider LLM routing (Groq, OpenAI, Anthropic).',
    metrics: [
      'Reduced document processing time by 60% across 50,000+ files',
      'Blocked 99.8% of adversarial prompt injections',
      'Achieved 95%+ response accuracy with sub-second latency',
      'Supported 10,000+ daily API requests'
    ],
    businessImpact: 'Dramatically accelerated enterprise document retrieval and ensured robust AI safety compliance, enabling secure and rapid access to critical automotive data.',
    technologies: ['FastAPI', 'LangChain', 'LangGraph', 'pgvector', 'Groq', 'OpenAI', 'Anthropic API', 'Python'],
    skillsDeveloped: ['System Architecture', 'AI Safety', 'Multi-Agent Workflows', 'Prompt Engineering'],
    certificate: 'assets/certificates/internship/Centillion Labs certificate.jpeg'
  },
  {
    id: 'lychee',
    role: 'AI Engineering Intern (Remote)',
    company: 'Lychee Labs',
    location: 'London, UK',
    date: 'Dec 2025 | 3 Weeks',
    logo: 'assets/companies/lychee labs logo .png.webp',
    overview: 'Collaborated with a London-based AI team on remote NLP and LLM integration tasks, specializing in prompt optimization and token efficiency.',
    majorProjects: ['LLM Prompt Optimization', 'Agent Workflow API'],
    architecture: 'Developed and optimized REST API integrations using Python and FastAPI to support complex AI agent workflows and data retrieval.',
    metrics: [
      'Reduced LLM token consumption by 30%',
      'Improved data retrieval speed by 40%'
    ],
    businessImpact: 'Optimized LLM outputs for production use cases, significantly reducing operational token costs and improving overall system latency for the startup.',
    technologies: ['Python', 'FastAPI', 'NLP', 'LLM Integration'],
    skillsDeveloped: ['Prompt Optimization', 'API Design', 'Remote Collaboration', 'Token Economics'],
    certificate: 'assets/certificates/internship/lychee labs certificate.jpeg'
  },
  {
    id: 'lst',
    role: 'Full Stack Intern',
    company: 'LST Technologies Pvt Ltd',
    location: 'Coimbatore, Tamil Nadu',
    date: 'Aug 2025',
    logo: 'assets/companies/LST logo.webp',
    overview: 'Developed full-stack web features and optimized client-facing product modules in a fast-paced agile environment.',
    majorProjects: ['Client-Facing Web Portal'],
    architecture: 'Implemented robust REST API endpoints using FastAPI on the backend and highly responsive UI components using React on the frontend.',
    metrics: [
      'Supported 500+ daily active users',
      'Improved page load times by 25%'
    ],
    businessImpact: 'Enhanced user experience and platform responsiveness for a core client product, directly improving user retention and workflow efficiency.',
    technologies: ['React', 'FastAPI', 'TypeScript', 'Git'],
    skillsDeveloped: ['Full-Stack Development', 'Agile Workflows', 'Version Control', 'Performance Optimization'],
    certificate: 'assets/certificates/internship/lst technology certificate.jpeg'
  }
];
