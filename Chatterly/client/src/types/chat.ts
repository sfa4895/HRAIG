export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'o\'qituvchi' | 'talaba';
  faculty: string;
  course?: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: Date;
}

export interface ChatRoom {
  _id: string;
  name: string;
  type: 'guruh' | 'fan' | 'e\'lon';
  description?: string;
  participants: User[];
  participantCount: number;
  createdBy: string;
  createdAt: Date;
  lastMessage?: Message;
  isPublic: boolean;
}

export interface Message {
  _id: string;
  content: string;
  sender: User;
  chatRoom: string;
  timestamp: Date;
  status: 'yuborildi' | 'yetkazildi' | 'o\'qildi';
  type: 'text' | 'emoji';
}

export interface TypingIndicator {
  userId: string;
  userName: string;
  chatRoomId: string;
}