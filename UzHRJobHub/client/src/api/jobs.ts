import api from './api';

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  remote: boolean;
  description: string;
  requirements: string[];
  skills: string[];
  postedDate: string;
  deadline: string;
  matchPercentage?: number;
  logo?: string;
}

// Description: Get job recommendations for user
// Endpoint: GET /api/jobs/recommendations
// Request: {}
// Response: { jobs: Job[] }
export const getJobRecommendations = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        jobs: [
          {
            _id: '1',
            title: 'Frontend Developer',
            company: 'TechCorp',
            location: 'Toshkent',
            salary: '8-12 mln so\'m',
            type: 'To\'liq vaqt',
            remote: true,
            description: 'React va TypeScript bilan ishlash',
            requirements: ['React', 'TypeScript', '2+ yil tajriba'],
            skills: ['React', 'JavaScript', 'CSS'],
            postedDate: '2024-01-15',
            deadline: '2024-02-15',
            matchPercentage: 85,
            logo: '/api/placeholder/40/40'
          },
          {
            _id: '2',
            title: 'Backend Developer',
            company: 'DataSoft',
            location: 'Samarqand',
            salary: '10-15 mln so\'m',
            type: 'To\'liq vaqt',
            remote: false,
            description: 'Node.js va MongoDB bilan backend yaratish',
            requirements: ['Node.js', 'MongoDB', '3+ yil tajriba'],
            skills: ['Node.js', 'MongoDB', 'Express'],
            postedDate: '2024-01-10',
            deadline: '2024-02-10',
            matchPercentage: 78,
            logo: '/api/placeholder/40/40'
          }
        ]
      });
    }, 500);
  });
};

// Description: Search jobs with filters
// Endpoint: POST /api/jobs/search
// Request: { query: string, filters: object }
// Response: { jobs: Job[], total: number }
export const searchJobs = (searchData: { query: string; filters: any }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        jobs: [
          {
            _id: '3',
            title: 'Full Stack Developer',
            company: 'InnovateTech',
            location: 'Toshkent',
            salary: '12-18 mln so\'m',
            type: 'To\'liq vaqt',
            remote: true,
            description: 'Full stack development with modern technologies',
            requirements: ['React', 'Node.js', '3+ yil tajriba'],
            skills: ['React', 'Node.js', 'PostgreSQL'],
            postedDate: '2024-01-12',
            deadline: '2024-02-12',
            matchPercentage: 92,
            logo: '/api/placeholder/40/40'
          }
        ],
        total: 1
      });
    }, 500);
  });
};

// Description: Apply to a job
// Endpoint: POST /api/jobs/apply
// Request: { jobId: string, coverLetter?: string }
// Response: { success: boolean, message: string }
export const applyToJob = (data: { jobId: string; coverLetter?: string }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Ariza muvaffaqiyatli yuborildi!'
      });
    }, 500);
  });
};