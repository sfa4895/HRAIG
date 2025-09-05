import api from './api';
import { Event } from '@/types';

// Description: Get upcoming events
// Endpoint: GET /api/events
// Request: { type?: string, limit?: number }
// Response: { events: Event[] }
export const getEvents = async (type?: string, limit?: number) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        events: [
          {
            _id: '1',
            title: 'React Conference 2024',
            description: 'Join the biggest React conference of the year with industry experts',
            date: '2024-03-15T10:00:00Z',
            location: 'Tashkent, Uzbekistan',
            type: 'conference'
          },
          {
            _id: '2',
            title: 'JavaScript Workshop',
            description: 'Hands-on workshop covering advanced JavaScript concepts',
            date: '2024-02-20T14:00:00Z',
            location: 'Online',
            type: 'workshop'
          },
          {
            _id: '3',
            title: 'Career Development Webinar',
            description: 'Learn how to advance your tech career with expert advice',
            date: '2024-02-10T16:00:00Z',
            location: 'Online',
            type: 'webinar'
          },
          {
            _id: '4',
            title: 'Internship Application Deadline',
            description: 'Last day to apply for summer internship programs',
            date: '2024-02-05T23:59:00Z',
            location: 'Various',
            type: 'deadline'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/events', { params: { type, limit } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: RSVP to an event
// Endpoint: POST /api/events/:id/rsvp
// Request: { attending: boolean }
// Response: { success: boolean, message: string }
export const rsvpEvent = async (eventId: string, attending: boolean) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: attending ? 'Successfully registered for event' : 'Registration cancelled'
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/events/${eventId}/rsvp`, { attending });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};