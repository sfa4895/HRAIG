import api from './api';
import { User } from '@/types';

// Description: Get current user profile
// Endpoint: GET /api/user/profile
// Request: {}
// Response: { user: User }
export const getUserProfile = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: {
          _id: '1',
          email: 'user@example.com',
          name: 'Farux Sayidov',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          language: 'uz',
          skills: [
            { _id: '1', name: 'JavaScript', level: 4, category: 'Programming' },
            { _id: '2', name: 'React', level: 3, category: 'Frontend' },
            { _id: '3', name: 'Node.js', level: 2, category: 'Backend' }
          ],
          goals: ['Become Full Stack Developer', 'Learn AI/ML'],
          experience: 'Junior dasturchi  ',
          interests: ['Web Development', 'Machine Learning', 'Mobile Apps']
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/user/profile');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Update user profile
// Endpoint: PUT /api/user/profile
// Request: { user: Partial<User> }
// Response: { success: boolean, user: User }
export const updateUserProfile = async (userData: Partial<User>) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        user: { ...userData, _id: '1' }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put('/api/user/profile', { user: userData });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};