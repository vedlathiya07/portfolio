export type ProjectId = 'mafia' | 'driveease' | 'wanderlust' | 'car-price';

export interface Project {
  id: ProjectId;
  title: string;
  category: string;
  status?: string;
  description: string;
  technologies: string[];
  additionalTechnologies?: string[];
  capabilities?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const SITE_META = {
  name: 'Ved Lathiya',
  monogram: 'VL',
  role: 'Full Stack & React Native Developer',
  heroSummary:
    'I build mobile apps and web applications, from the user interface to the APIs behind them.',
  location: 'Ahmedabad, India',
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
    title: 'Mafia: After Dark',
    category: 'Mobile Application',
    status: 'In Development',
    description:
      'A multiplayer Android game built with React Native and TypeScript. Players join private rooms, receive secret roles and vote to identify the mafia.',
    technologies: ['React Native', 'TypeScript', 'Socket.IO', 'Node.js', 'Zustand'],
    additionalTechnologies: [
      'Express.js',
      'React Navigation',
      'WebRTC',
      'Reanimated',
      'AsyncStorage',
    ],
    capabilities: [
      'Private room creation and joining',
      'Real-time player synchronization',
      'Private role assignment',
      'Day and night game phases',
      'Voting and elimination',
      'Session recovery',
    ],
  },
  {
    id: 'driveease',
    title: 'DriveEase',
    category: 'Full Stack Application · Team Project',
    description:
      'A car rental platform where users can find vehicles, manage bookings and pay online through Razorpay.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Razorpay'],
    githubUrl: 'https://github.com/vedlathiya07/DriveEase',
    liveUrl: 'https://driveease-g70n.onrender.com/',
  },
  {
    id: 'wanderlust',
    title: 'Wanderlust',
    category: 'Full Stack Application',
    description:
      'A travel accommodation platform with property listings, booking management, date-conflict detection and reviews.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Passport.js', 'Cloudinary'],
    githubUrl: 'https://github.com/vedlathiya07/Wanderlust',
    liveUrl: 'https://wanderlust-ir39.onrender.com/listings',
  },
  {
    id: 'car-price',
    title: 'Car Price Predictor',
    category: 'Machine Learning',
    description:
      'A Flask application that estimates used car prices using a machine learning model with an R² score of 0.92.',
    technologies: ['Python', 'Flask', 'Scikit-Learn', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/vedlathiya07/car-price-predictor',
  },
];

export const PRIMARY_EXPERTISE = [
  { name: 'React Native', context: 'Android mobile apps' },
  { name: 'React', context: 'Web interfaces' },
  { name: 'TypeScript', context: 'Type-safe architecture' },
  { name: 'Node.js', context: 'APIs & real-time servers' },
  { name: 'MongoDB', context: 'Document databases' },
] as const;

export const SUPPORTING_SKILLS: SkillGroup[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    items: ['React Native', 'TypeScript', 'React Navigation', 'Zustand', 'Reanimated'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'EJS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'JWT', 'Passport.js'],
  },
  {
    id: 'databases',
    title: 'Databases & Services',
    items: ['MongoDB', 'SQL', 'Firebase', 'Cloudinary', 'Razorpay'],
  },
  {
    id: 'ml',
    title: 'Programming & Machine Learning',
    items: ['Python', 'Java', 'C', 'C++', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Postman', 'Render'],
  },
];

export const ABOUT_INFO = {
  bio: [
    "I'm an Information Technology student at L.D. College of Engineering, Ahmedabad. I started with web development and have since been building mobile applications with React Native.",
    'I particularly enjoy working on backend systems, real-time features and understanding how applications work behind the scenes.',
  ],
  education: {
    degree: 'B.E. in Information Technology',
    institution: 'L.D. College of Engineering, Ahmedabad',
    duration: '2023–2027',
    cgpa: '8.89',
    dsa: '50+ LeetCode problems',
  },
};
