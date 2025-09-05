import api from './api';

export interface JobPosting {
  _id: string;
  title: string;
  company: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  skills: string[];
  location: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  remote: boolean;
  experience: 'junior' | 'middle' | 'senior';
  deadline: string;
  status: 'draft' | 'published' | 'closed';
  applicationsCount: number;
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
}

// Description: Get company job postings
// Endpoint: GET /api/job-postings
// Request: {}
// Response: { jobPostings: JobPosting[] }
export const getJobPostings = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        jobPostings: [
          {
            _id: '1',
            title: 'Senior Frontend Developer',
            company: 'TechCorp',
            description: 'Biz tajribali frontend developerni qidiramiz...',
            requirements: ['React', 'TypeScript', '3+ yil tajriba'],
            responsibilities: ['UI komponentlar yaratish', 'API bilan ishlash'],
            skills: ['React', 'TypeScript', 'CSS'],
            location: 'Toshkent',
            salary: { min: 8, max: 15, currency: 'mln so\'m' },
            type: 'full-time',
            remote: true,
            experience: 'senior',
            deadline: '2024-03-15',
            status: 'published',
            applicationsCount: 25,
            viewsCount: 150,
            createdAt: '2024-01-15',
            updatedAt: '2024-01-20'
          },
          {
            _id: '2',
            title: 'Junior Backend Developer',
            company: 'TechCorp',
            description: 'Yangi boshlagan backend developerni qidiramiz...',
            requirements: ['Node.js', 'MongoDB', '1+ yil tajriba'],
            responsibilities: ['API yaratish', 'Database bilan ishlash'],
            skills: ['Node.js', 'MongoDB', 'Express'],
            location: 'Toshkent',
            salary: { min: 5, max: 8, currency: 'mln so\'m' },
            type: 'full-time',
            remote: false,
            experience: 'junior',
            deadline: '2024-03-20',
            status: 'published',
            applicationsCount: 12,
            viewsCount: 89,
            createdAt: '2024-01-10',
            updatedAt: '2024-01-18'
          }
        ]
      });
    }, 500);
  });
};

// Description: Create new job posting
// Endpoint: POST /api/job-postings
// Request: { jobPosting: Omit<JobPosting, '_id' | 'applicationsCount' | 'viewsCount' | 'createdAt' | 'updatedAt'> }
// Response: { success: boolean, message: string, jobPosting: JobPosting }
export const createJobPosting = (jobData: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Vakansiya muvaffaqiyatli yaratildi!',
        jobPosting: { ...jobData, _id: Date.now().toString() }
      });
    }, 500);
  });
};

// Description: Update job posting
// Endpoint: PUT /api/job-postings/:id
// Request: { jobPosting: Partial<JobPosting> }
// Response: { success: boolean, message: string }
export const updateJobPosting = (id: string, jobData: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Vakansiya muvaffaqiyatli yangilandi!'
      });
    }, 500);
  });
};

// Description: Delete job posting
// Endpoint: DELETE /api/job-postings/:id
// Request: {}
// Response: { success: boolean, message: string }
export const deleteJobPosting = (id: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Vakansiya o\'chirildi!'
      });
    }, 500);
  });
};