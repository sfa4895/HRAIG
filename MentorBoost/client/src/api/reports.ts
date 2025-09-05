import api from './api';

// Description: Get user progress reports
// Endpoint: GET /api/reports/progress
// Request: { period?: string }
// Response: { report: object }
export const getProgressReport = async (period: string = 'monthly') => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        report: {
          period,
          completionRate: 78,
          timeSpent: 45, // hours
          skillsImproved: 6,
          coursesCompleted: 3,
          certificatesEarned: 2,
          skillProgress: [
            { skill: 'JavaScript', improvement: 15 },
            { skill: 'React', improvement: 25 },
            { skill: 'Node.js', improvement: 10 },
            { skill: 'Python', improvement: 20 }
          ],
          weeklyActivity: [
            { week: 'Week 1', hours: 8 },
            { week: 'Week 2', hours: 12 },
            { week: 'Week 3', hours: 10 },
            { week: 'Week 4', hours: 15 }
          ]
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/reports/progress', { params: { period } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Export report as PDF
// Endpoint: GET /api/reports/export
// Request: { type: string, period: string }
// Response: { downloadUrl: string }
export const exportReport = async (type: string, period: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        downloadUrl: '/api/reports/download/report.pdf'
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/reports/export', { params: { type, period } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};