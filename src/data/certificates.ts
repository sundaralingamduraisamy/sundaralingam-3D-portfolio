export type CertificateCategory = 
  | 'National Achievements'
  | 'Industry Certifications' 
  | 'AI Certifications' 
  | 'Academic Certifications' 
  | 'Workshops' 
  | 'Sports';

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: CertificateCategory;
  tier: 1 | 2; // Tier 1: Large Cards, Tier 2: Compact List
  featured: boolean; // For Hero section or top billing
  skills: string[];
  imagePath: string;
  description: string;
  gallery?: string[];
}

export const certificatesData: Certificate[] = [
  // ----------------------------------------------------
  // TIER 1: The Bento (Featured & High Impact)
  // ----------------------------------------------------
  {
    id: 'vishwakarma-awards',
    title: 'Vishwakarma Awards - Top 6 Finalist',
    organization: 'IIT Hyderabad / AICTE',
    date: '2024',
    category: 'National Achievements',
    tier: 1,
    featured: true,
    skills: ['Engineering Innovation', 'Smart Mobility', 'Problem Solving'],
    imagePath: 'assets/certificates/academic/viswakarma Certificate.png.jpg',
    description: 'Recognized among top national innovators as a Top 6 Finalist for Engineering Innovation (Smart Mobility).'
  },
  {
    id: 'nptel-cloud',
    title: 'Cloud Computing (Elite)',
    organization: 'NPTEL / IIT Kharagpur',
    date: '2024',
    category: 'Industry Certifications',
    tier: 1,
    featured: false,
    skills: ['Cloud Computing', 'Infrastructure', 'Distributed Systems'],
    imagePath: 'assets/certificates/academic/NPTEL___Cloud_Computing.jpg',
    description: '12-Week comprehensive course on Cloud Computing architectures and platforms. Secured Elite certification (71%).'
  },
  {
    id: 'intl-conference',
    title: '2nd International Conference Presenter',
    organization: 'London American City College, UAE',
    date: '2024',
    category: 'National Achievements',
    tier: 1,
    featured: false,
    skills: ['Research', 'Professional Development', 'Networking'],
    imagePath: 'assets/certificates/academic/Mr.D.SUNDARALIMGAM_conferences_.jpg',
    description: 'Represented institution at an international professional development and research conference in Singapore/UAE.'
  },
  {
    id: 'anthropic-agentic-ai',
    title: 'Advanced AI Agentic Workflows',
    organization: 'Anthropic',
    date: '2026',
    category: 'AI Certifications',
    tier: 1,
    featured: false,
    skills: ['Claude Code', 'Subagents', 'Human-AI Collaboration', 'Agent Skills'],
    imagePath: 'assets/certificates/academic/Claud_Agent_Action_.jpg',
    gallery: [
      'assets/certificates/academic/Claud_Agent_Action_.jpg',
      'assets/certificates/academic/Claud_Agent_Subagents.jpg',
      'assets/certificates/academic/Claud_Agent_Cowork.jpg',
      'assets/certificates/academic/Claud_Agent_Skills.jpg'
    ],
    description: 'Mastery of advanced Anthropic AI workflows, including multi-agent orchestration, custom tool calling, and Claude Code integration.'
  },
  
  // ----------------------------------------------------
  // TIER 2: The Vault (Compact List)
  // ----------------------------------------------------
  {
    id: 'agentic-ai-workshop',
    title: 'Prompt Engineering & AI Agent Intro',
    organization: 'Capabl x CSI',
    date: '2025',
    category: 'Workshops',
    tier: 2,
    featured: false,
    skills: ['Prompt Engineering', 'Generative AI'],
    imagePath: 'assets/certificates/academic/Agentic_AI_Certificate.jpg',
    description: 'Participation in an intensive workshop focusing on industrial AI applications and prompt engineering.'
  },
  {
    id: 'sports-southzone',
    title: 'State Level South Zone Games - 1st Winner',
    organization: 'School Games Sports Development Foundation',
    date: 'June 2023',
    category: 'Sports',
    tier: 2,
    featured: false,
    skills: ['Handball', 'Leadership', 'Teamwork'],
    imagePath: 'assets/certificates/sports/South Zone nationals Handball certificate.jpeg',
    description: 'Secured 1st Winner position in Open (Men) category for Handball at the State Level South Zone Games.'
  },
  {
    id: 'sports-state',
    title: '20th Junior Boys State Handball Championship',
    organization: 'Tamilnadu Handball Association',
    date: 'Dec 2023',
    category: 'Sports',
    tier: 2,
    featured: false,
    skills: ['Handball', 'Athletics', 'Endurance'],
    imagePath: 'assets/certificates/sports/State Handball certificate.jpeg',
    description: 'Participated representing Erode District in the 20th Junior Boys State Handball Championship.'
  }
];
