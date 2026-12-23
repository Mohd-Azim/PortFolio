export const getEmailComposeUrl = (email, subject, body) => {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: email })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}

export const portfolio = {
  site: {
    domain: 'mohdazim.vercel.app',
    title: 'Mohd Azim — Senior Software Engineer | Java • Spring Boot • Microservices',
    year: 2026,
  },
  personal: {
    firstName: 'Mohd',
    lastName: 'Azim',
    fullName: 'Mohd Azim',
    role: 'Senior Software Engineer',
    tagline:
      'Senior Software Engineer at Quesscorp (client: Airtel Payment Bank), based in Delhi NCR, India. Java backend engineering with Spring Boot, Kafka, Redis, and microservices.',
    summary:
      'I work with Java, Spring Boot, Kafka, Redis, microservices, and fintech systems. My public profile focuses on backend engineering and distributed systems.',
    about:
      'I am a Senior Software Engineer at Quesscorp (client: Airtel Payment Bank), based in Delhi NCR, India. I focus on Java backend engineering, Spring Boot, Kafka, Redis, microservices, and fintech.',
    domains:
      'fintech, backend engineering, and distributed systems',
    email: 'mohdazim6309@gmail.com',
    phone: '+91-70XXXXXX29',
    location: 'Delhi NCR, India',
    linkedin: 'https://www.linkedin.com/in/mohd-azim-922373204',
    linkedinHandle: 'www.linkedin.com/in/mohd-azim-922373204',
    leetcode: 'https://leetcode.com/u/azimsheikh/',
    github: 'https://github.com/Mohd-Azim',
    githubHandle: '@Mohd-Azim',
    availability: 'Senior Software Engineer at Quesscorp',
    openTo: 'Java backend and Spring Boot microservices opportunities',
  },
  hero: {
    codeSnippet: {
      name: '"Mohd Azim"',
      role: '"Senior Software Engineer"',
      stack: ['"Java"', '"Spring Boot"', '"Kafka"', '"Python"'],
    },
    badges: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'Spring AI'],
  },
  stats: [],
  highlights: [
    'Backend Architecture',
    'Clean Code',
    'Performance',
    'API Design',
    'Cloud Native',
  ],
  skills: [
    {
      category: 'Languages',
      items: [
        { name: 'Java' },
        { name: 'Python' },
        { name: 'SQL' },
        { name: 'JavaScript' },
        { name: 'TypeScript' },
      ],
    },
    {
      category: 'Backend',
      items: [
        { name: 'Spring Boot' },
        { name: 'Spring Cloud' },
        { name: 'Spring Security' },
        { name: 'Spring Data JPA' },
        { name: 'Cloud-managed environment variables' },
        { name: 'Spring configuration properties' },
        { name: 'Spring Boot application.properties' },
        { name: 'Hibernate' },
        { name: 'REST APIs' },
        { name: 'Microservices' },
        { name: 'JWT / OAuth2' },
      ],
    },
    {
      category: 'Messaging & Data',
      items: [
        { name: 'Apache Kafka' },
        { name: 'Redis' },
        { name: 'Aerospike' },
        { name: 'Elasticsearch' },
        { name: 'MySQL' },
        { name: 'PostgreSQL' },
        { name: 'SQL Server' },
      ],
    },
    {
      category: 'Cloud & DevOps',
      items: [
        { name: 'AWS ECS' },
        { name: 'AWS IAM' },
        { name: 'AWS EC2 / S3' },
        { name: 'GitHub Actions' },
        { name: 'Jenkins' },
        { name: 'Azure DevOps' },
        { name: 'Docker' },
        { name: 'SonarQube' },
        { name: 'NGINX' },
        { name: 'Kong' },
        { name: 'Grafana' },
        { name: 'Kibana' },
        { name: 'Micrometer' },
      ],
    },
    {
      category: 'Security & Privileged Access',
      items: [
        { name: 'ARCON' },
        { name: 'PAM' },
        { name: 'Spring Security' },
        { name: 'OAuth2 / JWT' },
      ],
    },
    {
      category: 'AI Engineering',
      items: [
        { name: 'Spring AI' },
        { name: 'LangChain4j' },
        { name: 'RAG Pipelines' },
        { name: 'LLM Integration' },
      ],
    },
    {
      category: 'Frontend (Working Knowledge)',
      items: [
        { name: 'React.js' },
        { name: 'TypeScript' },
        { name: 'Thymeleaf' },
      ],
    },
  ],
  experience: [
    {
      company: 'Quesscorp',
      role: 'Senior Software Engineer — Backend Developer',
      period: 'Nov 2026 – Present',
      location: 'Delhi NCR, India',
      highlights: [
        'Working on Java backend engineering with Spring Boot and microservice architectures.',
      ],
    },
    {
      company: 'Paytm (One97 Communications)',
      role: 'Software Engineer',
      period: 'Sep 2025 – 2026',
      location: 'Noida, India',
      highlights: [],
    },
    {
      company: 'Career Break — Medical Recovery',
      role: 'Planned Break',
      period: 'Aug 2024 – Aug 2025',
      location: 'Delhi, India',
      highlights: [
        'Planned career break for medical recovery; fully recovered and resumed full-time engineering at Paytm in September 2025.',
      ],
    },
    {
      company: 'Publicis Sapient',
      role: 'Associate Software Engineer',
      period: 'Apr 2022 – Jul 2024',
      location: 'Gurugram, India',
      highlights: [
        'Built enterprise Java solutions on Openlink Endur (ETRM platform) for global commodity-trading clients.',
        'Automated complex business workflows and deal-booking processes through Java scripting and SQL validation.',
        'Delivered L3 production support for a mission-critical trading system across global client environments.',
        'Hardened CI/CD pipelines in Azure DevOps and Jenkins with SonarQube quality gates.',
        'Partnered with Front Office and operations stakeholders on deal-booking workflows, UAT, and release sign-offs.',
      ],
    },
  ],
  projects: [
    {
      title: 'Fintech Backend Services',
      subtitle: 'Quesscorp · Client: Airtel Payment Bank',
      description:
        'Java backend engineering for fintech services using Spring Boot and microservice patterns. Client-specific workflow and architecture details are intentionally omitted.',
      techStack: ['Java', 'Spring Boot', 'Microservices'],
      features: ['Java backend engineering', 'Spring Boot', 'Microservices'],
      gradient: 'from-primary to-cyan-500',
      links: { code: null, live: null },
    },
    {
      title: 'Subscription & Billing Backend',
      subtitle: 'Backend engineering',
      description:
        'Backend engineering experience across Java, Spring Boot, messaging, and distributed-system patterns. Client-specific details and unverified scale or impact claims are not included.',
      techStack: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'MySQL', 'AWS', 'GitHub Actions'],
      features: ['Java', 'Spring Boot', 'Messaging', 'Distributed systems'],
      gradient: 'from-primary to-cyan-500',
      links: { code: null, live: null },
    },
    {
      title: 'Operational Incident Intelligence Service (RAG)',
      subtitle: 'Backend engineering',
      description:
        'Technical exploration of retrieval-augmented generation using Spring AI, LangChain4j, and vector search. No employer or client materials are described.',
      techStack: ['Spring AI', 'LangChain4j', 'Java', 'Spring Boot', 'Vector Store'],
      features: [
        'Document Ingestion',
        'Semantic Search',
        'RAG Pipeline',
        'Metadata Filtering',
        'Incident Runbooks',
      ],
      gradient: 'from-accent to-purple-500',
      links: { code: null, live: null },
    },
    {
      title: 'Agentic Java Backend Service',
      subtitle: 'Personal Project',
      description:
        'Spring Boot 3 service exploring production-grade GenAI integration: Spring AI and LangChain4j with tool-calling patterns, RAG over a vector store, and an agentic task-execution loop demonstrating Java-native LLM integration.',
      techStack: ['Spring Boot 3', 'Spring AI', 'LangChain4j', 'Java 21'],
      features: [
        'Tool Calling',
        'Function Calling',
        'RAG',
        'Agentic Workflows',
        'LLM Integration',
      ],
      gradient: 'from-emerald-500 to-teal-500',
      links: { code: 'https://github.com/Mohd-Azim', live: null },
    },
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science',
      institution: 'Al Falah University, Faridabad',
      period: '2017 – 2021',
      details: 'Computer Science & Engineering',
    },
  ],
  certifications: [
    { name: 'Microsoft Azure Fundamentals (AZ-900)', issuer: 'Microsoft' },
    { name: 'Spring Boot 3 & Hibernate', issuer: 'Professional Certification' },
    { name: 'SQL & Relational Databases', issuer: 'IBM' },
    { name: 'Cisco Certified Network Associate (CCNA)', issuer: 'Cisco' },
  ],
  techStack: [
    'Java',
    'Spring Boot',
    'Spring Boot 3/4',
    'Kafka',
    'Redis',
    'Aerospike',
    'Elasticsearch',
    'Micrometer',
    'Grafana',
    'Kibana',
    'NGINX',
    'Kong',
    'MySQL',
    'PostgreSQL',
    'AWS',
    'AWS ECS',
    'AWS IAM',
    'Docker',
    'GitHub Actions',
    'Spring AI',
    'LangChain4j',
    'React',
  ],
  testimonials: [],
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'System Design', href: '#system-design' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Blog', href: '#blog' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
}
