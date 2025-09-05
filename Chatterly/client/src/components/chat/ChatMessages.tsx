import React, { useState, useEffect, useRef } from 'react';
import { ScrollArea } from '../ui/scroll-area';
import { MessageBubble } from './MessageBubble';
import { getChatMessages } from '../../api/chat';
import { Message } from '../../types/chat';
import { useToast } from '../../hooks/useToast';

interface ChatMessagesProps {
  roomId: string;
  currentUserId: string;
  refreshTrigger: number;
}

export function ChatMessages({ roomId, currentUserId, refreshTrigger }: ChatMessagesProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadMessages();
  }, [roomId, refreshTrigger]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      const scrollElement = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const response = await getChatMessages(roomId);
      setMessages(response.messages);
      setHasMore(response.hasMore);
      console.log(`Loaded ${response.messages.length} messages for room ${roomId}`);
    } catch (error) {
      console.error('Error loading messages:', error);
      toast({
        title: 'Xatolik',
        description: 'Xabarlarni yuklashda xatolik yuz berdi',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const shouldShowAvatar = (message: Message, index: number) => {
    if (index === 0) return true;
    const prevMessage = messages[index - 1];
    return prevMessage.sender._id !== message.sender._id;
  };

  const shouldShowTimestamp = (message: Message, index: number) => {
    if (index === messages.length - 1) return true;
    const nextMessage = messages[index + 1];
    const timeDiff = nextMessage.timestamp.getTime() - message.timestamp.getTime();
    return timeDiff > 300000; // 5 minutes
  };

  const formatDateSeparator = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Bugun';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Kecha';
    } else {
      return date.toLocaleDateString('uz-UZ', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
  };

  const shouldShowDateSeparator = (message: Message, index: number) => {
    if (index === 0) return true;
    const prevMessage = messages[index - 1];
    return message.timestamp.toDateString() !== prevMessage.timestamp.toDateString();
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="text-muted-foreground">Xabarlar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 flex items-center justify-center">
            <span className="text-2xl">💬</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Hali xabarlar yo'q</h3>
          <p className="text-muted-foreground">Birinchi bo'lib xabar yozing!</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea ref={scrollAreaRef} className="flex-1 px-4">
      <div className="space-y-4 py-4">
        {messages.map((message, index) => (
          <div key={message._id}>
            {/* Date Separator */}
            {shouldShowDateSeparator(message, index) && (
              <div className="flex items-center justify-center my-6">
                <div className="bg-muted px-3 py-1 rounded-full text-xs text-muted-foreground">
                  {formatDateSeparator(message.timestamp)}
                </div>
              </div>
            )}

            {/* Message */}
            <MessageBubble
              message={message}
              isCurrentUser={message.sender._id === currentUserId}
              showAvatar={shouldShowAvatar(message, index)}
              showTimestamp={shouldShowTimestamp(message, index)}
            />
          </div>
        ))}

        {/* Typing indicators would go here */}
        <div className="h-4" /> {/* Bottom spacing */}
      </div>
    </ScrollArea>
  );
}