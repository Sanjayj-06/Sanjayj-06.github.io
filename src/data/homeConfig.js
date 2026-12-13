/**
 * Home Page & Contact Configuration
 * -----------------------------------------------------------------------------
 * Update your Home section photo, personal details, and links right here.
 * All other sections (Experience, Leadership, Research, Education, Projects,
 * Talks, Gallery) sync automatically from your connected Google Sheet.
 */

export const SHEET_CONFIG = {
  spreadsheetId: '18pJzR1ZVdNfaVnXU5y12czyu1jxgo2DqjCrf1x6fnR0',
  tabs: {
    experience: '0',
    leadership: '104422473',
    research: '68276454',
    education: '1598864178',
    projects: '1506152950',
    talks: '302480702',
    gallery: '1622579095',
  },
};

export const homeConfig = {
  name: 'Sanjay Jayakumar',
  designation: 'Software Engineer & Researcher',
  photo: './assets/profile.svg', // Replace with your photo path (e.g., './assets/sanjay.jpg') or Cloudinary URL
  about:
    'Building reliable software systems, exploring applied machine learning, and leading technical communities. Focused on clean engineering, reproducible research, and practical impact.',
  links: {
    linkedin: 'https://www.linkedin.com/in/sanjay-jayakumar',
    linkedinLabel: 'linkedin.com/in/sanjay-jayakumar',
    email: 'sanjay.jayakumar@example.com',
    phone: '+91 98765 43210',
    resume: './resume.html', // Replace with './assets/Sanjay_Jayakumar_Resume.pdf' or Drive/Cloudinary link
  },
};
