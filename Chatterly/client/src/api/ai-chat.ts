import api from './api';
import { AIMessage, AIConversation } from '../types/ai-chat';

// Description: Send message to AI and get response
// Endpoint: POST /api/ai/chat
// Request: { message: string, conversationId?: string }
// Response: { message: AIMessage, conversationId: string }
export const sendAIMessage = async (message: string, conversationId?: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        "Assalomu alaykum! Men sizga qanday yordam bera olaman?",
        "Bu juda qiziq savol. Keling, buni batafsil ko'rib chiqaylik...",
        "Sizning savolingiz bo'yicha quyidagi ma'lumotlarni taklif qilaman:",
        "Men bu mavzu bo'yicha sizga yordam berishdan xursandman.",
        "Bu haqida ko'proq ma'lumot kerakmi? Men tushuntirib bera olaman.",
        "Juda yaxshi savol! Mana sizga batafsil javob:",
        "Bu mavzuda men sizga quyidagilarni aytib bera olaman:",
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      resolve({
        message: {
          _id: `ai_msg_${Date.now()}`,
          content: randomResponse,
          role: 'assistant',
          timestamp: new Date()
        },
        conversationId: conversationId || `conv_${Date.now()}`
      });
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/ai/chat', { message, conversationId });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get conversation history
// Endpoint: GET /api/ai/conversations/:conversationId
// Request: { conversationId: string }
// Response: { conversation: AIConversation }
export const getConversation = async (conversationId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        conversation: {
          _id: conversationId,
          title: 'AI Suhbat',
          messages: [],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/ai/conversations/${conversationId}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get all user conversations
// Endpoint: GET /api/ai/conversations
// Request: {}
// Response: { conversations: AIConversation[] }
export const getConversations = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        conversations: [
          {
            _id: 'conv_1',
            title: 'Matematika haqida savollar',
            messages: [],
            createdAt: new Date('2024-01-20'),
            updatedAt: new Date('2024-01-20')
          },
          {
            _id: 'conv_2', 
            title: 'Dasturlash bo\'yicha yordam',
            messages: [],
            createdAt: new Date('2024-01-19'),
            updatedAt: new Date('2024-01-19')
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/ai/conversations');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Create new conversation
// Endpoint: POST /api/ai/conversations
// Request: { title?: string }
// Response: { conversation: AIConversation }
export const createConversation = async (title?: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        conversation: {
          _id: `conv_${Date.now()}`,
          title: title || 'Yangi suhbat',
          messages: [],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/ai/conversations', { title });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};