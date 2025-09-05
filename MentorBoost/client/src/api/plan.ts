import api from './api';
import { PlanItem } from '@/types';

// Description: Get user's learning plan
// Endpoint: GET /api/plan
// Request: {}
// Response: { plan: PlanItem[] }
export const getPlan = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        plan: [
          {
            _id: '1',
            title: 'Complete React Advanced Course',
            description: 'Finish the advanced React course to improve frontend skills',
            status: 'in_progress',
            priority: 'high',
            deadline: '2024-02-01',
            skills: ['React', 'JavaScript'],
            resources: [],
            subtasks: [
              { _id: '1', title: 'Watch lectures 1-5', completed: true },
              { _id: '2', title: 'Complete project assignment', completed: false },
              { _id: '3', title: 'Take final exam', completed: false }
            ]
          },
          {
            _id: '2',
            title: 'Apply for Internships',
            description: 'Submit applications to 5 tech companies',
            status: 'not_started',
            priority: 'medium',
            deadline: '2024-01-25',
            skills: ['Resume Writing', 'Interview Skills'],
            resources: [],
            subtasks: [
              { _id: '4', title: 'Update resume', completed: false },
              { _id: '5', title: 'Write cover letters', completed: false },
              { _id: '6', title: 'Submit applications', completed: false }
            ]
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/plan');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Update plan item status
// Endpoint: PUT /api/plan/:id
// Request: { status: string, progress?: number }
// Response: { success: boolean, item: PlanItem }
export const updatePlanItem = async (itemId: string, updates: Partial<PlanItem>) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        item: { _id: itemId, ...updates }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/plan/${itemId}`, updates);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};