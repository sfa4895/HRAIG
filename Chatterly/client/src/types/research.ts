export interface Researcher {
  _id: string;
  name: string;
  email: string;
  dateOfBirth?: Date;
  country: string;
  city: string;
  phone?: string;
  languages: string[];
  
  // Academic Status
  educationLevel: 'bachelor' | 'master' | 'phd' | 'postdoc' | 'professor';
  institution: string;
  faculty: string;
  department: string;
  position: string;
  
  // Research Areas
  mainField: string;
  subFields: string[];
  methodologies: string[];
  tools: string[];
  
  // Publications
  publications: Publication[];
  books: Book[];
  conferences: Conference[];
  patents: Patent[];
  
  // Current Research
  currentProject?: ResearchProject;
  
  // Goals and Preferences
  goals: string[];
  preferredJournals: string[];
  grantInterests: string[];
  collaborationPreferences: string[];
  
  // Skills
  academicWritingLevel: 'beginner' | 'intermediate' | 'advanced';
  statisticsLevel: 'beginner' | 'intermediate' | 'advanced';
  programmingSkills: string[];
  
  // Settings
  preferredLanguage: string;
  notificationSettings: NotificationSettings;
  
  createdAt: Date;
  updatedAt: Date;
}

export interface Publication {
  _id: string;
  title: string;
  doi?: string;
  journal: string;
  year: number;
  authors: string[];
  citations: number;
}

export interface Book {
  _id: string;
  title: string;
  isbn?: string;
  publisher: string;
  year: number;
  authors: string[];
}

export interface Conference {
  _id: string;
  name: string;
  year: number;
  role: 'speaker' | 'coauthor' | 'attendee';
  presentation?: string;
}

export interface Patent {
  _id: string;
  title: string;
  patentNumber: string;
  year: number;
  inventors: string[];
}

export interface ResearchProject {
  _id: string;
  title: string;
  description: string;
  stage: 'planning' | 'data_collection' | 'analysis' | 'writing' | 'review';
  deadline?: Date;
  collaborators: string[];
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationSettings {
  newPublications: boolean;
  deadlines: boolean;
  grants: boolean;
  collaborations: boolean;
  emailFrequency: 'daily' | 'weekly' | 'monthly';
}

export interface ResearchRecommendation {
  _id: string;
  type: 'publication' | 'methodology' | 'collaboration' | 'grant' | 'conference';
  title: string;
  description: string;
  relevanceScore: number;
  source: string;
  url?: string;
  deadline?: Date;
  createdAt: Date;
}

export interface ResearchIdea {
  _id: string;
  title: string;
  description: string;
  field: string;
  keywords: string[];
  noveltyScore: number;
  feasibilityScore: number;
  generatedAt: Date;
}