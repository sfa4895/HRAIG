import api from './api';
import { ChatRoom, Message, User } from '../types/chat';

// Description: Get all chat rooms for the current user
// Endpoint: GET /api/chat/rooms
// Request: {}
// Response: { rooms: ChatRoom[] }
export const getChatRooms = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        rooms: [
          {
            _id: '1',
            name: 'Informatika 1-kurs',
            type: 'guruh',
            description: 'Informatika fakulteti 1-kurs guruhi',
            participants: [],
            participantCount: 25,
            createdBy: 'teacher1',
            createdAt: new Date('2024-01-15'),
            lastMessage: {
              _id: 'msg1',
              content: 'Ertaga imtihon bo\'ladi',
              sender: {
                _id: 'teacher1',
                name: 'Aziza Karimova',
                email: 'aziza@university.uz',
                role: 'o\'qituvchi',
                faculty: 'Informatika',
                isOnline: true
              },
              chatRoom: '1',
              timestamp: new Date(),
              status: 'yetkazildi',
              type: 'text'
            },
            isPublic: true
          },
          {
            _id: '2',
            name: 'Matematika',
            type: 'fan',
            description: 'Matematika fani bo\'yicha muhokamalar',
            participants: [],
            participantCount: 45,
            createdBy: 'teacher2',
            createdAt: new Date('2024-01-10'),
            lastMessage: {
              _id: 'msg2',
              content: 'Yangi mavzu: Integrallar',
              sender: {
                _id: 'teacher2',
                name: 'Bobur Rahimov',
                email: 'bobur@university.uz',
                role: 'o\'qituvchi',
                faculty: 'Matematika',
                isOnline: false,
                lastSeen: new Date('2024-01-20T10:30:00')
              },
              chatRoom: '2',
              timestamp: new Date('2024-01-20T10:30:00'),
              status: 'o\'qildi',
              type: 'text'
            },
            isPublic: true
          },
          {
            _id: '3',
            name: 'Muhim e\'lonlar',
            type: 'e\'lon',
            description: 'Universitet e\'lonlari',
            participants: [],
            participantCount: 150,
            createdBy: 'admin1',
            createdAt: new Date('2024-01-01'),
            lastMessage: {
              _id: 'msg3',
              content: 'Stipendiya to\'lovi haqida',
              sender: {
                _id: 'admin1',
                name: 'Dekanat',
                email: 'dekanat@university.uz',
                role: 'o\'qituvchi',
                faculty: 'Ma\'muriyat',
                isOnline: true
              },
              chatRoom: '3',
              timestamp: new Date('2024-01-19T14:00:00'),
              status: 'yetkazildi',
              type: 'text'
            },
            isPublic: true
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/chat/rooms');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get messages for a specific chat room
// Endpoint: GET /api/chat/rooms/:roomId/messages
// Request: { roomId: string, page?: number, limit?: number }
// Response: { messages: Message[], hasMore: boolean }
export const getChatMessages = async (roomId: string, page = 1, limit = 50) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockMessages = [
        {
          _id: 'msg1',
          content: 'Assalomu alaykum, barcha talabalar!',
          sender: {
            _id: 'teacher1',
            name: 'Aziza Karimova',
            email: 'aziza@university.uz',
            role: 'o\'qituvchi',
            faculty: 'Informatika',
            isOnline: true
          },
          chatRoom: roomId,
          timestamp: new Date('2024-01-20T09:00:00'),
          status: 'o\'qildi',
          type: 'text'
        },
        {
          _id: 'msg2',
          content: 'Ertaga imtihon bo\'ladi, tayyor bo\'ling',
          sender: {
            _id: 'teacher1',
            name: 'Aziza Karimova',
            email: 'aziza@university.uz',
            role: 'o\'qituvchi',
            faculty: 'Informatika',
            isOnline: true
          },
          chatRoom: roomId,
          timestamp: new Date('2024-01-20T09:05:00'),
          status: 'yetkazildi',
          type: 'text'
        },
        {
          _id: 'msg3',
          content: 'Rahmat, ustoz! Tayyor bo\'lamiz 📚',
          sender: {
            _id: 'student1',
            name: 'Dilshod Toshmatov',
            email: 'dilshod@student.uz',
            role: 'talaba',
            faculty: 'Informatika',
            course: '1-kurs',
            isOnline: true
          },
          chatRoom: roomId,
          timestamp: new Date('2024-01-20T09:10:00'),
          status: 'o\'qildi',
          type: 'text'
        }
      ];
      resolve({
        messages: mockMessages,
        hasMore: false
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/chat/rooms/${roomId}/messages?page=${page}&limit=${limit}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Send a message to a chat room
// Endpoint: POST /api/chat/rooms/:roomId/messages
// Request: { roomId: string, content: string, type: 'text' | 'emoji' }
// Response: { message: Message }
export const sendMessage = async (roomId: string, content: string, type: 'text' | 'emoji' = 'text') => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        message: {
          _id: `msg_${Date.now()}`,
          content,
          sender: {
            _id: 'current_user',
            name: 'Siz',
            email: 'current@user.uz',
            role: 'talaba',
            faculty: 'Informatika',
            course: '1-kurs',
            isOnline: true
          },
          chatRoom: roomId,
          timestamp: new Date(),
          status: 'yuborildi',
          type
        }
      });
    }, 200);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/chat/rooms/${roomId}/messages`, { content, type });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Create a new chat room (teachers only)
// Endpoint: POST /api/chat/rooms
// Request: { name: string, type: 'guruh' | 'fan' | 'e\'lon', description?: string, isPublic: boolean }
// Response: { room: ChatRoom }
export const createChatRoom = async (data: { name: string; type: 'guruh' | 'fan' | 'e\'lon'; description?: string; isPublic: boolean }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        room: {
          _id: `room_${Date.now()}`,
          name: data.name,
          type: data.type,
          description: data.description,
          participants: [],
          participantCount: 1,
          createdBy: 'current_teacher',
          createdAt: new Date(),
          isPublic: data.isPublic
        }
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/chat/rooms', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Join a chat room
// Endpoint: POST /api/chat/rooms/:roomId/join
// Request: { roomId: string }
// Response: { success: boolean, message: string }
export const joinChatRoom = async (roomId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Xonaga muvaffaqiyatli qo\'shildingiz'
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/chat/rooms/${roomId}/join`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Leave a chat room
// Endpoint: POST /api/chat/rooms/:roomId/leave
// Request: { roomId: string }
// Response: { success: boolean, message: string }
export const leaveChatRoom = async (roomId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Xonadan muvaffaqiyatli chiqdingiz'
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/chat/rooms/${roomId}/leave`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get online users in a chat room
// Endpoint: GET /api/chat/rooms/:roomId/users
// Request: { roomId: string }
// Response: { users: User[] }
export const getRoomUsers = async (roomId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        users: [
          {
            _id: 'teacher1',
            name: 'Aziza Karimova',
            email: 'aziza@university.uz',
            role: 'o\'qituvchi',
            faculty: 'Informatika',
            isOnline: true
          },
          {
            _id: 'student1',
            name: 'Dilshod Toshmatov',
            email: 'dilshod@student.uz',
            role: 'talaba',
            faculty: 'Informatika',
            course: '1-kurs',
            isOnline: true
          },
          {
            _id: 'student2',
            name: 'Malika Abdullayeva',
            email: 'malika@student.uz',
            role: 'talaba',
            faculty: 'Informatika',
            course: '1-kurs',
            isOnline: false,
            lastSeen: new Date('2024-01-20T08:30:00')
          }
        ]
      });
    }, 400);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/chat/rooms/${roomId}/users`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};