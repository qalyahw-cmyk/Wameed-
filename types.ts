export interface User {
  id: number;
  name: string;
  headline: string;
  avatar: string;
  bio: string;
  specialties: string[];
}

export interface Idea {
  id: number;
  author: User;
  title: string;
  description: string;
  category: string;
  needs: {
    skills: string[];
    funding?: string;
    resources?: string[];
  };
  equity?: string;
}

export interface Event {
  id: number;
  title: string;
  organization: string;
  date: string;
}

export interface TrainingLesson {
    id: number;
    title: string;
    provider: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ChatMessage {
    id: number;
    sender: 'user' | 'other';
    text: string;
    timestamp: string;
}

export interface Chat {
    id: number;
    user: User;
    messages: ChatMessage[];
}

export interface AI_Match {
    name: string;
    headline: string;
    matchReason: string;
}