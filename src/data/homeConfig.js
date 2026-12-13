/**
 * Home Page & Contact Configuration
 * -----------------------------------------------------------------------------
 * Update your Home section photo, personal details, and links right here.
 * All other sections sync automatically from your connected Google Sheet.
 */

export const SHEET_CONFIG = {
  spreadsheetId: '18pJzR1ZVdNfaVnXU5y12czyu1jxgo2DqjCrf1x6fnR0',
  tabs: {
    experience: '0',
    leadership: '104422473',
    research: '68276454',
    projects: '1506152950',
    professionalEngagement: '1411572574',
    education: '1598864178',
    testimonials: '1680456767',
  },
};

export const homeConfig = {
  name: 'Sanjay J',
  designation: 'Research Fellow , IIIT Hyderabad',
  photo: './assets/sanjay.jpg', // Replace with your photo path (e.g., './assets/sanjay.jpg') or Cloudinary URL
  about:
    'My research lies at the intersection of **Software Engineering and Sustainability**, with a focus on developing efficient and sustainable software systems. Currently focusing on Research in **Autonomous Software Engineering** and **AI4SE**. Experienced in research and software development, I am passionate about exploring innovative solutions to real-world challenges. I also bring strong leadership experience through organizing and leading technical events.',
  areasOfInterest:
    'Development of AI driven Sustainable Software Systems , Reliable LLM Code Generation , Agentic AI in Software Engineering , Engineering Agentic Pipeline Framework',
  links: {
    linkedin: 'https://www.linkedin.com/in/sanjayj06',
    linkedinLabel: 'linkedin.com/in/sanjayj06/',
    github: 'https://github.com/Sanjayj-06',
    githubLabel: 'github.com/Sanjayj-06',
    email: 'sanjayjayakumar91@gmail.com',
    phone: '+91 97897 10033'
  },
};
