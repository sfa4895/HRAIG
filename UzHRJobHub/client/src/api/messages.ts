import api from './api';

export interface Message {
  _id: string;
  senderId: string;
  receiverId: string;
  senderName: string;
  receiverName: string;
  subject: string;
  content: string;
  timestamp: string;
  read: boolean;
  type: 'message' | 'interview-invitation' | 'job-offer' | 'rejection';
  attachments?: {
    name: string;
    url: string;
    type: string;
  }[];
}

export interface Conversation {
  _id: string;
  participants: {
    _id: string;
    name: string;
    avatar?: string;
    role: 'candidate' | 'employer';
  }[];
  lastMessage: Message;
  unreadCount: number;
  updatedAt: string;
}

// Description: Get conversations list
// Endpoint: GET /api/messages/conversations
// Request: {}
// Response: { conversations: Conversation[] }
export const getConversations = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        conversations: [
          {
            _id: '1',
            participants: [
              {
                _id: '1',
                name: 'Akmal Karimov',
                avatar: '/api/placeholder/40/40',
                role: 'candidate'
              },
              {
                _id: '2',
                name: 'TechCorp HR',
                avatar: '/api/placeholder/40/40',
                role: 'employer'
              }
            ],
            lastMessage: {
              _id: '1',
              senderId: '1',
              receiverId: '2',
              senderName: 'Akmal Karimov',
              receiverName: 'TechCorp HR',
              subject: 'Frontend Developer pozitsiyasi haqida',
              content: 'Assalomu alaykum! Frontend Developer pozitsiyasi haqida batafsil ma\'lumot olsam bo\'ladimi?',
              timestamp: '2024-01-20T10:30:00Z',
              read: false,
              type: 'message'
            },
            unreadCount: 2,
            updatedAt: '2024-01-20T10:30:00Z'
          },
          {
            _id: '2',
            participants: [
              {
                _id: '3',
                name: 'Nilufar Tosheva',
                avatar: '/api/placeholder/40/40',
                role: 'candidate'
              },
              {
                _id: '2',
                name: 'TechCorp HR',
                avatar: '/api/placeholder/40/40',
                role: 'employer'
              }
            ],
            lastMessage: {
              _id: '2',
              senderId: '2',
              receiverId: '3',
              senderName: 'TechCorp HR',
              receiverName: 'Nilufar Tosheva',
              subject: 'Intervyu taklifi',
              content: 'Sizni intervyuga taklif qilamiz. Ertaga soat 14:00 da bo\'lsa bo\'ladimi?',
              timestamp: '2024-01-19T15:45:00Z',
              read: true,
              type: 'interview-invitation'
            },
            unreadCount: 0,
            updatedAt: '2024-01-19T15:45:00Z'
          }
        ]
      });
    }, 500);
  });
};

// Description: Get messages in conversation
// Endpoint: GET /api/messages/conversations/:id
// Request: {}
// Response: { messages: Message[] }
export const getConversationMessages = (conversationId: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        messages: [
          {
            _id: '1',
            senderId: '1',
            receiverId: '2',
            senderName: 'Akmal Karimov',
            receiverName: 'TechCorp HR',
            subject: 'Frontend Developer pozitsiyasi haqida',
            content: 'Assalomu alaykum! Frontend Developer pozitsiyasi haqida batafsil ma\'lumot olsam bo\'ladimi?',
            timestamp: '2024-01-20T09:00:00Z',
            read: true,
            type: 'message'
          },
          {
            _id: '2',
            senderId: '2',
            receiverId: '1',
            senderName: 'TechCorp HR',
            receiverName: 'Akmal Karimov',
            subject: 'Re: Frontend Developer pozitsiyasi haqida',
            content: 'Assalomu alaykum! Albatta, biz React va TypeScript bilan ishlaydigan tajribali developerni qidiramiz. Maosh 8-15 mln so\'m oralig\'ida.',
            timestamp: '2024-01-20T09:30:00Z',
            read: true,
            type: 'message'
          },
          {
            _id: '3',
            senderId: '1',
            receiverId: '2',
            senderName: 'Akmal Karimov',
            receiverName: 'TechCorp HR',
            subject: 'Re: Frontend Developer pozitsiyasi haqida',
            content: 'Rahmat! Men React bilan 3 yildan ortiq ishlaganman. CV va portfoliomni yuborishim mumkinmi?',
            timestamp: '2024-01-20T10:30:00Z',
            read: false,
            type: 'message'
          }
        ]
      });
    }, 500);
  });
};

// Description: Send message
// Endpoint: POST /api/messages
// Request: { receiverId: string, subject: string, content: string, type?: string }
// Response: { success: boolean, message: string, messageId: string }
export const sendMessage = (data: { receiverId: string; subject: string; content: string; type?: string }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Xabar yuborildi!',
        messageId: Date.now().toString()
      });
    }, 500);
  });
};

// Description: Mark message as read
// Endpoint: PUT /api/messages/:id/read
// Request: {}
// Response: { success: boolean, message: string }
export const markMessageAsRead = (messageId: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Xabar o\'qilgan deb belgilandi!'
      });
    }, 500);
  });
};

// Description: Get message templates
// Endpoint: GET /api/messages/templates
// Request: {}
// Response: { templates: { name: string, subject: string, content: string }[] }
export const getMessageTemplates = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        templates: [
          {
            name: 'Intervyu taklifi',
            subject: 'Intervyu taklifi - {jobTitle}',
            content: 'Assalomu alaykum! Sizni {jobTitle} pozitsiyasi bo\'yicha intervyuga taklif qilamiz. Sana: {date}, vaqt: {time}. Tasdiqlaysizmi?'
          },
          {
            name: 'Rad javob',
            subject: 'Arizangiz bo\'yicha javob',
            content: 'Rahmat! Hozircha boshqa nomzodni tanladik. Sizning profil zo\'r — tez orada mos imkoniyat bo\'lsa, yozamiz.'
          },
          {
            name: 'Test topshiriq',
            subject: 'Test topshiriq - {jobTitle}',
            content: 'Iltimos, qisqa test topshiring: {testLink} (deadline: {deadline}). Omad!'
          }
        ]
      });
    }, 500);
  });
};