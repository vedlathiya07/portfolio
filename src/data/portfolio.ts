export type ProjectId = 'mafia' | 'driveease' | 'wanderlust' | 'car-price';

export interface Project {
  id: ProjectId;
  index: string;
  title: string;
  category: string;
  status?: string;
  description: string;
  technologies: string[];
  additionalTechnologies?: string[];
  capabilities?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  primary?: boolean;
  items: {
    name: string;
    highlight?: boolean;
  }[];
}

export const SITE_META = {
  name: 'Ved Lathiya',
  monogram: 'VL',
  role: 'Full Stack & React Native Developer',
  heroSummary:
    'I build mobile applications with React Native and full-stack web applications with React, Node.js, and MongoDB.',
  email: 'vedlathiya51@gmail.com',
  githubUrl: 'https://github.com/vedlathiya07',
  githubHandle: 'github.com/vedlathiya07',
  linkedinUrl: 'https://linkedin.com/in/vedlathiya',
  linkedinHandle: 'linkedin.com/in/vedlathiya',
  // Set to a valid path (e.g. './assets/Ved_Lathiya_Resume.pdf') when a verified resume file is added.
  resumeUrl: null as string | null,
};

export const PROJECTS: Project[] = [
  {
    id: 'mafia',
    index: '01',
    title: 'Mafia: After Dark',
    category: 'Mobile Application',
    status: 'In Development',
    featured: true,
    description:
      'A real-time multiplayer social deduction game for Android, built with React Native and TypeScript. Players join private rooms, receive secret roles, participate in discussions, and vote during different game phases.',
    technologies: ['React Native', 'TypeScript', 'Node.js', 'Socket.IO', 'Zustand'],
    additionalTechnologies: [
      'Express.js',
      'React Navigation',
      'WebRTC',
      'Reanimated',
      'AsyncStorage',
    ],
    capabilities: [
      'Real-time multiplayer communication',
      'Private room management',
      'Role-based gameplay',
      'Mobile application state management',
      'Voting and game phases',
      'Backend integration',
    ],
  },
  {
    id: 'driveease',
    index: '02',
    title: 'DriveEase',
    category: 'Full Stack Application · Team Project',
    featured: true,
    description:
      'A car rental platform where users can search vehicles, manage bookings, and make online payments. Cut admin dashboard load time by 80%.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Razorpay'],
    githubUrl: 'https://github.com/vedlathiya07/DriveEase.git',
    liveUrl: 'https://driveease-g70n.onrender.com/',
  },
  {
    id: 'wanderlust',
    index: '03',
    title: 'Wanderlust',
    category: 'Full Stack Application',
    description:
      'A travel accommodation platform where users can list properties, manage bookings with date-conflict detection, and share reviews.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Passport.js', 'Cloudinary'],
    githubUrl: 'https://github.com/vedlathiya07/Wanderlust.git',
    liveUrl: 'https://wanderlust-ir39.onrender.com/listings',
  },
  {
    id: 'car-price',
    index: '04',
    title: 'Car Price Predictor',
    category: 'Machine Learning',
    description:
      'A machine learning application that estimates used car prices (R² = 0.92) based on vehicle information through a Flask API.',
    technologies: ['Python', 'Flask', 'Scikit-Learn', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/vedlathiya07/car-price-predictor.git',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    summary: 'Cross-platform Android app architecture, state synchronization, and native animations.',
    primary: true,
    items: [
      { name: 'React Native', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'React Navigation' },
      { name: 'Zustand' },
      { name: 'Reanimated' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Responsive component systems, semantic markup, and server-rendered templates.',
    primary: true,
    items: [
      { name: 'React.js', highlight: true },
      { name: 'JavaScript', highlight: true },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Bootstrap' },
      { name: 'EJS' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary: 'RESTful APIs, real-time Socket.IO events, and authentication flows.',
    primary: true,
    items: [
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: true },
      { name: 'REST APIs' },
      { name: 'Socket.IO', highlight: true },
      { name: 'JWT' },
      { name: 'Passport.js' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Services',
    summary: 'Document and relational data modeling alongside cloud media and payment integrations.',
    items: [
      { name: 'MongoDB', highlight: true },
      { name: 'SQL' },
      { name: 'Firebase' },
      { name: 'Cloudinary' },
      { name: 'Razorpay' },
    ],
  },
  {
    id: 'ml',
    title: 'Programming & Machine Learning',
    summary: 'Core systems languages and regression modeling pipelines.',
    items: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'Scikit-Learn' },
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Version control, API verification, and cloud deployment workflows.',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Postman' },
      { name: 'Render' },
    ],
  },
];

export const ABOUT_INFO = {
  bio: [
    "I'm an Information Technology student at L.D. College of Engineering, Ahmedabad. I build web and mobile applications, work on backend systems, and focus on how real-time data, state management, and user interfaces work together.",
    'My recent work spans cross-platform mobile development in React Native and TypeScript, full-stack MERN applications with payment and media integrations, and machine learning APIs with Python and Flask.',
  ],
  education: {
    degree: 'Bachelor of Engineering in Information Technology',
    institution: 'L.D. College of Engineering, Ahmedabad',
    duration: '2023–2027',
    cgpa: '8.89',
    dsa: '50+ LeetCode problems',
  },
};
