import api from './api';

export interface Candidate {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  bio: string;
  avatar?: string;
  skills: {
    name: string;
    level: number;
    verified: boolean;
  }[];
  experience: {
    company: string;
    position: string;
    duration: string;
    current: boolean;
  }[];
  education: {
    institution: string;
    degree: string;
    field: string;
    year: string;
  }[];
  languages: {
    name: string;
    level: string;
  }[];
  expectedSalary: {
    min: number;
    max: number;
    currency: string;
  };
  availability: 'immediate' | 'two-weeks' | 'one-month' | 'negotiable';
  workType: ('full-time' | 'part-time' | 'contract' | 'remote')[];
  matchScore?: number;
  lastActive: string;
  status: 'active' | 'inactive' | 'hired';
}

// Description: Search candidates
// Endpoint: POST /api/candidates/search
// Request: { query: string, filters: object }
// Response: { candidates: Candidate[], total: number }
export const searchCandidates = (searchData: { query: string; filters: any }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        candidates: [
          {
            _id: '1',
            firstName: 'Akmal',
            lastName: 'Karimov',
            email: 'akmal@example.com',
            phone: '+998901234567',
            location: 'Toshkent',
            title: 'Frontend Developer',
            bio: 'Tajribali frontend developer',
            avatar: '/api/placeholder/60/60',
            skills: [
              { name: 'React', level: 4, verified: true },
              { name: 'JavaScript', level: 5, verified: true },
              { name: 'TypeScript', level: 3, verified: false }
            ],
            experience: [
              {
                company: 'TechCorp',
                position: 'Junior Developer',
                duration: '2 yil',
                current: false
              }
            ],
            education: [
              {
                institution: 'TATU',
                degree: 'Bakalavr',
                field: 'Kompyuter injiniringi',
                year: '2022'
              }
            ],
            languages: [
              { name: 'O\'zbek', level: 'Ona tili' },
              { name: 'Ingliz', level: 'B2' }
            ],
            expectedSalary: { min: 8, max: 12, currency: 'mln so\'m' },
            availability: 'two-weeks',
            workType: ['full-time', 'remote'],
            matchScore: 85,
            lastActive: '2024-01-20',
            status: 'active'
          },
          {
            _id: '2',
            firstName: 'Nilufar',
            lastName: 'Tosheva',
            email: 'nilufar@example.com',
            phone: '+998901234568',
            location: 'Samarqand',
            title: 'Backend Developer',
            bio: 'Node.js va Python bilan ishlayman',
            avatar: '/api/placeholder/60/60',
            skills: [
              { name: 'Node.js', level: 4, verified: true },
              { name: 'Python', level: 3, verified: false },
              { name: 'MongoDB', level: 4, verified: true }
            ],
            experience: [
              {
                company: 'DataSoft',
                position: 'Backend Developer',
                duration: '1.5 yil',
                current: true
              }
            ],
            education: [
              {
                institution: 'SamDU',
                degree: 'Magistr',
                field: 'Dasturiy injiniring',
                year: '2023'
              }
            ],
            languages: [
              { name: 'O\'zbek', level: 'Ona tili' },
              { name: 'Ingliz', level: 'B1' },
              { name: 'Rus', level: 'B2' }
            ],
            expectedSalary: { min: 10, max: 15, currency: 'mln so\'m' },
            availability: 'one-month',
            workType: ['full-time'],
            matchScore: 78,
            lastActive: '2024-01-19',
            status: 'active'
          }
        ],
        total: 2
      });
    }, 500);
  });
};

// Description: Get candidate details
// Endpoint: GET /api/candidates/:id
// Request: {}
// Response: { candidate: Candidate }
export const getCandidateDetails = (id: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        candidate: {
          _id: id,
          firstName: 'Akmal',
          lastName: 'Karimov',
          email: 'akmal@example.com',
          phone: '+998901234567',
          location: 'Toshkent',
          title: 'Frontend Developer',
          bio: 'Tajribali frontend developer',
          skills: [
            { name: 'React', level: 4, verified: true },
            { name: 'JavaScript', level: 5, verified: true }
          ],
          experience: [],
          education: [],
          languages: [],
          expectedSalary: { min: 8, max: 12, currency: 'mln so\'m' },
          availability: 'two-weeks',
          workType: ['full-time', 'remote'],
          lastActive: '2024-01-20',
          status: 'active'
        }
      });
    }, 500);
  });
};

// Description: Save candidate to shortlist
// Endpoint: POST /api/candidates/:id/shortlist
// Request: {}
// Response: { success: boolean, message: string }
export const shortlistCandidate = (id: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Nomzod qisqa ro\'yxatga qo\'shildi!'
      });
    }, 500);
  });
};