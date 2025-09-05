import api from './api';
import { Resource } from '@/types';

// Description: Get recommended resources
// Endpoint: GET /api/resources/recommendations
// Request: { type?: string, filters?: object }
// Response: { resources: Resource[] }
export const getRecommendations = async (type?: string, filters?: any) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        resources: [
          {
            _id: '1',
            title: 'Advanced React Development',
            description: 'Master React with hooks, context, and performance optimization',
            type: 'course',
            provider: 'TechEdu',
            duration: '8 weeks',
            price: 'Free',
            language: 'English',
            level: 'Intermediate',
            skills: ['React', 'JavaScript'],
            matchPercentage: 95
          },
          {
            _id: '2',
            title: 'Full Stack Web Development Internship',
            description: 'Work on real projects with experienced mentors',
            type: 'internship',
            provider: 'StartupHub',
            duration: '3 months',
            price: 'Paid',
            language: 'Uzbek',
            level: 'Intermediate',
            skills: ['React', 'Node.js', 'MongoDB'],
            deadline: '2024-02-15',
            location: 'Tashkent',
            matchPercentage: 88
          },
          {
            _id: '3',
            title: 'AI/ML Coding Competition',
            description: 'Compete with developers worldwide in machine learning challenges',
            type: 'competition',
            provider: 'CodeChallenge',
            duration: '1 week',
            price: 'Free',
            language: 'English',
            level: 'Advanced',
            skills: ['Python', 'Machine Learning'],
            deadline: '2024-01-30',
            matchPercentage: 72
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/resources/recommendations', { params: { type, ...filters } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};