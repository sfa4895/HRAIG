export interface User {
  _id: string;
  email: string;
  name: string;
  avatar?: string;
  language: 'uz' | 'ru';
  skills: Skill[];
  goals: string[];
  experience: string;
  interests: string[];
}

export interface Skill {
  _id: string;
  name: string;
  level: number; // 0-5
  category: string;
}

export interface Resource {
  _id: string;
  title: string;
  description: string;
  type: 'course' | 'project' | 'competition' | 'internship' | 'grant' | 'job';
  provider: string;
  duration: string;
  price: string;
  language: string;
  level: string;
  skills: string[];
  deadline?: string;
  location?: string;
  matchPercentage?: number;
}

export interface PlanItem {
  _id: string;
  title: string;
  description: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'blocked';
  priority: 'low' | 'medium' | 'high';
  deadline: string;
  skills: string[];
  resources: Resource[];
  subtasks: SubTask[];
}

export interface SubTask {
  _id: string;
  title: string;
  completed: boolean;
}

export interface ChatMessage {
  _id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: string;
  suggestions?: string[];
}

export interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  type: 'conference' | 'workshop' | 'webinar' | 'deadline';
}