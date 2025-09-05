import api from './api';

export interface HiringCandidate {
  _id: string;
  candidateId: string;
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  jobTitle: string;
  appliedDate: string;
  status: 'yangi' | 'skrining' | 'test' | 'intervyu-1' | 'intervyu-2' | 'taklif' | 'qabul' | 'rad';
  stage: string;
  notes: string;
  rating?: number;
  nextAction?: string;
  nextActionDate?: string;
  interviewer?: string;
  documents: {
    cv?: string;
    coverLetter?: string;
    portfolio?: string;
  };
}

export interface HiringPipeline {
  stages: {
    [key: string]: HiringCandidate[];
  };
  stats: {
    total: number;
    new: number;
    inProgress: number;
    hired: number;
    rejected: number;
  };
}

// Description: Get hiring pipeline
// Endpoint: GET /api/hiring/pipeline
// Request: {}
// Response: { pipeline: HiringPipeline }
export const getHiringPipeline = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        pipeline: {
          stages: {
            'yangi': [
              {
                _id: '1',
                candidateId: '1',
                jobId: '1',
                candidateName: 'Akmal Karimov',
                candidateEmail: 'akmal@example.com',
                candidatePhone: '+998901234567',
                jobTitle: 'Frontend Developer',
                appliedDate: '2024-01-20',
                status: 'yangi',
                stage: 'Yangi ariza',
                notes: 'Yaxshi CV, React tajribasi bor',
                documents: {
                  cv: '/documents/akmal-cv.pdf',
                  coverLetter: 'Cover letter text...'
                }
              }
            ],
            'skrining': [
              {
                _id: '2',
                candidateId: '2',
                jobId: '1',
                candidateName: 'Nilufar Tosheva',
                candidateEmail: 'nilufar@example.com',
                candidatePhone: '+998901234568',
                jobTitle: 'Frontend Developer',
                appliedDate: '2024-01-18',
                status: 'skrining',
                stage: 'Skrining',
                notes: 'Telefon suhbati o\'tkazildi',
                rating: 4,
                nextAction: 'Texnik test yuborish',
                nextActionDate: '2024-01-25'
              }
            ],
            'test': [],
            'intervyu-1': [
              {
                _id: '3',
                candidateId: '3',
                jobId: '2',
                candidateName: 'Bobur Aliyev',
                candidateEmail: 'bobur@example.com',
                candidatePhone: '+998901234569',
                jobTitle: 'Backend Developer',
                appliedDate: '2024-01-15',
                status: 'intervyu-1',
                stage: 'Birinchi intervyu',
                notes: 'Texnik bilimi yaxshi',
                rating: 5,
                interviewer: 'Akmal Karimov',
                nextAction: 'Ikkinchi intervyu',
                nextActionDate: '2024-01-26'
              }
            ],
            'intervyu-2': [],
            'taklif': [],
            'qabul': [
              {
                _id: '4',
                candidateId: '4',
                jobId: '1',
                candidateName: 'Madina Rahimova',
                candidateEmail: 'madina@example.com',
                candidatePhone: '+998901234570',
                jobTitle: 'Frontend Developer',
                appliedDate: '2024-01-10',
                status: 'qabul',
                stage: 'Qabul qilindi',
                notes: 'Ajoyib nomzod, ishga qabul qilindi',
                rating: 5
              }
            ],
            'rad': []
          },
          stats: {
            total: 4,
            new: 1,
            inProgress: 2,
            hired: 1,
            rejected: 0
          }
        }
      });
    }, 500);
  });
};

// Description: Update candidate status in hiring pipeline
// Endpoint: PUT /api/hiring/candidates/:id/status
// Request: { status: string, notes?: string, rating?: number }
// Response: { success: boolean, message: string }
export const updateCandidateStatus = (id: string, data: { status: string; notes?: string; rating?: number }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Nomzod holati yangilandi!'
      });
    }, 500);
  });
};

// Description: Add notes to candidate
// Endpoint: POST /api/hiring/candidates/:id/notes
// Request: { notes: string }
// Response: { success: boolean, message: string }
export const addCandidateNotes = (id: string, notes: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Izoh qo\'shildi!'
      });
    }, 500);
  });
};

// Description: Schedule interview
// Endpoint: POST /api/hiring/candidates/:id/interview
// Request: { date: string, time: string, interviewer: string, type: string }
// Response: { success: boolean, message: string }
export const scheduleInterview = (id: string, data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Intervyu rejalashtirildi!'
      });
    }, 500);
  });
};