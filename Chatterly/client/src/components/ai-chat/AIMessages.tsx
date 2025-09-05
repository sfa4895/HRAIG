import React, { useState, useEffect, useRef } from 'react';
import { ScrollArea } from '../ui/scroll-area';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Bot, User } from 'lucide-react';
import { AIMessage } from '../../types/ai-chat';
import { cn } from '../../lib/utils';

interface AIMessagesProps {
  messages: AIMessage[];
  isTyping: boolean;
}

export function AIMessages({ messages, isTyping }: AIMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      const scrollElement = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages, isTyping]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('uz-UZ', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const MessageBubble = ({ message }: { message: AIMessage }) => {
    const isUser = message.role === 'user';
    
    return (
      <div className={cn(
        "flex gap-3 mb-6",
        isUser ? "flex-row-reverse" : "flex-row"
      )}>
        {/* Avatar */}
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarFallback className={cn(
            "text-white",
            isUser 
              ? "bg-gradient-to-br from-blue-500 to-purple-600" 
              : "bg-gradient-to-br from-green-500 to-teal-600"
          )}>
            {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
          </AvatarFallback>
        </Avatar>

        <div className={cn(
          "flex flex-col max-w-[70%]",
          isUser ? "items-end" : "items-start"
        )}>
          {/* Message bubble */}
          <div className={cn(
            "relative px-4 py-3 rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md",
            isUser
              ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
              : "bg-card border border-border"
          )}>
            <p className="text-sm whitespace-pre-wrap break-words">
              {message.content}
            </p>

            {/* Message tail */}
            <div className={cn(
              "absolute top-3 w-3 h-3 transform rotate-45",
              isUser
                ? "-right-1 bg-gradient-to-r from-blue-500 to-purple-600"
                : "-left-1 bg-card border-l border-b border-border"
            )} />
          </div>

          {/* Timestamp */}
          <div className={cn(
            "mt-1 text-xs text-muted-foreground",
            isUser ? "text-right" : "text-left"
          )}>
            {formatTime(message.timestamp)}
          </div>
        </div>
      </div>
    );
  };

  const TypingIndicator = () => (
    <div className="flex gap-3 mb-6">
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarFallback className="bg-gradient-to-br from-green-500 to-teal-600 text-white">
          <Bot className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <div className="bg-card border border-border rounded-2xl px-4 py-3 relative">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <div className="absolute top-3 -left-1 w-3 h-3 bg-card border-l border-b border-border transform rotate-45" />
      </div>
    </div>
  );

  if (messages.length === 0 && !isTyping) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 flex items-center justify-center">
            <Bot className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">AI Yordamchi bilan suhbat</h3>
          <p className="text-muted-foreground mb-4">
            Savolingizni yozing va men sizga yordam berishga harakat qilaman!
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>💡 Matematika masalalari</p>
            <p>📚 O'quv materiallari</p>
            <p>💻 Dasturlash bo'yicha yordam</p>
            <p>🎓 Ta'lim bo'yicha maslahatlar</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea ref={scrollAreaRef} className="flex-1 px-4">
      <div className="py-4">
        {messages.map((message) => (
          <MessageBubble key={message._id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}
        <div className="h-4" /> {/* Bottom spacing */}
      </div>
    </ScrollArea>
  );
}