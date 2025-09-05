import api from './api';

export interface ReportData {
  jobPostings: {
    total: number;
    active: number;
    closed: number;
    draft: number;
    thisMonth: number;
    lastMonth: number;
  };
  applications: {
    total: number;
    thisMonth: number;
    lastMonth: number;
    byStatus: {
      [key: string]: number;
    };
  };
  candidates: {
    total: number;
    active: number;
    hired: number;
    averageTimeToHire: number;
  };
  performance: {
    viewsPerJob: number;
    applicationsPerJob: number;
    hireRate: number;
    responseTime: number;
  };
  trends: {
    applications: { month: string; count: number }[];
    hires: { month: string; count: number }[];
  };
}

// Description: Get analytics dashboard data
// Endpoint: GET /api/reports/dashboard
// Request: {}
// Response: { data: ReportData }
export const getDashboardReports = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          jobPostings: {
            total: 25,
            active: 15,
            closed: 8,
            draft: 2,
            thisMonth: 8,
            lastMonth: 5
          },
          applications: {
            total: 156,
            thisMonth: 45,
            lastMonth: 32,
            byStatus: {
              'yangi': 25,
              'skrining': 18,
              'test': 12,
              'intervyu': 8,
              'qabul': 15,
              'rad': 78
            }
          },
          candidates: {
            total: 89,
            active: 67,
            hired: 15,
            averageTimeToHire: 18
          },
          performance: {
            viewsPerJob: 125,
            applicationsPerJob: 6.2,
            hireRate: 9.6,
            responseTime: 2.5
          },
          trends: {
            applications: [
              { month: 'Oktabr', count: 28 },
              { month: 'Noyabr', count: 32 },
              { month: 'Dekabr', count: 41 },
              { month: 'Yanvar', count: 45 }
            ],
            hires: [
              { month: 'Oktabr', count: 3 },
              { month: 'Noyabr', count: 4 },
              { month: 'Dekabr', count: 6 },
              { month: 'Yanvar', count: 8 }
            ]
          }
        }
      });
    }, 500);
  });
};

// Description: Get job posting performance report
// Endpoint: GET /api/reports/job-performance/:id
// Request: {}
// Response: { data: object }
export const getJobPerformanceReport = (jobId: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          jobId,
          title: 'Frontend Developer',
          views: 245,
          applications: 18,
          interviews: 5,
          hires: 1,
          averageRating: 4.2,
          timeToFill: 25,
          topSources: [
            { source: 'Kompaniya sayti', count: 8 },
            { source: 'LinkedIn', count: 5 },
            { source: 'Telegram', count: 3 },
            { source: 'Tavsiya', count: 2 }
          ]
        }
      });
    }, 500);
  });
};

// Description: Export report data
// Endpoint: GET /api/reports/export
// Request: { type: string, format: string, dateRange: object }
// Response: { success: boolean, downloadUrl: string }
export const exportReport = (data: { type: string; format: string; dateRange: any }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        downloadUrl: '/api/downloads/report-' + Date.now() + '.' + data.format
      });
    }, 1000);
  });
};