export interface ProfileConfig {
  fullName: string;
  title: string;
  specialization: string;
  location: string;
  email: string;
  tagline: string;
  heroGreeting: string;
  heroIntro: string;
  heroSupporting: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  educationSummary: string;
  universitySummary: string;
  focusSummary: string;
  /**
   * Manually configurable availability indicator.
   * Keep `enabled: false` unless you want the site to announce active availability.
   */
  availability: {
    enabled: boolean;
    label: string;
  };
  /**
   * Replace `photoUrl` with your actual photograph path (e.g. "/assets/images/samillah.jpg"
   * or an imported local image from src/assets/images/).
   * Leave empty string "" to render the structured portrait placeholder.
   */
  photoUrl: string;
  photoAlt: string;
  /**
   * Replace `cvUrl` with a hosted or public PDF path (e.g. "/Samillah_Mutoni_CV.pdf").
   * When left empty, clicking Download CV opens a structured print/PDF resume preview.
   */
  cvUrl: string;
  social: {
    githubUrl: string;
    linkedinUrl: string;
  };
}

export const PROFILE: ProfileConfig = {
  fullName: 'Samillah Mutoni',
  title: 'Software Engineer | Full-Stack Developer',
  specialization: 'Backend Development',
  location: 'Rwanda',
  email: 'samillah.mutoni9@gmail.com',
  tagline: 'Building meaningful technology, one solution at a time.',
  heroGreeting: "Hello, I'm",
  heroIntro:
    'I build reliable software solutions with a strong focus on backend engineering, scalable APIs, and full-stack application development.',
  heroSupporting:
    'Passionate about solving real-world problems through technology, thoughtful engineering, and continuous learning.',
  aboutHeading: 'More About Me',
  aboutParagraphs: [
    "I'm a Software Engineering graduate and tech enthusiast from Rwanda, passionate about building software that solves real-world problems.",
    'My primary focus is backend development, API design, database management, and full-stack application development.',
    "Through academic projects, practical training, internship experience, and innovation programs, I've gained experience working with different technologies and building solutions across various domains.",
    'I enjoy understanding how systems work behind the scenes, designing efficient architectures, collaborating with others, and continuously improving my technical skills.',
    "I'm adaptable, detail-oriented, eager to learn, and motivated by opportunities to contribute to meaningful software projects.",
  ],
  educationSummary: 'Bachelor in Software Engineering',
  universitySummary: 'Adventist University of Central Africa (AUCA)',
  focusSummary: 'Backend Engineering and Full-Stack Development',
  availability: {
    enabled: false,
    label: 'Open to Software Engineering & Full-Stack Opportunities',
  },
  photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_12.41.06_c978e79b.jpeg',
  photoAlt: 'Samillah Mutoni — Software Engineer and Full-Stack Developer',
  cvUrl: '/assets/aistudio/Samillah_MUTONI_s_CV_6acb654d.pdf',
  social: {
    githubUrl: 'https://github.com/Samillah47',
    linkedinUrl: 'https://www.linkedin.com/in/samillah-mutoni-786523315',
  },
};
