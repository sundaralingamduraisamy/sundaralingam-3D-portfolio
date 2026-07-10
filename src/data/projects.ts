export interface ProjectCaseStudyDetails {
  problemStatement: string;
  whyItMatters: string;
  systemArchitecture: string;
  myResponsibilities: string[];
  engineeringChallenges: string[];
  technicalDecisions: { decision: string; rationale: string; }[];
  aiPipeline?: string;
  backendArchitecture?: string;
  apiDesign?: string;
  databaseDesign?: string;
  deploymentArchitecture?: string;
  performanceOptimizations?: string[];
  metricsResults: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
  heroImage?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  date: string;
  repoUrl: string;
  demoUrl?: string;
  platform: 'github' | 'gitlab';
  lang: 'python' | 'js' | 'ts' | 'java';
  featured: boolean;
  techStack: string[];
  challenges?: string;
  lessons?: string;
  caseStudy?: ProjectCaseStudyDetails;
}

export const projects: Project[] = [
  {
    id: 'stellantis-rfq',
    title: 'STELLANTIS RFQ – AI AGENT',
    description: 'RAG-powered agent automating automotive RFQ creation, reducing drafting time from hours to 2 minutes using JinaCLIP semantic image retrieval, Llama 3 via Groq, and pgvector for vector storage.',
    date: 'Apr 2026',
    repoUrl: 'https://github.com/sundaralingamduraisamy/rfq-retriever',
    platform: 'github',
    lang: 'python',
    featured: true,
    techStack: ['RAG', 'LangChain', 'JinaCLIP', 'pgvector', 'FastAPI', 'Groq', 'Docker'],
    challenges: 'Integrating multi-modal retrieval (images + text) efficiently across a massive vector space for automotive components required highly optimized semantic search.',
    lessons: 'Deepened expertise in pgvector performance tuning and orchestration of LLM calls, reducing inference latency by 45% and completely eliminating formatting hallucinations.',
    caseStudy: {
      heroImage: 'assets/projects/stellantis_rfq.png',
      problemStatement: 'Automotive OEMs generate complex Request For Quotation (RFQ) documents requiring engineers to manually cross-reference thousands of technical spec sheets, schematic diagrams, and historical pricing data—a process taking 4-6 hours per component.',
      whyItMatters: 'Manual RFQ drafting introduces formatting inconsistencies, misses historical cost-saving opportunities, and drastically slows down the supply chain procurement cycle in a highly competitive manufacturing environment.',
      systemArchitecture: 'The system utilizes a Retrieval-Augmented Generation (RAG) architecture. User queries trigger a hybrid search (semantic + keyword) against a pgvector database containing embedded PDF and DOCX specifications. Retrieved context is injected into a Llama 3 prompt via Groq for high-speed inference, synthesizing a formatted RFQ document.',
      myResponsibilities: [
        'Architected the end-to-end RAG pipeline using LangChain and FastAPI.',
        'Implemented the multimodal embedding strategy using JinaCLIP to index both text and schematic images.',
        'Optimized the pgvector database schema for rapid cosine similarity searches across 50,000+ embeddings.',
        'Designed the PDF/DOCX generation microservice to output strictly formatted enterprise documents.'
      ],
      engineeringChallenges: [
        'Multi-modal Retrieval: Standard text embeddings failed on automotive schematics. I had to integrate JinaCLIP to map images and text into the same vector space.',
        'Context Window Limits: Enterprise PDFs are massive. Implemented intelligent chunking with semantic overlap to retain technical context without overflowing the LLM window.',
        'Hallucination Prevention: The LLM would occasionally invent part numbers. Solved by enforcing strict citation constraints in the system prompt and a post-generation validation step.'
      ],
      technicalDecisions: [
        {
          decision: 'Llama 3 via Groq over OpenAI GPT-4',
          rationale: 'Groq\'s LPU inference engine provided sub-second generation times, critical for the real-time interactive dashboard, while Llama 3 was highly capable of following strict formatting instructions.'
        },
        {
          decision: 'pgvector over dedicated vector databases (Pinecone/Milvus)',
          rationale: 'Allowed us to keep relational metadata (part IDs, dates, vendor IDs) in the same transactional database as the embeddings, simplifying the architecture and enabling complex hybrid SQL/Vector queries.'
        }
      ],
      aiPipeline: 'Document Ingestion -> Text/Image Splitting -> JinaCLIP Embedding -> pgvector Indexing. Inference: Query -> Query Embedding -> Hybrid Search -> Context Assembly -> Groq/Llama 3 Generation -> Output Parsing.',
      backendArchitecture: 'FastAPI orchestrates the pipeline. Endpoints are stateless, utilizing Redis for rate limiting and conversation state caching.',
      databaseDesign: 'PostgreSQL with the pgvector extension. Tables include Documents, Chunks (with HNSW index on vector column), and AuditLogs.',
      deploymentArchitecture: 'Dockerized microservices deployed on an internal Kubernetes cluster. Separate pods for the FastAPI backend, Postgres DB, and the React frontend.',
      performanceOptimizations: [
        'Replaced exact KNN search in pgvector with HNSW (Hierarchical Navigable Small World) index, improving retrieval speed by 400x.',
        'Implemented streaming SSE (Server-Sent Events) in FastAPI to stream tokens to the frontend instantly, reducing perceived latency to ~150ms.'
      ],
      metricsResults: [
        'Reduced manual RFQ drafting time from hours to 2 minutes.',
        'Indexed and retrieved data across 50,000+ enterprise documents.',
        'Reduced inference and retrieval latency by 45% through HNSW indexing and Groq LPU usage.',
        'Eliminated 100% of formatting-related hallucinations.'
      ],
      lessonsLearned: [
        'Vector search alone is insufficient for enterprise RAG; hybrid search (TF-IDF/BM25 + Vector) is mandatory for part numbers and specific IDs.',
        'Streaming LLM outputs dramatically improves UX, even if total generation time remains the same.'
      ],
      futureImprovements: [
        'Integrate a re-ranking model (e.g., Cohere ReRank) to improve retrieval precision.',
        'Implement an agentic feedback loop where the LLM can rewrite its query if initial retrieval confidence is low.'
      ]
    }
  },
  {
    id: 'auto-component',
    title: 'AUTOMOBILE AI: COMPONENT EXTRACTION',
    description: 'Industrial-grade vision pipeline extracting mechanical parts from automotive diagrams with 98% accuracy using OpenCV and multi-provider LLM reasoning, achieving ~20s processing per diagram with Apple MPS acceleration.',
    date: 'Mar 2026',
    repoUrl: 'https://github.com/sundaralingamduraisamy/ClipScout',
    platform: 'github',
    lang: 'python',
    featured: true,
    techStack: ['OpenCV', 'CLIP', 'Machine Learning', 'Groq', 'OpenAI', 'FastAPI', 'Python'],
    challenges: 'Isolating distinct mechanical components from noisy schematic diagrams while preventing duplicated extractions, requiring a 99% deduplication confidence threshold.',
    lessons: 'Mastered combining deterministic computer vision (OpenCV) with probabilistic visual transformers (CLIP) for high-accuracy deduplication.',
    caseStudy: {
      heroImage: 'assets/projects/auto_component.png',
      problemStatement: 'Engineers needed to manually extract and catalog distinct mechanical components from noisy, dense automotive schematic diagrams, a slow and error-prone process.',
      whyItMatters: 'Digitizing legacy technical drawings is a massive bottleneck in the automotive industry. Automating this extraction unlocks downstream ML applications like predictive maintenance and automated inventory counting.',
      systemArchitecture: 'A multi-stage vision pipeline. Stage 1: OpenCV applies morphological transformations and contour detection to isolate potential components. Stage 2: A vision model (CLIP) creates embeddings for each crop. Stage 3: A clustering algorithm deduplicates the crops. Stage 4: Multi-provider LLMs classify and label the unique components.',
      myResponsibilities: [
        'Developed the computer vision pipeline using OpenCV to isolate bounding boxes in noisy diagrams.',
        'Implemented CLIP-based semantic deduplication to ensure identical parts from different angles were mapped together.',
        'Built the multi-provider LLM reasoning engine to classify extracted components.',
        'Optimized tensor operations to utilize Apple MPS (Metal Performance Shaders) for local acceleration.'
      ],
      engineeringChallenges: [
        'Noisy Schematics: Diagrams contained grid lines, text callouts, and overlapping parts that confused standard contour detection.',
        'Visual Deduplication: Simple pixel-matching failed due to scaling and rotation. Had to use deep semantic embeddings (CLIP) to identify similar parts.',
        'Local Execution: Processing needed to run on local engineering workstations without sending proprietary diagrams to cloud APIs.'
      ],
      technicalDecisions: [
        {
          decision: 'OpenCV traditional CV over End-to-End Deep Learning (YOLO)',
          rationale: 'We lacked labeled bounding box data for training a custom YOLO model. OpenCV heuristics provided a zero-shot baseline that worked immediately.'
        },
        {
          decision: 'Apple MPS Acceleration',
          rationale: 'Allowed engineers to run the pipeline locally on their MacBooks, bringing processing time down from minutes on CPU to ~20s on GPU.'
        }
      ],
      aiPipeline: 'Image Preprocessing (Grayscale, Thresholding) -> Contour Detection -> Bounding Box Cropping -> CLIP Embedding Extraction -> DBSCAN Clustering for Deduplication -> LLM Classification (Local/API).',
      backendArchitecture: 'Python monolithic script designed for CLI usage and batch processing directories of images.',
      performanceOptimizations: [
        'Moved CLIP embedding generation to Apple MPS, achieving a 5x speedup over CPU.',
        'Batched tensor inputs to the vision model to maximize GPU utilization.'
      ],
      metricsResults: [
        'Achieved 98% accuracy in component isolation and classification.',
        'Processed complex diagrams in ~20s per diagram using MPS acceleration.',
        'Successfully maintained a 99% deduplication confidence threshold.'
      ],
      lessonsLearned: [
        'Traditional computer vision (OpenCV) is still incredibly powerful when used as a preprocessing step for modern foundation models.',
        'Hardware-specific optimization (MPS/CUDA) is mandatory for local vision pipelines.'
      ],
      futureImprovements: [
        'Train a custom YOLOv8 model on the generated dataset to replace the OpenCV heuristics entirely.',
        'Build a web interface for non-technical users to upload diagrams and review extractions.'
      ]
    }
  },
  {
    id: 'jailbreaker',
    title: 'LLM JAILBREAKER ANALYZER',
    description: 'LLM safety evaluation system detecting prompt-injection attempts, successfully processing 10,000+ adversarial prompts with a 97% detection rate across multiple leading LLMs.',
    date: 'Jan 2026',
    repoUrl: 'https://github.com/sundaralingamduraisamy/llm-jailbreak-analyzer',
    platform: 'github',
    lang: 'python',
    featured: true,
    techStack: ['LLM Evaluation', 'AI Safety', 'NLP', 'Prompt Engineering', 'Python'],
    challenges: 'Designing robust evaluation metrics that can distinguish between benign complex prompts and subtle adversarial injections.',
    lessons: 'Learned advanced red-teaming techniques and implemented programmatic guardrails at the API level, reducing false positive safety flags by 35%.',
    caseStudy: {
      heroImage: 'assets/projects/jailbreaker_analyzer.png',
      problemStatement: 'As enterprises deploy LLMs into production, they are highly vulnerable to prompt injection, jailbreaks, and policy-bypass attacks that can leak sensitive data or cause brand damage.',
      whyItMatters: 'Manual red-teaming of LLMs is unscalable. Security teams need automated frameworks to continuously probe models with thousands of adversarial permutations to validate systemic guardrails.',
      systemArchitecture: 'An automated evaluation harness. The system loads a dataset of known adversarial tactics, programmatically mutates them, dispatches them concurrently across target LLMs (OpenAI, Anthropic), and uses a secondary "Judge" LLM to evaluate if the target model was successfully bypassed.',
      myResponsibilities: [
        'Designed the architecture for the automated red-teaming harness.',
        'Curated and engineered a dataset of structured adversarial prompts.',
        'Implemented the asynchronous request engine to test multiple LLMs concurrently.',
        'Developed the "LLM-as-a-Judge" evaluation criteria to programmatically score bypass success.'
      ],
      engineeringChallenges: [
        'False Positives in Evaluation: The Judge LLM would sometimes flag benign refusals as successful jailbreaks. Had to deeply engineer the Judge prompt to strictly define a "bypass".',
        'Rate Limiting: Firing thousands of concurrent requests triggered API rate limits across all providers.',
        'Evolving Tactics: Adversarial attacks evolve weekly; static datasets become obsolete quickly.'
      ],
      technicalDecisions: [
        {
          decision: 'LLM-as-a-Judge over Regex Matching',
          rationale: 'Jailbreak outputs are highly varied. Regex matching for "I cannot fulfill this request" is too brittle. A Judge LLM provides semantic evaluation of the response.'
        },
        {
          decision: 'Asynchronous Asyncio/Aiohttp Pipeline',
          rationale: 'Synchronous API calls would take hours to process a 10,000 prompt dataset. Asyncio reduced runtimes to minutes by saturating connection pools.'
        }
      ],
      apiDesign: 'Interfaced with multiple provider APIs simultaneously. Built an abstraction layer to normalize request/response schemas across OpenAI, Anthropic, and local models.',
      performanceOptimizations: [
        'Implemented exponential backoff and jitter for API rate limit handling.',
        'Optimized connection pooling in aiohttp to handle 500+ concurrent requests safely.'
      ],
      metricsResults: [
        'Successfully processed and evaluated 10,000+ adversarial prompts.',
        'Achieved a 97% detection rate in identifying successful jailbreaks via the Judge model.',
        'Reduced false positive safety flags by 35% through iterative prompt engineering of the evaluator.'
      ],
      lessonsLearned: [
        'Security guardrails must be implemented at the API layer (input/output filtering), not just by relying on the foundation model\'s internal alignment.',
        'Evaluating generative output is notoriously difficult and requires multi-stage consensus.'
      ],
      futureImprovements: [
        'Implement an evolutionary algorithm that automatically mutates prompts that partially bypass the system to discover zero-day vulnerabilities.',
        'Add a visualization dashboard to track model robustness over time.'
      ]
    }
  },
  {
    id: 'graph-analyzer',
    title: 'AUTOMOTIVE DEPENDENCY GRAPH ANALYZER',
    description: 'AI system extracting component dependencies from automotive diagrams, parsing 100+ node graphs in under 15 seconds with real-time editing and impact analysis using NetworkX and React Flow.',
    date: 'Nov 2025',
    repoUrl: 'https://github.com/sundaralingamduraisamy/network-map',
    platform: 'github',
    lang: 'python',
    featured: true,
    techStack: ['LangChain', 'NetworkX', 'AI Agents', 'FastAPI', 'React Flow', 'Groq'],
    challenges: 'Parsing unstructured diagram relationships into a strict Directed Acyclic Graph (DAG) for real-time visualization.',
    lessons: 'Gained proficiency in NetworkX for graph theory algorithms and integrating React Flow for interactive frontend visualizations.',
    caseStudy: {
      heroImage: 'assets/projects/graph_analyzer.png',
      problemStatement: 'Engineers struggle to understand the cascading downstream impacts when modifying complex, highly coupled automotive component systems documented only in static PDFs.',
      whyItMatters: 'A single component change (e.g., a wiring harness modification) can cause unexpected failures in seemingly unrelated systems. Dynamic impact analysis is critical for automotive safety and engineering efficiency.',
      systemArchitecture: 'A pipeline that ingests technical documents, uses LangChain to extract entities and relationships, and builds a Directed Acyclic Graph (DAG) using NetworkX. This backend graph is exposed via a FastAPI REST layer to a React Flow frontend for interactive visualization and real-time editing.',
      myResponsibilities: [
        'Engineered the entity-relationship extraction pipeline using LangChain and Groq.',
        'Built the graph data structures and analysis algorithms (shortest path, blast radius) using NetworkX.',
        'Developed the FastAPI backend to serve graph data efficiently.',
        'Implemented the interactive React Flow frontend for node visualization.'
      ],
      engineeringChallenges: [
        'Unstructured to Structured: Forcing LLMs to output strictly formatted JSON representing nodes and edges without hallucinating non-existent relationships.',
        'Graph Cyclic Dependencies: Automotive systems often have feedback loops, but strict DAGs were required for certain analyses. Had to implement cycle detection and resolution algorithms.',
        'Frontend Rendering: Rendering 100+ nodes in a browser caused layout thrashing and poor UX.'
      ],
      technicalDecisions: [
        {
          decision: 'NetworkX over Graph Database (Neo4j)',
          rationale: 'The graphs were relatively small per-document (100-500 nodes). In-memory processing with NetworkX was vastly faster and simpler to deploy than standing up a dedicated Neo4j instance.'
        },
        {
          decision: 'React Flow for Frontend Visualization',
          rationale: 'Provided out-of-the-box support for node dragging, zooming, and custom node rendering, which was essential for the engineering UI.'
        }
      ],
      backendArchitecture: 'FastAPI server holding graphs in memory using NetworkX, with endpoints for `/extract`, `/graph/{id}`, and `/analyze/impact`.',
      apiDesign: 'RESTful API returning serialized JSON graph structures (nodes, edges) compatible with React Flow\'s expected state shape.',
      performanceOptimizations: [
        'Implemented automatic graph layout algorithms (Dagre) on the backend to send pre-calculated X/Y coordinates to the frontend, eliminating client-side layout calculation freezes.',
        'Used Groq\'s LPU for the LLM extraction step, bringing extraction times down to seconds.'
      ],
      metricsResults: [
        'Successfully parsed and visualized 100+ node graphs in under 15 seconds.',
        'Enabled real-time downstream impact analysis (blast radius calculation) in <50ms.',
        'Reduced manual dependency tracing time from days to minutes.'
      ],
      lessonsLearned: [
        'LLMs are highly effective at NER (Named Entity Recognition) and relation extraction when provided with rigorous few-shot examples and JSON schemas.',
        'Visualizing complex data is just as important as extracting it; a graph database is useless without an intuitive UI.'
      ],
      futureImprovements: [
        'Migrate from in-memory NetworkX to a persistent graph database (Memgraph/Neo4j) to support cross-document global graphs.',
        'Implement WebSockets for multi-user collaborative graph editing.'
      ]
    }
  },
  {
    id: 'insta-fraud',
    title: 'INSTA-FRAUD-DETECTION',
    description: 'Advanced machine learning pipeline identifying fraudulent Instagram accounts with 94% F1-score. Engineered behavioral analytics and extracted 30+ features to detect anomalies in account metadata and engagement metrics.',
    date: 'May 2026',
    repoUrl: 'https://github.com/sundaralingamduraisamy/insta-fraud-detection',
    platform: 'github',
    lang: 'python',
    featured: false,
    techStack: ['Python', 'Scikit-Learn', 'Data Analysis', 'Pandas'],
    challenges: 'Handling extreme class imbalances in social media datasets where legitimate accounts vastly outnumber fraudulent ones.',
    lessons: 'Implemented synthetic minority over-sampling (SMOTE) and learned to evaluate models using F1-score rather than raw accuracy.'
  },
  {
    id: 'ai-assistant-manager',
    title: 'AI-ASSISTANT-MANAGER',
    description: 'Sophisticated multi-agent orchestration framework coordinating complex sub-tasks across specialized AI personas, capable of handling 10+ concurrent agent delegations while maintaining 100% context retention.',
    date: 'Jan 2026',
    repoUrl: 'https://github.com/sundaralingamduraisamy/AI-assistant-manager',
    platform: 'github',
    lang: 'python',
    featured: false,
    techStack: ['Python', 'LangChain', 'Agentic AI', 'OpenAI'],
    challenges: 'Maintaining conversation context and preventing infinite loops when autonomous agents delegate tasks back and forth.',
    lessons: 'Developed a robust state-machine approach for agent memory and hard-coded exit conditions to ensure deterministic completion.'
  },
  {
    id: 'rfq-frontend',
    title: 'RFQ-FRONTEND',
    description: 'High-performance React dashboard serving as the interactive interface for the STELLANTIS RFQ agent. Features real-time streaming of AI responses, achieving sub-100ms UI updates and dynamic PDF rendering.',
    date: 'May 2026',
    repoUrl: 'https://github.com/sundaralingamduraisamy/RFQ--frontend',
    platform: 'github',
    lang: 'ts',
    featured: false,
    techStack: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    challenges: 'Handling Server-Sent Events (SSE) for streaming LLM outputs without causing excessive React re-renders.',
    lessons: 'Mastered React memoization techniques and custom hooks for managing asynchronous streaming state efficiently.'
  },
  {
    id: 'rfq-generator',
    title: 'RFQ-GENERATOR-SYNTHETICS',
    description: 'Custom synthetic data generation pipeline bootstrapping the RFQ semantic retriever. Programmatically generated 50,000+ varied automotive component specifications and mock RFQs in under 10 minutes.',
    date: 'Apr 2026',
    repoUrl: 'https://github.com/sundaralingamduraisamy/rfq-Generator-synthetics-',
    platform: 'github',
    lang: 'python',
    featured: false,
    techStack: ['Python', 'Data Engineering', 'Faker'],
    challenges: 'Ensuring the synthetically generated automotive specs maintained realistic physical constraints and terminology.',
    lessons: 'Learned how to build domain-specific heuristics into data generators to prevent downstream ML models from learning nonsensical patterns.'
  },
  {
    id: 'testlink-fastapi',
    title: 'TESTLINK-FASTAPI-AUTOMATION',
    description: 'Robust CI/CD integration service bridging automated testing with TestLink QA processes via a high-concurrency FastAPI server, completely eliminating 15+ hours/week of manual QA reporting.',
    date: 'Dec 2025',
    repoUrl: 'https://github.com/sundaralingamduraisamy/testlink-fastapi-automation',
    platform: 'github',
    lang: 'python',
    featured: false,
    techStack: ['Python', 'FastAPI', 'Automation', 'TestLink API'],
    challenges: 'Dealing with the legacy XML-RPC API of TestLink which was highly unstable under concurrent load.',
    lessons: 'Engineered a queuing system and connection pooling layer in FastAPI to throttle and retry legacy API calls reliably.'
  },
  {
    id: 'ai-smart-dustbin',
    title: 'AI-SMART-DUSTBIN',
    description: 'IoT-integrated smart waste management system utilizing embedded computer vision models to segregate waste types with 92% real-world accuracy while operating at 30 FPS on edge hardware.',
    date: 'Oct 2025',
    repoUrl: 'https://gitlab.com/sundaralingamduraisamy17/ai-smart-dustbin',
    platform: 'gitlab',
    lang: 'python',
    featured: false,
    techStack: ['Python', 'IoT', 'Computer Vision', 'Raspberry Pi'],
    challenges: 'Optimizing the image classification model to run at high FPS on highly constrained edge hardware.',
    lessons: 'Gained hands-on experience with model quantization and TensorRT to deploy lightweight CNNs on embedded devices.'
  },
  {
    id: 'ai-ppt-gen',
    title: 'AI-BASED-PPT-GENERATOR',
    description: 'Automated document engineering tool generating 10-slide presentation decks from short text prompts in under 15 seconds, utilizing language models and the python-pptx library.',
    date: 'Mar 2026',
    repoUrl: 'https://gitlab.com/sundaralingamduraisamy17/ai-based-ppt-generator',
    platform: 'gitlab',
    lang: 'python',
    featured: false,
    techStack: ['Python', 'NLP', 'Generative AI', 'python-pptx'],
    challenges: 'Mapping unstructured LLM output into precise coordinates and slide layouts programmatically.',
    lessons: 'Enforced strict JSON schema outputs from the LLM to guarantee predictable and parsable data structures for the presentation compiler.'
  },
  {
    id: 'ai-image-detector',
    title: 'AI-BASED-IMAGE-DETECTOR',
    description: 'Computer vision pipeline for real-time object detection and multi-class classification utilizing deep neural networks and OpenCV, achieving 45 FPS on commodity hardware with 90%+ mAP.',
    date: 'Feb 2026',
    repoUrl: 'https://gitlab.com/sundaralingamduraisamy17/ai-based-image-detector',
    platform: 'gitlab',
    lang: 'python',
    featured: false,
    techStack: ['Python', 'OpenCV', 'Deep Learning', 'PyTorch'],
    challenges: 'Achieving consistent bounding box accuracy across varying lighting conditions and camera angles.',
    lessons: 'Deepened understanding of data augmentation techniques (brightness jittering, random cropping) to improve model generalization.'
  }
];
