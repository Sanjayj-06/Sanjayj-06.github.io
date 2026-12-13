/**
 * Central Portfolio Configuration
 * -----------------------------------------------------------------------------
 * Edit this single file to update all personal info, links, photos, videos,
 * experiences, leadership, research, projects, gallery items, and contact info.
 */

export const portfolioData = {
  profile: {
    name: 'Sanjay Jayakumar',
    monogram: 'SJ',
    designation: 'Software Engineer • AI & Systems Researcher • Technical Leader',
    availability: 'Open to Research Collaborations & Impactful Roles',
    location: 'Chennai / Bengaluru, India',
    photo: './assets/avatar.svg', // Replace with './assets/your-photo.jpg'
    about:
      'Passionate technologist bridging applied machine learning, scalable software architecture, and community-driven technical leadership. Focused on building human-centered systems, publishing reproducible research, and mentoring emerging engineers.',
    highlights: [
      { label: 'Years Experience', value: '3+' },
      { label: 'Research & Talks', value: '10+' },
      { label: 'Projects Shipped', value: '15+' },
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/sanjay-jayakumar',
      email: 'sanjay.jayakumar@example.com',
      phone: '+91 98765 43210',
      resume: './resume.html', // Replace with './assets/Sanjay_Jayakumar_Resume.pdf'
      github: 'https://github.com/Sanjayj-06',
      scholar: 'https://scholar.google.com/',
    },
  },

  experiences: [
    {
      id: 'exp-1',
      role: 'Software Engineer — AI & Distributed Systems',
      organization: 'Horizon Cloud Labs',
      duration: 'Jun 2025 – Present',
      location: 'Bengaluru, India',
      type: 'Full-Time',
      summary:
        'Architecting low-latency inference pipelines and developer tooling for enterprise AI workflows.',
      bullets: [
        'Designed an asynchronous telemetry & caching layer that reduced API tail latency by 38%.',
        'Built cross-platform client interfaces and observability dashboards serving 50K+ monthly active users.',
        'Partnered with research teams to productionize multimodal retrieval pipelines with automated evaluation.',
      ],
      skills: ['React Native', 'TypeScript', 'Python', 'Distributed Systems', 'Docker'],
    },
    {
      id: 'exp-2',
      role: 'Undergraduate Research Assistant',
      organization: 'Intelligent Systems & Vision Lab',
      duration: 'Aug 2024 – May 2025',
      location: 'Chennai, India',
      type: 'Research',
      summary:
        'Conducted empirical studies on edge-efficient neural architectures and interpretable diagnostics.',
      bullets: [
        'Trained and quantized lightweight vision-language models for constrained mobile hardware.',
        'Co-authored conference manuscripts and built reproducible benchmark suites in PyTorch.',
        'Presented experimental findings to faculty panels and external industry collaborators.',
      ],
      skills: ['PyTorch', 'Model Compression', 'Computer Vision', 'LaTeX', 'Benchmarking'],
    },
    {
      id: 'exp-3',
      role: 'Software Engineering Intern',
      organization: 'BlueWave FinTech Solutions',
      duration: 'May 2024 – Jul 2024',
      location: 'Remote / Hybrid',
      type: 'Internship',
      summary:
        'Delivered real-time analytics modules and mobile-first onboarding flows for institutional clients.',
      bullets: [
        'Implemented modular UI components and end-to-end validation workflows, cutting onboarding time by 25%.',
        'Wrote automated integration tests and improved CI build stability across release branches.',
      ],
      skills: ['React Native', 'Node.js', 'PostgreSQL', 'REST APIs', 'Jest'],
    },
  ],

  leadership: [
    {
      id: 'lead-1',
      role: 'Chapter President & Technical Lead',
      organization: 'ACM / IEEE Student Computing Chapter',
      duration: '2024 – 2025',
      category: 'Leadership',
      impact: 'Led 40+ student coordinators & 1,200+ event participants',
      description:
        'Directed annual technical symposiums, weekly engineering study jams, and industry mentorship cohorts focused on systems engineering and applied AI.',
      highlights: [
        'Organized a 36-hour national hackathon with 350+ builders and 12 industry judges.',
        'Launched peer code-review clinics and open-source onboarding tracks for first-year students.',
      ],
    },
    {
      id: 'lead-2',
      role: 'Program Mentor & Workshop Facilitator',
      organization: 'Open Source & Community Builders Collective',
      duration: '2023 – Present',
      category: 'Community Service',
      impact: 'Mentored 60+ students across mobile & cloud tracks',
      description:
        'Designed hands-on curricula covering React Native, Git workflows, and research writing for underrepresented and early-stage student developers.',
      highlights: [
        'Delivered 12+ interactive bootcamps and guided 18 student teams from idea to production deploy.',
        'Reviewed project architectures and career portfolios during monthly office hours.',
      ],
    },
    {
      id: 'lead-3',
      role: 'Peer Reviewer & Student Volunteer Chair',
      organization: 'Regional AI & Emerging Tech Colloquium',
      duration: '2024',
      category: 'Academic Service',
      impact: 'Coordinated 25+ speaker sessions & poster tracks',
      description:
        'Managed paper-track logistics, speaker hospitality, and live demo showcases bridging academic labs and startup engineers.',
      highlights: [
        'Streamlined submission triage and audio-visual coordination across 4 parallel conference halls.',
      ],
    },
  ],

  research: [
    {
      id: 'res-1',
      title: 'Edge-Efficient Multimodal Retrieval for Low-Bandwidth Mobile Assistive Systems',
      venue: 'International Conference on Applied AI & Mobile Computing (ICAIMC)',
      year: '2025',
      type: 'Conference Paper',
      authors: 'Sanjay Jayakumar, A. Ramanathan, R. Nair',
      abstract:
        'Proposes a two-stage quantized embedding index and adaptive token pruning method enabling sub-120ms semantic search directly on mobile devices without cloud round-trips.',
      links: {
        paper: '#research',
        slides: '#research',
        code: 'https://github.com/Sanjayj-06',
      },
    },
    {
      id: 'res-2',
      title: 'Interpretable Telemetry Anomaly Detection in Multi-Tenant Microservices',
      venue: 'IEEE Systems & Cloud Reliability Symposium',
      year: '2025',
      type: 'Oral Presentation',
      authors: 'Sanjay Jayakumar, K. Deshmukh',
      abstract:
        'Evaluates graph-attention attribution over distributed traces to pinpoint root-cause service regressions 2.4x faster than threshold alerting baselines.',
      links: {
        paper: '#research',
        slides: '#research',
      },
    },
    {
      id: 'res-3',
      title: 'Human-Centered Design Patterns for Transparent AI Decision Interfaces',
      venue: 'Annual HCI & Interactive Systems Workshop',
      year: '2024',
      type: 'Poster & Demo',
      authors: 'Sanjay Jayakumar, M. Subramanian',
      abstract:
        'Presents empirical usability findings from 48 practitioners comparing confidence calibration cues and provenance drawers in clinical and engineering dashboards.',
      links: {
        paper: '#research',
        slides: '#research',
      },
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'PulseMesh — Distributed Telemetry & Trace Explorer',
      category: 'Systems',
      tagline: 'Real-time observability dashboard for edge and cloud microservices.',
      description:
        'Built an end-to-end trace ingestion collector and responsive React Native Web interface featuring flamegraphs, latency histograms, and anomaly alerts.',
      tech: ['React Native', 'Go', 'ClickHouse', 'WebSockets', 'CSS'],
      github: 'https://github.com/Sanjayj-06',
      demo: '#projects',
      featured: true,
    },
    {
      id: 'proj-2',
      title: 'ScholarLens — Visual Research Paper Synthesizer',
      category: 'AI & ML',
      tagline: 'Interactive citation graph and structured slide generator for academic papers.',
      description:
        'Extracts methodology blocks, equations, and baseline tables from PDFs into searchable study cards with citation lineage mapping.',
      tech: ['Python', 'PyTorch', 'FastAPI', 'React Native', 'Vector DB'],
      github: 'https://github.com/Sanjayj-06',
      demo: '#projects',
      featured: true,
    },
    {
      id: 'proj-3',
      title: 'CampusPulse — Unified Event & Mentorship Hub',
      category: 'Web & Mobile',
      tagline: 'Cross-platform companion for student chapters, RSVPs, and project matchmaking.',
      description:
        'Served 1,000+ campus members with QR check-ins, speaker schedules, team-finder boards, and automated certificate issuance.',
      tech: ['React Native', 'Expo', 'Firebase', 'TypeScript'],
      github: 'https://github.com/Sanjayj-06',
      demo: '#projects',
      featured: false,
    },
    {
      id: 'proj-4',
      title: 'ClearVoice Edge — On-Device Speech Clarity Assistant',
      category: 'AI & ML',
      tagline: 'Lightweight neural denoising pipeline tuned for mobile hardware.',
      description:
        'Benchmarked ONNX quantized spectral masks achieving real-time audio enhancement under 18 MB memory footprint.',
      tech: ['ONNX Runtime', 'C++', 'Python', 'DSP'],
      github: 'https://github.com/Sanjayj-06',
      demo: '#projects',
      featured: false,
    },
  ],

  talks: [
    {
      id: 'talk-1',
      title: 'Building Cross-Platform Experiences with React Native & Modern Web CSS',
      event: 'South India Developer Summit',
      date: 'Nov 2025',
      duration: '28 min',
      thumbnail: './assets/talk-1.svg',
      // Replace with any YouTube embed URL like 'https://www.youtube.com/embed/VIDEO_ID'
      videoEmbedUrl: '',
      externalUrl: 'https://www.youtube.com/',
      summary:
        'A practical walkthrough of sharing component architecture across mobile and web while leveraging modern CSS variables, animations, and responsive grids.',
    },
    {
      id: 'talk-2',
      title: 'From Notebook to Production: Shipping Reliable On-Device AI Models',
      event: 'AI Builders Colloquium',
      date: 'Aug 2025',
      duration: '34 min',
      thumbnail: './assets/talk-2.svg',
      videoEmbedUrl: '',
      externalUrl: 'https://www.youtube.com/',
      summary:
        'Covers quantization trade-offs, latency profiling, offline evaluation harnesses, and failure-mode monitoring for edge ML applications.',
    },
    {
      id: 'talk-3',
      title: 'Leading Student Engineering Communities That Actually Build Things',
      event: 'Campus Tech Leadership Forum',
      date: 'Feb 2025',
      duration: '22 min',
      thumbnail: './assets/talk-3.svg',
      videoEmbedUrl: '',
      externalUrl: 'https://www.youtube.com/',
      summary:
        'Lessons from scaling hackathons, peer mentorship circles, and hands-on engineering workshops from 30 to 1,200+ participants.',
    },
  ],

  gallery: [
    {
      id: 'gal-1',
      title: 'Keynote Session — Developer Summit',
      category: 'Talks',
      date: 'Nov 2025',
      image: './assets/gallery-1.svg',
      caption: 'Presenting cross-platform engineering patterns to 250+ attendees during the main-stage session.',
    },
    {
      id: 'gal-2',
      title: 'National Hackathon Organizing Team',
      category: 'Leadership',
      date: 'Sep 2025',
      image: './assets/gallery-2.svg',
      caption: 'Wrapping up a 36-hour hackathon with student chapter leads, mentors, and winning finalists.',
    },
    {
      id: 'gal-3',
      title: 'Research Poster Showcase',
      category: 'Research',
      date: 'May 2025',
      image: './assets/gallery-3.svg',
      caption: 'Discussing edge multimodal retrieval benchmarks at the annual systems research symposium.',
    },
    {
      id: 'gal-4',
      title: 'Hands-On Mobile Systems Workshop',
      category: 'Mentorship',
      date: 'Mar 2025',
      image: './assets/gallery-4.svg',
      caption: 'Guiding a weekend cohort through live architecture debugging and deployment workflows.',
    },
    {
      id: 'gal-5',
      title: 'Lab Prototype & Hardware Bench',
      category: 'Labs',
      date: 'Jan 2025',
      image: './assets/gallery-5.svg',
      caption: 'Benchmarking quantized inference latency across embedded and mobile test devices.',
    },
    {
      id: 'gal-6',
      title: 'Annual Tech Colloquium Panel',
      category: 'Community',
      date: 'Nov 2024',
      image: './assets/gallery-6.svg',
      caption: 'Panel conversation on transitioning from student research projects to production engineering.',
    },
  ],

  contact: {
    headline: "Let's build something meaningful together.",
    subtext:
      'Whether you want to discuss software engineering roles, research collaborations, speaking invitations, or technical mentorship — my inbox is always open.',
    // Optional: Add a Formspree endpoint (e.g. 'https://formspree.io/f/your_id') to submit directly without mailto
    formEndpoint: '',
  },
};
