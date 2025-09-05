import api from './api';

export interface UserProfile {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  bio: string;
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  languages: Language[];
  completionPercentage: number;
  avatar?: string;
}

export interface Skill {
  _id: string;
  name: string;
  level: number;
  verified: boolean;
}

export interface Experience {
  _id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
}

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
  image?: string;
  startDate: string;
  endDate?: string;
}

export interface Language {
  _id: string;
  name: string;
  level: string;
}

// Description: Get user profile
// Endpoint: GET /api/profile
// Request: {}
// Response: { profile: UserProfile }
export const getUserProfile = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        profile: {
          _id: '1',
          firstName: 'Akmal',
          lastName: 'Karimov',
          email: 'akmal@example.com',
          phone: '+998901234567',
          location: 'Toshkent',
          title: 'Frontend Developer',
          bio: 'Tajribali frontend developer',
          completionPercentage: 75,
          skills: [
            { _id: '1', name: 'React', level: 4, verified: true },
            { _id: '2', name: 'JavaScript', level: 5, verified: true },
            { _id: '3', name: 'TypeScript', level: 3, verified: false }
          ],
          experience: [
            {
              _id: '1',
              company: 'TechCorp',
              position: 'Junior Developer',
              startDate: '2022-01-01',
              endDate: '2023-12-31',
              current: false,
              description: 'Frontend development with React'
            }
          ],
          education: [
            {
              _id: '1',
              institution: 'TATU',
              degree: 'Bakalavr',
              field: 'Kompyuter injiniringi',
              startDate: '2018-09-01',
              endDate: '2022-06-30'
            }
          ],
          projects: [
            {
              _id: '1',
              title: 'E-commerce Platform',
              description: 'React bilan yaratilgan onlayn do\'kon',
              technologies: ['React', 'Node.js', 'MongoDB'],
              startDate: '2023-01-01',
              endDate: '2023-06-30'
            }
          ],
          languages: [
            { _id: '1', name: 'O\'zbek', level: 'Ona tili' },
            { _id: '2', name: 'Ingliz', level: 'B2' },
            { _id: '3', name: 'Rus', level: 'B1' }
          ]
        }
      });
    }, 500);
  });
};

// Description: Update user profile
// Endpoint: PUT /api/profile
// Request: { profile: Partial<UserProfile> }
// Response: { success: boolean, message: string }
export const updateUserProfile = (profileData: Partial<UserProfile>) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Profil muvaffaqiyatli yangilandi!'
      });
    }, 500);
  });
};