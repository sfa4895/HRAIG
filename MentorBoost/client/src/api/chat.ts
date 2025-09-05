import api from './api';
import { ChatMessage } from '@/types';

// Description: Send message to AI mentor
// Endpoint: POST /api/chat/message
// Request: { message: string }
// Response: { response: string, suggestions?: string[] }
export const sendChatMessage = async (message: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        {
          response: "Sizning React bo'yicha ko'nikmalaringizni rivojlantirish uchun Advanced React kursini tavsiya qilaman. Bu kurs hooks, context va performance optimization mavzularini qamrab oladi.",
          suggestions: [
            "React kursini rejaga qo'shish",
            "JavaScript ko'nikmalarini baholash",
            "Frontend loyihalar topish"
          ]
        },
        {
          response: "Карьерный рост требует постоянного обучения. Рекомендую сосредоточиться на практических проектах и получении обратной связи от опытных разработчиков.",
          suggestions: [
            "Найти ментора",
            "Присоединиться к проекту",
            "Обновить портфолио"
          ]
        }
      ];
      resolve(responses[Math.floor(Math.random() * responses.length)]);
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/chat/message', { message });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get chat history
// Endpoint: GET /api/chat/history
// Request: {}
// Response: { messages: ChatMessage[] }
export const getChatHistory = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        messages: [
          {
            _id: '1',
            content: 'Salom! React bo\'yicha ko\'nikmalarimni qanday rivojlantirish mumkin?',
            sender: 'user',
            timestamp: '2024-01-15T10:00:00Z'
          },
          {
            _id: '2',
            content: 'Salom! React bo\'yicha ko\'nikmalaringizni rivojlantirish uchun quyidagi yo\'llarni tavsiya qilaman:\n\n1. Advanced React kursini o\'rganish\n2. Real loyihalarda ishlash\n3. Open source loyihalarga hissa qo\'shish\n\nQaysi yo\'nalishni tanlaysiz?',
            sender: 'ai',
            timestamp: '2024-01-15T10:00:30Z',
            suggestions: ['Kurs topish', 'Loyiha topish', 'Mentorlik olish']
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/chat/history');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};