import api from './api';
import { Skill } from '@/types';

// Description: Get user skills
// Endpoint: GET /api/skills
// Request: {}
// Response: { skills: Skill[] }
export const getSkills = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        skills: [
          { _id: '1', name: 'JavaScript', level: 4, category: 'Programming' },
          { _id: '2', name: 'React', level: 3, category: 'Frontend' },
          { _id: '3', name: 'Node.js', level: 2, category: 'Backend' },
          { _id: '4', name: 'Python', level: 3, category: 'Programming' },
          { _id: '5', name: 'Machine Learning', level: 1, category: 'AI/ML' },
          { _id: '6', name: 'UI/UX Design', level: 2, category: 'Design' }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/skills');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Update skill level
// Endpoint: PUT /api/skills/:id
// Request: { level: number }
// Response: { success: boolean, skill: Skill }
export const updateSkillLevel = async (skillId: string, level: number) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        skill: { _id: skillId, level }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/skills/${skillId}`, { level });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};