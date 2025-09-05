import api from './api';

export interface Application {
  _id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  status: 'yuborildi' | 'korib-chiqilmoqda' | 'test' | 'intervyu' | 'taklif' | 'qabul' | 'rad';
  appliedDate: string;
  lastUpdate: string;
  coverLetter?: string;
  notes?: string;
}

// Description: Get user applications
// Endpoint: GET /api/applications
// Request: {}
// Response: { applications: Application[] }
export const getUserApplications = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        applications: [
          {
            _id: '1',
            jobId: '1',
            jobTitle: 'Frontend Developer',
            company: 'TechCorp',
            status: 'intervyu',
            appliedDate: '2024-01-15',
            lastUpdate: '2024-01-20',
            coverLetter: 'Men bu lavozimga juda qiziqaman...'
          },
          {
            _id: '2',
            jobId: '2',
            jobTitle: 'Backend Developer',
            company: 'DataSoft',
            status: 'korib-chiqilmoqda',
            appliedDate: '2024-01-10',
            lastUpdate: '2024-01-12'
          },
          {
            _id: '3',
            jobId: '3',
            jobTitle: 'Full Stack Developer',
            company: 'InnovateTech',
            status: 'qabul',
            appliedDate: '2024-01-05',
            lastUpdate: '2024-01-25'
          }
        ]
      });
    }, 500);
  });
};

// Description: Update application status
// Endpoint: PUT /api/applications/:id/status
// Request: { status: string }
// Response: { success: boolean, message: string }
export const updateApplicationStatus = (applicationId: string, status: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Ariza holati yangilandi!'
      });
    }, 500);
  });
};