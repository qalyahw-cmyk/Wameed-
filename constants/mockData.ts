import { User, Idea, Event, Chat, TrainingLesson } from '../types';

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'Fatima Al-Mansoori',
    headline: 'AI Engineering Student | ML Projects | Seeking Startup Collaboration',
    avatar: 'https://picsum.photos/id/1027/200/200',
    bio: 'Passionate about leveraging machine learning to solve real-world problems in the UAE. Co-founder of a university AI club. Eager to connect with entrepreneurs.',
    specialties: ['Machine Learning', 'Python', 'Data Analysis', 'Computer Vision'],
  },
  {
    id: 2,
    name: 'Ahmed Al-Kaabi',
    headline: 'Serial Entrepreneur | Tech Investor | Mentor',
    avatar: 'https://picsum.photos/id/1005/200/200',
    bio: 'Founder of two successful tech startups. Now investing in and mentoring the next generation of UAE innovators. Looking for disruptive ideas in FinTech and EdTech.',
    specialties: ['Venture Capital', 'Product Management', 'Startup Growth', 'FinTech'],
  },
   {
    id: 3,
    name: 'Layla Ibrahim',
    headline: 'UX/UI Designer | Freelancer | Passionate about EdTech',
    avatar: 'https://picsum.photos/id/1011/200/200',
    bio: 'Creating intuitive and beautiful user experiences for digital products. Interested in collaborating on projects that make a social impact.',
    specialties: ['UI/UX Design', 'Figma', 'Prototyping', 'User Research'],
  },
];

export const loggedInUser: User = mockUsers[0];

export const mockIdeas: Idea[] = [
  {
    id: 1,
    author: mockUsers[0],
    title: 'AI-Powered Arabic Language Tutor for Kids',
    description: 'An interactive mobile app that uses AI to teach children Arabic in a fun, gamified way. The app adapts to the child\'s learning pace and provides personalized feedback. We believe this can help preserve and promote the Arabic language among the new generation.',
    category: 'EdTech',
    needs: {
      skills: ['UX/UI Designer', 'Mobile App Developer (React Native)'],
      funding: 'AED 50,000',
      resources: ['Workspace Access'],
    },
    equity: '15% for founding partners',
  },
  {
    id: 2,
    author: {
      id: 4,
      name: 'Omar Hassan',
      headline: 'Sustainable Engineering Student | CleanTech Enthusiast',
      avatar: 'https://picsum.photos/id/1012/200/200',
      bio: 'Focused on creating sustainable solutions for urban environments.',
      specialties: ['Renewable Energy', 'CAD', 'Project Management'],
    },
    title: 'Smart Water Grid for Urban Areas',
    description: 'Developing an IoT-based system to monitor and manage water consumption in real-time for large buildings and communities, aiming to reduce waste by up to 30%. The system uses predictive analytics to identify leaks and suggest optimal usage patterns.',
    category: 'CleanTech',
    needs: {
      skills: ['IoT Engineer', 'Data Scientist', 'Marketing Specialist'],
      funding: 'AED 200,000',
    },
    equity: '20% for seed investment',
  },
];

export const mockEvents: Event[] = [
    { id: 1, title: 'UAE Innovates Pitch Competition', organization: 'Zayed University Innovation Club', date: 'Dec 15, 2024' },
    { id: 2, title: 'Workshop: From Idea to MVP', organization: 'Emiratipreneur Hub', date: 'Jan 10, 2025' },
];

export const mockTrainingLessons: TrainingLesson[] = [
    { id: 1, title: 'Venture Capital 101 for Founders', provider: 'Wameed Academy', level: 'Beginner' },
    { id: 2, title: 'Advanced Pitch Deck Design', provider: 'Wameed Academy', level: 'Intermediate' },
    { id: 3, title: 'Growth Hacking for Startups', provider: 'Innovate UAE', level: 'Advanced' },
];

export const mockChats: Chat[] = [
  {
    id: 1,
    user: mockUsers[1],
    messages: [
      { id: 1, sender: 'other', text: 'Fatima, I saw your AI Tutor idea. Very impressive. I\'d like to discuss potential mentorship.', timestamp: '10:30 AM' },
      { id: 2, sender: 'user', text: 'Thank you, Mr. Ahmed! I would be honored. When would be a good time to connect?', timestamp: '10:32 AM' },
    ]
  },
  {
    id: 2,
    user: mockUsers[2],
    messages: [
      { id: 1, sender: 'other', text: 'Hey, I\'m a UX designer and saw your post needing design help. Your project sounds amazing!', timestamp: 'Yesterday' },
    ]
  }
];